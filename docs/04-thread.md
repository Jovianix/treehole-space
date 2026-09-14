# Thread 页面模块

本文记录 Android App 2.0.19（versionCode 77）的主题详情、回复浏览、分页过滤，以及点赞、点踩、收藏和感谢。Thread 表示主题，Post 表示回复；主题详情与回复列表分别请求。创建、删除和举报归入[强交互模块](05-write-api.md)，主题订阅归入[站内通知与主题订阅模块](07-notifications-subscriptions.md)。

当前请求字段和轻交互行为主要由 App 静态实现确认。既有动态观察覆盖详情浏览、回复分页和“只看楼主”；2026-09-13 的引用回复链路新增了主题预查询、详情初始化、回复列表及发送后重读的成功报文。轻交互仍缺少实际成功与失败报文。

## 接口与页面初始化

| RPC | 请求 → 响应 | 页面用途 |
| --- | --- | --- |
| `GetThread` | `PostsQueryRequest → Thread` | 重新取得主题正文与状态 |
| `GetThreadPostsEx` | `PostsQueryRequestEx → PostsResponse` | 回复首屏、上下分页、排序与楼主过滤 |
| `RateThread` | `RateRequest → Thread` | 主题点赞、点踩及取消 |
| `RatePost` | `RateRequest → Post` | 回复点赞、点踩及取消 |
| `FavThread` | `FavRequest → Thread` | 设置主题收藏状态 |
| `AppreciateThread` | `AppreciateRequest → Thread` | 感谢主题作者 |
| `AppreciatePost` | `AppreciateRequest → Post` | 感谢回复作者 |

这些方法使用通用认证和 gRPC-Web 封装，见[App 通信通用协议](01-rpc-protocol.md)。页面路由携带 Thread 对象和可选的 `floor`；进入页面后，主题读取和回复读取由各自的初始化逻辑触发，不需要等主题响应完成才请求回复。

来自 Feed 的卡片已经包含 Thread，但详情仍会重新读取。来自通知、正文传送门等入口的导航也可能先读一次主题，再由详情页读取一次，不能把所有入口都假定为恰好一次 `GetThread`。

## 主题读取与正文展示

### GetThread 请求

详情页挂载时发送：

```text
GetThread(PostsQueryRequest {
  thread_id: <主题 ID>
  should_statistic: true
})
```

| 字段号 | 字段 | 类型 | 详情页的赋值 |
| ---: | --- | --- | --- |
| 1 | `thread_id` | `uint64` | 路由中的 `thread.model.id` |
| 2 | `last` | `uint64` | 未设置 |
| 3 | `top` | `uint64` | 未设置 |
| 4 | `size` | `uint32` | 未设置 |
| 5 | `sort` | `Sort` | 未设置 |
| 6 | `only_author` | `bool` | 未设置 |
| 7 | `should_statistic` | `bool` | 明确设置为 true |

其他入口为取得导航所需的主题对象而调用 `GetThread` 时，存在只设置 `thread_id` 的构造。`should_statistic` 是详情页明确设置的统计相关开关；其精确计数规则、去重周期，以及是否同时更新服务端已读状态尚未验证。

成功响应成为详情页的主题状态。请求失败会显示标题为“错误”的弹窗及错误消息，用户确认后返回上一页。下拉刷新回复列表时不会重新调用这个主题读取逻辑。

### 页面读取的内容

主题区域使用 `title`、`content`、`identity_code`、`identity`、`model.created_at`、`tags` 和状态字段。标题为空时省略标题；正文采用 Markdown 渲染，开启链接识别并包含传送门、数学等扩展。具体 Markdown 语法兼容性和所有嵌入内容的异常表现尚未完整验证。

头部展示主题标识与板块名称，点击板块进入对应 Feed；点击头部标题可以回到列表顶部。详情菜单提供复制正文及复制 `https://treehole.space/thread/<主题 ID>` 链接，复制本身不调用 RPC。

`THREADSTATUSCOLLAPSED` 会先显示 `hide_reason` 或默认提示，点击“仍要查看”在本地展开正文，不重新请求。`THREADSTATUSHIDE` 有独立的隐藏提示；是否能显示正文还取决于响应实际携带的内容。详情正文组件没有复用 Feed 卡片的关键词和净点踩折叠判断，因此卡片被个人偏好折叠，不代表详情正文也按相同规则折叠。

## 回复查询与分页

### PostsQueryRequestEx

当前详情页使用 `GetThreadPostsEx`。生成服务中虽然另有 `GetThreadPosts`，但它不是这里的分页调用。

| 字段号 | 字段 | 类型 | App 的用法 |
| ---: | --- | --- | --- |
| 1 | `thread_id` | `uint64` | 当前主题 ID |
| 2 | `last` | `uint64` | 当前已加载数组最后一项的 `floor`，重置时为 0 |
| 3 | `top` | `uint64` | 当前已加载数组第一项的 `floor`，重置或定位时按下表构造 |
| 4 | `size` | `uint32` | 固定为 15 |
| 5 | `sort` | `Sort` | 最早、最新或热门 |
| 6 | `only_author` | `bool` | 是否只看楼主 |
| 7 | `direction` | `LoadDirection` | 向下为 0，向上为 1 |

`Sort` 的值为 `SORTASC = 0`、`SORTDESC = 1`、`SORTPOPULAR = 2`；`LoadDirection` 的值为 `LOADDIRECTIONDOWN = 0`、`LOADDIRECTIONUP = 1`。本消息的 field 7 是加载方向，与 `PostsQueryRequest` 中同一字段号的 `should_statistic` 含义和类型不同。

成功响应 `PostsResponse` 包含 field 1 `repeated Post posts` 和 field 2 `uint64 total`。当前页面取 `posts` 更新列表，未用 `total` 控制是否继续加载。

### 首屏、楼层定位与上下加载

默认筛选为“全部评论 / 最早”，即 `only_author = false`、`sort = 0`。普通进入时的逻辑请求如下，默认值字段在线路上可能被省略：

```text
GetThreadPostsEx(PostsQueryRequestEx {
  thread_id: <主题 ID>
  top: 0
  last: 0
  size: 15
  sort: 0
  only_author: false
  direction: 0
})
```

| 操作 | `top` | `last` | `direction` | 成功后的处理 |
| --- | --- | --- | --- | --- |
| 普通首屏或重置 | 0 | 0 | DOWN | 用返回回复替换列表 |
| 首次定位到楼层 F | `max(0, F - 7)` | 0 | DOWN | 替换列表，再尝试滚动到目标附近 |
| 向下继续加载 | 当前首项 `floor` | 当前末项 `floor` | DOWN | 将非空结果追加到末尾 |
| “加载之前的帖子” | 当前首项 `floor` | 当前末项 `floor` | UP | 将返回结果插入列表前部 |

例如，首次定位到第 100 楼时，App 发送 `top = 93`、`last = 0`、`size = 15`。这是客户端为目标附近预留上下文的构造，尚未确认服务端边界是否包含指定楼层，以及删除或过滤造成楼层不连续时的精确定位效果。

“加载之前的帖子”仅在最早排序、未启用只看楼主、当前列表非空且第一项楼层不是 1 时显示。正常向下分页和向上补齐都会携带当前首尾楼层，不把 `top` 固定为 0，也不把 `last` 当成主题 ID 或已加载数量。

向下请求设置加载状态，成功或失败后复位；触底期间会检查初始加载、刷新和追加加载状态。普通排序未见基于空结果或不足 15 条持久停止分页的标志，追加也没有按 Post ID 去重。2026-09-13 的实际列表首屏返回第 1 至 6 楼后，App 仍发送 `top=1, last=6, size=15`，收到空响应；随后滚动又发送了同样的查询。发送新回复后也观察到第 1 至 7 楼的列表读取及 `top=1, last=7` 的空追加查询。这确认了该样本中“不足一页”和空页都没有成为持久的分页结束状态。请求失败被局部 `catch` 消化，没有专门的回复加载错误提示。

### 排序、过滤与刷新

| 控件 | 查询与页面处理 |
| --- | --- |
| “最早” | `sort = SORTASC`，使用楼层游标 |
| “最新” | `sort = SORTDESC`，继续加载仍传当前数组首尾楼层 |
| “热门” | `sort = SORTPOPULAR`，触底回调不再继续分页 |
| “只看楼主” | `only_author = true`；隐藏热门排序选项，原先处于热门时切回最早 |
| 下拉刷新 | 保留排序与楼主过滤，约 400 ms 后以 `top = 0`、`last = 0` 重取回复 |

切换排序或楼主过滤会重置回复查询，并用成功响应替换当前数组。该重置路径允许用空数组替换旧结果；这与 Feed 刷新遇到空结果时保留旧数组的行为不同。加载完成后为空时，页面显示“暂时还没有回帖”。

当前热门回复界面只取得该次查询的结果，不通过触底继续加载。热门判定、排序算法、是否允许通过其他请求参数取得更多热门回复，尚未确认。

## 回复展示与引用

普通回复显示 `identity_code`、创建时间、`floor`、Markdown 正文，以及赞踩净值和感谢数量。客户端比较回复和主题的 `identity_code`，相同时展示“楼主”徽标；它没有用当前登录账号 ID 做这项判断。

存在 `reply_to_post_id` wrapper 时，页面展示引用区域，直接读取展开的 `reply_to_post.floor`、`identity_code` 和 `preview`，摘要最多 3 行。回复卡片没有为每个引用另行调用 `GetPost`。因此仅有被引用帖 ID，不等同于已经具备原页面显示所需的展开内容。

2026-09-13 的引用回复读回确认，`GetThreadPostsEx` 直接返回了新回复及对应的 `reply_to_post`，页面显示第 5 楼的引用摘要，没有额外调用 `GetPost`。同一响应中，顶层 Post 的 `identity` 只有空的 Model 与身份码，而引用对象的 `identity` 可以包含身份主键、时间等更多字段；实体在不同展开位置的填充程度不能假定一致。创建响应与列表响应的差异见[引用回复与关联读取](05-write-api.md#引用回复与关联读取)。

| 回复状态或偏好 | 当前卡片行为 |
| --- | --- |
| `POSTSTATUSNORMAL = 0` | 正常展示 |
| `POSTSTATUSCOLLAPSED = 1` | 显示原因或默认折叠提示，保留楼层号，可在本地选择“仍要查看” |
| `POSTSTATUSKILLED = 2` | 显示“此楼已被删除。”并保留楼层号 |
| `POSTSTATUSHIDE = 3` | 显示管理员隐藏提示并保留楼层号 |
| 关键词匹配 | 对原始 `content` 做区分大小写的 `includes` 匹配，折叠并保留楼层号，可在本地展开 |
| 净点踩折叠 | `hide_bad_posts.value = true` 且 `hate_count - like_count ≥ 10` 时折叠，可在本地展开 |

2026-09-13 删除本人回复后，页面立即保留楼层号并显示“此楼已被删除。”。主动刷新得到的同一 Post 仍占据原楼层，`status=2`，`content` 和 `preview` 为 `[此帖已被删除]`；身份与引用关系仍在响应中，`can_delete` 也仍为 true，但页面不再显示这些内容及操作栏。删除占位分支因此不能被 `can_delete` 或是否存在正文取代，完整请求链路见[回复删除与读回](05-write-api.md#回复删除与读回)。

个人关键词或净点踩折叠不表示服务端没有返回该 Post。已有观察覆盖关键词折叠，以及 80 踩、31 赞回复被折叠而 14 踩、14 赞回复正常显示；关闭净点踩选项后原回复恢复显示。设置编辑、字段覆盖和持久化规则归入[用户模块](06-user.md)。

## 轻交互请求与状态处理

### 点赞与点踩

主题与回复共用 `RateRequest`：field 1 `uint64 id` 为目标实体的 `model.id`，field 2 `RateType type` 为目标评价状态。

| 操作 | `type` |
| --- | ---: |
| 点赞 | `RATETYPELIKE = 1` |
| 点踩 | `RATETYPEHATE = -1` |
| 取消已有点赞或点踩 | `RATETYPENORMAL = 0` |

Thread 使用 `RateThread`，Post 使用 `RatePost`。取消评价时 0 枚举可能不写入 payload，但含义仍是恢复正常状态。负枚举的编码遵循通用 Protobuf 规则。

App 在已有点踩时禁用点赞按钮，已有点赞时禁用点踩按钮，用户需先取消原评价再选择另一种。Thread/Post 自身的 `disable_hate.value = true` 时隐藏其点踩按钮；这项 UI 判断不能替代服务端权限或业务校验。

成功后，操作栏从响应读取新的对应计数，通过 `onUpdate` 交回更新后的实体，并更新当前选中状态。页面显示的赞踩数值为 `like_count - hate_count`。

### 收藏

`FavRequest` 包含 field 1 `uint64 id` 和 field 2 `bool is_fav`。App 明确设置用户希望达到的收藏状态：

```text
FavThread(FavRequest {
  id: <主题 ID>
  is_fav: true
})
```

取消收藏设置 `is_fav = false`，默认值在线路上可被省略。这里的请求构造是设置目标状态，不能根据其他客户端只传 ID 的写法推定 App 使用无参数切换。当前详情页只有主题收藏，未见回复收藏按钮或对应 Post 收藏 RPC。

### 感谢

`AppreciateRequest` 包含 field 1 `uint64 id` 和 field 2 `int32 amount`。主题使用 `AppreciateThread`，回复使用 `AppreciatePost`，App 均设置 `amount = 1`。

点击时分别确认“确定花费 1 个小鱼干感谢楼主？”或“确定花费 1 个小鱼干感谢层主？”。按钮使用 `is_appreciated` 初始化状态，并禁用取消操作。成功后显示响应的 `appreciation_count`；当前回调没有重新读取 `GetProfile` 刷新余额。

以上确认了客户端文案与请求参数，尚未通过实际感谢验证扣款、收款、重复感谢限制、余额不足或感谢自己的处理。

### 交互反馈与失败

按钮会先播放状态变化，再等待业务回调；失败返回 false 时恢复按钮外观。通用按钮设置了约 1 秒的点击节流，但这不构成服务端幂等规则，也不保证慢请求结束前绝无再次提交。

| 操作失败 | 当前处理 |
| --- | --- |
| 点赞、取消点赞 | 恢复原选中状态，回调返回 false；未见专门的错误弹窗 |
| 点踩、取消点踩 | 恢复原选中状态，显示“点踩失败”及错误消息 |
| 收藏、取消收藏 | 恢复原选中状态，回调返回 false；未见专门的错误弹窗 |
| 感谢 | 恢复原状态，显示“感谢失败”及错误消息 |

上述处理来自静态实现，尚未通过成功、失败和连续点击逐项验证。详情操作回调更新本页实体；没有看到相应回调主动重新请求 Feed，不能假定返回列表时所有计数和收藏状态都会同步刷新。

## Thread 与 Post 字段参考

以下保留已经恢复的实体结构，供浏览和后续写入模块共用。字段存在不表示当前页面都使用它，也不证明相应服务端功能仍可用。`Model`、wrapper 和 64 位数值规则见[App 通信通用协议](01-rpc-protocol.md)，Category、Tag 见[Feed 页面模块](03-feed.md)。

### Thread

| 字段号 | 字段 | 类型 | 含义或用途 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 主键、创建和更新时间 |
| 2 | `title` | `string` | 标题 |
| 3 | `category_id` | `uint64` | 所属板块 ID |
| 4 | `category` | `Category` | 展开的板块信息 |
| 5 | `tags` | `repeated Tag` | 标签实体列表 |
| 6 | `identity_code` | `string` | 发帖身份码 |
| 7 | `content` | `string` | 原始正文 |
| 8、9、10、11 | `view_count`、`like_count`、`hate_count`、`reply_count` | `uint64` | 浏览、点赞、点踩、回复计数 |
| 12、13、14、15 | `is_top`、`is_fav`、`is_like`、`is_hate` | `bool` | 置顶及当前用户轻交互状态 |
| 16 | `status` | `ThreadStatus` | NORMAL 0、HIDE 1、COLLAPSED 2 |
| 17 | `last_reply_at` | `int64`，JS string | Feed 分页读取的游标值 |
| 18 | `identity` | `Identity` | 展开的身份信息 |
| 19、20、21 | `is_sage`、`is_read_only`、`hide_in_timeline` | `bool` | 特殊状态、只读和时间线隐藏标志 |
| 22 | `is_alice` | `BoolValue` | 特殊身份显示标志 |
| 23 | `last_read` | `UInt64Value` | 已读楼层相关字段；当前详情未用它初始化定位 |
| 24 | `has_read` | `bool` | 已读标志，Feed 据此置灰 |
| 25 | `appreciation_count` | `uint64` | 感谢计数 |
| 26、27、28 | `is_appreciated`、`can_delete`、`has_popular` | `bool` | 已感谢、可删除、存在热门回复标志 |
| 29、30 | `remark`、`preview` | `string` | 展示备注与列表摘要 |
| 31 | `disable_hate` | `BoolValue` | 当前主题的点踩按钮控制 |
| 32 | `hide_reason` | `string` | 隐藏或折叠原因 |

### Post

| 字段号 | 字段 | 类型 | 含义或用途 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 回复主键与时间；轻交互使用 `model.id` |
| 2 | `thread_id` | `uint64` | 所属主题 ID |
| 3 | `floor` | `uint64` | 楼层号及回复分页游标 |
| 4、5 | `identity_code`、`content` | `string` | 身份码与原始正文 |
| 6、7 | `like_count`、`hate_count` | `uint64` | 点赞和点踩计数 |
| 8 | `status` | `PostStatus` | 正常、折叠、删除、隐藏状态 |
| 9 | `reply_to_post_id` | `UInt64Value` | 被引用回复 ID |
| 10 | `reply_to_identity_code` | `StringValue` | 被引用身份码 |
| 11 | `reply_to_floor` | `UInt64Value` | 被引用楼层 |
| 12、13 | `is_like`、`is_hate` | `bool` | 当前用户评价状态 |
| 14 | `identity` | `Identity` | 展开的身份信息 |
| 15 | `reply_to_post` | `Post` | 引用展示直接读取的回复实体 |
| 16 | `thread` | `Thread` | 展开的所属主题 |
| 17 | `hide_identity` | `BoolValue` | 身份隐藏字段，具体生效规则未确认 |
| 18 | `user_thread_identity_id` | `UInt64Value` | 用户在主题内的身份记录 ID |
| 19 | `user_thread_identity` | `UserThreadIdentity` | 展开的主题内身份记录 |
| 20 | `appreciation_count` | `uint64` | 感谢计数 |
| 21、22 | `is_appreciated`、`can_delete` | `bool` | 已感谢与可删除状态 |
| 23、24、25 | `remark`、`hide_reason`、`preview` | `string` | 备注、隐藏原因、引用或列表摘要 |
| 26 | `disable_hate` | `BoolValue` | 当前回复的点踩按钮控制 |

`UserThreadIdentity` 的已恢复结构如下；它与全局身份管理使用的 `Identity` 是不同消息。

```text
UserThreadIdentity:
  1 Model model
  2 uint64 thread_id
  3 uint64 user_id
  4 uint64 index
  5 Thread thread
  6 User user
  7 string alice_code
```

## 验证边界

既有运行记录支持主题详情、追加回复和楼主过滤可用，设置对照也确认了部分回复折叠行为。静态复核补齐了字段、双向游标、定位、排序和轻交互构造，并确认 `Post.floor` 使用 `uint64`、`Thread.last_reply_at` 使用 `int64` 字符串读写。2026-09-13 的报文进一步确认：主题编号预查询之后，详情页的 `GetThread` 与 `GetThreadPostsEx` 独立发出；回复不足一页时仍有空追加查询；引用回复发送成功后重新读取列表，并显示新楼层及展开的引用正文。本次非空 PostsResponse 也没有编码 `total`，不能要求该字段必有非零值。

尚未覆盖上下分页的精确包含边界、楼层不连续时的定位、热门回复完整范围、统计与已读副作用，以及轻交互的实际成功和失败报文。点赞计数、收藏持久化、感谢扣款与重复操作限制均不能仅凭页面代码认定已经验证。
