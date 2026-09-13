# 站内通知与主题订阅模块

本文记录 Android App 2.0.19（versionCode 77）的站内通知列表、未读计数、通知内容与跳转、标记已读，以及单主题订阅设置。请求构造和页面行为来自 App 静态实现；动态观察覆盖未读计数、列表加载与空页、单条已读及刷新读回、回帖通知的楼层跳转，以及订阅保存、读回，各自的验证范围在文末说明。

所有方法使用带认证的 TreeHole gRPC-Web 调用，通用规则见[App 通信通用协议](01-rpc-protocol.md)。单主题订阅使用独立的 `Subscribe` 消息；个人设置中的全局通知偏好见[用户模块](06-user.md#无设置入口的字段)，本文不展开 Android 系统推送。

## 接口与数据关系

| RPC | 请求 → 响应 | App 中的用途 |
| --- | --- | --- |
| `GetUnreadNotificationCount` | `EmptyRequest → CountReply` | 更新底部“通知”入口的未读角标 |
| `GetAllNotifications` | `NotificationQueryRequest → NotificationResponse` | 加载和分页读取通知列表 |
| `PutNotificationRead` | `Notification → EmptyRequest` | 点击通知后标记单条已读 |
| `PutAllNotificationRead` | `EmptyRequest → EmptyRequest` | 点击右上角全部已读按钮 |
| `GetSubscribe` | `Subscribe → Subscribe` | 打开主题订阅对话框时读取设置 |
| `PutSubscribe` | `Subscribe → Subscribe` | 保存当前主题的两个订阅开关 |

通知列表、未读总数和主题订阅分别请求。列表响应不包含全局未读总数；订阅保存也不直接返回新通知。打开通知指向的主题时还使用 `GetThread`，进入详情后沿用[Thread 页面模块](04-thread.md)的读取流程。

## 未读计数与通知列表

### 未读角标

底部导航首次挂载时调用 `GetUnreadNotificationCount(EmptyRequest)`，把 `CountReply.count` 写入全局通知状态。`CountReply` 只有 field 1 `uint64 count`；数值非零时显示角标，为零时隐藏。

单条或全部已读写入成功后，App 再请求一次未读计数，用服务端返回值更新角标，没有直接减一或清零。当前相关调用点没有定时轮询；通知列表的首屏、分页和下拉刷新也不另行刷新这个计数。因此列表内容与角标并非由同一次响应同步更新。

### 查询消息与分页

| 字段号 | NotificationQueryRequest 字段 | 类型 | 当前列表的用法 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64`，App 以字符串读写 | 首屏和刷新使用起始游标；继续加载取末条通知的 `last_update_at` |
| 2 | `page_size` | `uint64` | 固定为 10 |
| 3 | `only_unread` | `bool` | 未设置，默认 false |
| 4 | `type` | `NotificationType` | 未设置，默认 0 |

首屏构造将 `last` 设为空字符串，当前整数 serializer 将其编码为 0；这与把字段声明为 Protobuf `string` 不同。继续加载时保留完整的 `last_update_at` 整数字符串，不先转换成页面显示使用的时间或已加载条数。

请求构造示意如下，省略未设置的普通标量字段：

```text
GetAllNotifications(NotificationQueryRequest {
  last: 0
  page_size: 10
})

GetAllNotifications(NotificationQueryRequest {
  last: <当前末条通知的 last_update_at>
  page_size: 10
})
```

`NotificationResponse` 的 field 1 为 `repeated Notification notifications`，没有总条数、下一页游标或结束标志。App 保留响应顺序，分页直接追加，未按通知 ID 去重。

当前页面没有“仅未读”或按通知类型过滤的控件，也没有调用对应 setter。尤其是 `type=0` 同时为枚举的主题回复类型与普通标量默认值，线路上无法用“显式设为 0”和“未设置”区分这两种意图。动态样本确认默认查询同时返回主题回复、回帖回复及已读、未读实体；非默认类型条件和 `only_unread=true` 的筛选规则仍未验证。

### 刷新与列表状态

列表首次挂载时立即加载一页；下拉刷新先进入刷新状态，约 800 ms 后以起始游标查询。非空响应在刷新时替换旧列表，在继续加载时追加；空响应不更新数组，因此刷新返回空列表时也会保留旧内容。

列表没有根据空页或不足 10 条设置结束状态，也没有显式的分页请求互斥。底部“我是有底线的”是固定页脚，不能作为已到最后一页的依据。再次点击已经聚焦的通知页签只滚动到顶部，不重新请求列表。

加载函数未见专门的失败捕获或保证结束刷新状态的 `finally`。空刷新、并发分页、相同时间游标以及请求失败后的界面表现尚未动态验证。

## 通知实体、展示与跳转

### Notification 字段

| 字段号 | 字段 | 类型 | 用途或已知含义 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 通知主键和公共元数据；列表以 `model.id` 标识通知 |
| 2 | `user_id` | `uint64` | 用户关联字段，列表查询不填写用户 ID |
| 3 | `type` | `NotificationType` | 决定卡片内容和 `source` 的解码方式 |
| 4 | `source_id` | `UInt64Value` | 来源关联 ID；卡片不使用它逐条查询来源 |
| 5 | `source` | `google.protobuf.Any` | 内嵌 Thread、Post 或 SystemMessage |
| 6 | `message` | `string` | 系统消息通知的列表描述 |
| 7 | `count` | `uint64` | 回帖被回复卡片展示的新回复条数 |
| 8 | `has_read` | `bool` | 未读圆点的显示依据 |
| 9 | `user` | `User` | 展开的用户关联实体，当前卡片不展示它 |
| 10 | `target_id` | `UInt64Value` | 回帖被回复分支将它用于详情的楼层定位参数 |
| 11 | `last_update_at` | `int64`，App 以字符串读写 | 分页游标及卡片相对时间 |

`Model`、wrapper 和 `Any` 的通用结构见[App 通信通用协议](01-rpc-protocol.md)，Thread、Post 字段见[Thread 页面模块](04-thread.md#thread-与-post-字段参考)。卡片显示时间时计算 `parseInt(last_update_at) / 1000000`，再按毫秒时间生成相对时间；该显示换算不能用于分页游标。

### 类型与来源内容

App 按以下枚举分支调用 `Any.unpack`，传入对应类型的反序列化函数和完整消息名。`source.value` 是该消息的 Protobuf 字节，不能直接当作 JSON 或文本正文。

| NotificationType | 值 | source 消息名 | 卡片展示 |
| --- | ---: | --- | --- |
| `NOTIFICATIONTYPETHREADREPLIED` | 0 | `model.Thread` | “你关注的主题帖有新跟帖”，主题编号、最多 1 行标题和 3 行摘要 |
| `NOTIFICATIONTYPEPOSTREPLIED` | 1 | `model.Post` | “你的回帖被回复”，`count` 条新回复、来源 Post 的主题编号、楼层和最多 3 行摘要 |
| `NOTIFICATIONTYPESYSTEM` | 2 | `model.SystemMessage` | “系统消息”，描述取外层 `Notification.message` |

这些摘要直接来自列表响应内嵌的实体，不逐项请求 `GetThread` 或 `GetPost`。`has_read=false` 时显示未读圆点；没有 `source` 或通知类型未知时，卡片保留“未知通知”的默认描述。

### 内容跳转

| 通知类型 | 点击后的内容流程 |
| --- | --- |
| 主题有新跟帖 | 以 `source` 中 Thread 的 `model.id` 调用 `GetThread`，成功后进入 Thread 页面 |
| 自己的回帖被回复 | 以 `source` 中 Post 的 `thread_id` 调用 `GetThread`，成功后进入 Thread 页面，并将 `Notification.target_id` 作为 `floor` 参数 |
| 系统消息 | 直接把解码的 SystemMessage 传给系统消息详情页，打开页面不另取消息正文 |

前两条预查询都只设置 `PostsQueryRequest.thread_id`，不设置 `should_statistic`；详情页随后仍会执行自己的主题和回复查询。

回帖通知中，卡片展示的楼层来自 `source` Post 的 `floor`，跳转参数来自外层 `target_id`，两者不能合并为同一个字段。当前调用点直接把 `UInt64Value` 对象交给 `floor`，没有显式提取其 `value`。2026-09-13 的样本中，卡片展示被回复的第 4 楼，`target_id.value=5`，进入详情后实际定位到新回复所在的第 5 楼。该样本支持目标值用作新回复楼层，不能把它解释为 Post 主键；多条回复聚合时目标选择及其他楼层范围仍待验证。

### 系统消息详情

系统消息详情展示 `SystemMessage.title`、`model.created_at` 和 Markdown 正文 `body`。日期按 `created_at.seconds` 转为毫秒，格式为 `YYYY-MM-DD HH:mm`；正文沿用 App 的传送门、骰子和数学渲染规则。

| 字段号 | SystemMessage 字段 | 类型 | 当前页面的用法 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 读取创建时间 |
| 2、3 | `title`、`body` | `string` | 标题和正文 |
| 4、5、6 | `can_rebuttal`、`has_rebuttal`、`rebuttal_rejected` | `BoolValue` | 当前详情没有使用这些字段提供申诉交互 |
| 7、8 | `from_thread_id`、`from_post_id` | `UInt64Value` | 关联 ID，当前详情不据此补取实体 |
| 9、10 | `from_thread`、`from_post` | `Thread`、`Post` | 存在时展示来源摘要 |

来源主题显示编号、可选标题和摘要；来源回复显示主题编号、楼层和摘要。这些摘要区域本身没有导航点击处理。系统消息列表描述与详情正文来自不同字段，不能用外层 `Notification.message` 替代 `SystemMessage.body`。

## 标记已读

### 单条通知

点击通知卡片时，App 先调用该类型的内容打开函数，随即调用已读回调，二者之间没有 `await`。对于需要预查询主题的通知，`GetThread` 与已读流程可以并行进行；标记已读不以导航成功或详情读完为条件。

已读回调先在本地列表中按 `Notification.model.id` 找到对应实体，将 `has_read` 改为 true，再把该通知实体直接交给 `PutNotificationRead`。它没有重新构造只含 ID 的消息；请求可包含原通知的 `source`、计数等已填充字段。服务端是否接受精简为 `Notification{model:{id}}` 的请求尚未验证。

`PutNotificationRead` 成功后调用 `GetUnreadNotificationCount` 更新角标。点击已读通知也会进入同一回调，未知通知的默认内容处理为空操作，但仍可触发已读写入。列表加载、分页和下拉刷新不调用此写入接口。

### 全部已读与失败边界

右上角全部已读按钮先把当前已加载列表中的通知全部改为 `has_read=true`，再调用 `PutAllNotificationRead(EmptyRequest)`，成功后刷新未读计数。请求没有通知 ID 列表、分页游标或类型条件；服务端对尚未加载通知的处理范围仍待动态确认。

单条和全部已读均在 RPC 完成前修改本地对象，未见失败回滚或专门的重复提交保护。单条回调还复用原列表数组，因此不能仅凭 setter 调用保证圆点立即重绘。跳转失败、已读写入失败或未读计数刷新失败时，界面与服务端状态是否一致尚未验证。

## 单主题订阅

### 消息与开关

主题操作栏的“订阅设置”对话框使用两个独立开关。字段名中的 `mention` 在当前界面对应“我的回帖被回复”，不能据此推定所有正文传送门或提及语法都触发相同通知。

| 字段号 | Subscribe 字段 | 类型 | 当前对话框的用法 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 实体元数据，当前对话框不使用 |
| 2 | `user_id` | `uint64` | 请求不设置，调用携带当前认证信息 |
| 3 | `subscribe_mention` | `BoolValue` | “当我的回帖被回复时” |
| 4 | `subscribe_post` | `BoolValue` | “当主题帖有新跟帖时” |
| 5 | `thread_id` | `uint64` | 当前主题 ID |
| 6、7 | `user`、`thread` | `User`、`Thread` | 展开的关联实体，请求不设置 |

每次打开对话框时，App 调用 `GetSubscribe(Subscribe{thread_id})`，从响应中提取两个 wrapper 的 `value`。wrapper 缺失时对应状态为 undefined；当前实现没有将这种情况定义为服务端明确关闭订阅。

### 编辑与保存

切换开关只修改对话框状态。点击“取消”或关闭对话框不保存；点击“更新”才重新构造 Subscribe，同时提交主题 ID 和两个布尔 wrapper：

```text
GetSubscribe(Subscribe {
  thread_id: <主题 ID>
})

PutSubscribe(Subscribe {
  subscribe_mention: { value: true }
  subscribe_post: { value: false }
  thread_id: <主题 ID>
})
```

示例只说明两个开关可分别表达。保存时 App 对两个本地状态各做布尔转换，并始终创建两个 wrapper，因此未定义状态会按 false 提交。关闭开关应保留外层 wrapper；false 可以编码为空的内层消息，不能把整个订阅字段省略后视为同一种请求。

保存函数等待 `PutSubscribe` 成功后关闭对话框，没有用返回的 Subscribe 回写两个开关，也不立即调用 `GetSubscribe`；再次打开才重新读取。当前回调未见专门的失败提示、提交状态或防止重复点击的处理。

此流程不调用 `UpdateSetting`、收藏接口或未读计数接口。订阅开关、主题收藏和全局通知偏好是不同状态，不能因其中一项保存成功而推定其他状态同步改变。

## 已验证结果与边界

### 进入页面、单条已读与读回

2026-09-13 在点击底部“通知”前已启用抓包，并保存角标为 2 的页面状态。进入列表后，首屏 `GetAllNotifications{last: 0, page_size: 10}` 返回 4 条通知，其中 2 条未读；随后自动以末条 `last_update_at` 为游标再查一页，成功返回空列表。首屏不足 10 条仍会追加查询，与列表未设置结束标志、绑定 `onEndReached` 的静态实现一致；具体列表事件未额外插桩。

在进入页面后、点击任何通知前，没有观察到 `PutNotificationRead`、`PutAllNotificationRead` 或新的 `GetUnreadNotificationCount`。截图中两条未读圆点及角标 2 均保留。此样本确认当前页面加载没有自动调用标记已读接口，不能将后续点击卡片产生的写入归因于页面进入。

首屏实体包含以下两种类型，未取得系统消息样本：

| 通知类型 | 条数与状态 | 来源与目标字段 |
| --- | --- | --- |
| 回帖被回复，`type=1` | 1 条未读，`count=1` | `source_id` 等于内嵌 Post 的主键；`source.type_url=type.googleapis.com/model.Post`；Post 的 `floor=4`，`target_id.value=5` |
| 主题有新跟帖，默认 `type=0` | 3 条，其中 1 条未读、2 条已读，`count` 均为 1 | `source_id` 等于内嵌 Thread 的主键；`source.type_url=type.googleapis.com/model.Thread`；这些通知也携带 `target_id`，但主题通知的点击分支未使用它定位 |

未读实体的 `has_read` 未编码，按默认 false 解读；主题通知的 `type=0` 同样未编码。未设置查询类型的首屏同时返回 type 0 和 type 1，确认当前默认查询不会只返回主题回复通知。列表卡片直接使用 `Any.value` 中的 Post 或 Thread 展示摘要，没有逐项读取来源实体。

点击第一条回帖通知后，捕获到以下链路，所有 RPC 均返回 HTTP 200、`grpc-status: 0`：

| 阶段 | 请求与结果 |
| --- | --- |
| 点击卡片 | `GetThread{thread_id: <来源 Post 的主题 ID>}` 开始后约 0.85 ms，`PutNotificationRead` 开始；两者存在重叠 |
| 写入单条已读 | 提交完整 Notification，包括 `model`、`user_id`、`type`、`source_id`、`source`、`message`、`count`、`has_read=true`、`target_id`、`last_update_at`；响应为零长度 protobuf 数据帧及成功 trailer |
| 更新角标 | 已读写入成功后调用 `GetUnreadNotificationCount{}`，响应 `count=1` |
| 打开主题详情 | 再次 `GetThread{thread_id, should_statistic: true}`，并读取 `GetThreadPostsEx{thread_id, size: 15}`，取得第 1 至第 7 楼，包含已删除占位楼层 |
| 定位后追加读取 | 两次携带 `top=1, last=7, size=15` 的 `GetThreadPostsEx` 均返回空列表；页面已定位到第 5 楼 |
| 返回通知并下拉刷新 | `GetAllNotifications{last: 0, page_size: 10}` 再次返回 4 条，目标通知 `has_read=true`，另一条未读通知仍为 false；未伴随新的已读写入或未读计数查询 |

请求先后按请求起始时间判断，不能用抓包文件的记录索引推断：本次 `PutNotificationRead` 较早完成并先写入流量文件，但 `GetThread` 实际先发起。静态卡片回调先调用内容打开函数，再直接调用已读回调，中间没有 `await`，与这次并行请求一致。

刷新读回确认单条已读已在服务端持久化。目标通知的 `model.updated_at` 更新，`last_update_at`、`count`、来源及目标字段保持原值，列表顺序也没有变化。因此通知更新元数据与通知排序游标是不同字段，不能用前者替代后者分页。页面返回后第一条圆点消失，角标显示 1。

### 未读计数与订阅的早期样本

2026-09-12 的未读计数响应已确认 HTTP 200、gRPC 状态 0，数据帧包含以下 Protobuf 片段：

```text
RPC: GetUnreadNotificationCount
Request: EmptyRequest {}
Response payload: 08 02
Decoded: CountReply { count: 2 }
Trailer: grpc-status: 0
```

该样本只说明当时账号有 2 条未读通知，不能推导通知类型或 `Notification.count` 的聚合规则。早期列表观察确认 `GetAllNotifications` 返回 HTTP 200、列表可加载，且加载本身未触发标记已读；当时未逐项记录解码结果，不能宣称已验证所有通知实体和跳转。

2026-09-08 的单主题订阅观察确认了以下保存和读回过程：

| 步骤 | subscribe_mention | subscribe_post | 结果 |
| --- | --- | --- | --- |
| 初始读取 | false | false | 取得当前设置 |
| 保存开启后读取 | true | true | `GetSubscribe` 读回与提交一致 |
| 恢复关闭后读取 | false | false | 再次读回确认恢复 |

该过程没有创建主题、回复或发送提及消息，因此只验证配置持久化。两个开关分别生效的组合、订阅默认值、通知产生与聚合规则，以及配置对实际站内通知生成的影响尚未确认。

全部已读、主题通知跳转、系统消息详情、多页非空通知读取及异常恢复目前仍以静态实现为依据，尚无对应操作的完整动态成功链路。单条已读已验证完整实体请求，精简 ID 请求、点击已读通知后的服务端行为及多条回复聚合规则仍未验证。
