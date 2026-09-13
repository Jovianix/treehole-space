# 强交互模块：创建、删除与举报

本文记录 Android App 2.0.19（versionCode 77）中普通用户创建主题、创建回复、删除内容和举报的请求，以及编辑器为这些操作读取的数据。Thread 表示主题，Post 表示回复；App 将举报入口显示为“投诉”。

请求构造、校验与页面回调已由 App 静态实现确认。动态观察已覆盖创建与删除主题、传送门的楼层查询、普通回复的草稿恢复与发送，以及一次引用回复的主题读取、身份历史查询、正文预览、成功发送、列表读回和随后删除。主题投诉已捕获一次 HTTP 503、响应正文未完整取得的调用，尚未确认成功，以下分别标明各流程的验证边界。

## 接口与实体关系

| RPC | 请求 → 响应 | 用途 |
| --- | --- | --- |
| `PutThread` | `Thread → Thread` | 创建主题 |
| `PutPost` | `Post → Post` | 创建普通回复或引用已有回复 |
| `DeleteThread` | `Thread → EmptyRequest` | 删除主题 |
| `DeletePost` | `Post → EmptyRequest` | 删除回复 |
| `PutReport` | `Report → Report` | 投诉主题或回复 |
| `GetThreadUserIdentities` | `Thread → IdentitiesResponse` | 回复编辑器展示主题内的身份历史提示 |
| `GetPost` | `Post → Post` | 插入楼层传送门前，按主题与楼层查询回复 |

上述方法使用带认证的 TreeHole gRPC-Web 调用，通用规则见[App 通信通用协议](01-rpc-protocol.md)。Thread、Post 完整字段见[Thread 页面模块](04-thread.md#thread-与-post-字段参考)，板块与标签见[Feed 页面模块](03-feed.md#板块与标签目录)，默认身份的选择与保存见[用户模块](06-user.md#身份管理)。

创建接口复用实体消息，但 App 只填写当前编辑内容。方法名中的 `Put` 不能证明接口也支持编辑已有内容；当前页面没有通过传入已有 `model.id` 编辑主题或回复的调用。

## 创建主题

### 编辑数据与选择项

主题编辑器初始标题和正文为空，板块未选，标签列表为空。板块来自已初始化的目录，并采用与 Feed 相同的开放时段判断；标签来自初始化的 `GetAllTags` 默认目录，编辑器不另取 `all=true` 的完整设置目录。

板块为单选；标签按 ID 排除已选项，点击已选标签可移除。已选标签达到 3 个时，页面隐藏新增入口。这是当前客户端的选择限制，服务端是否接受更多标签尚未验证。

发帖身份取 `User.identities` 中 `is_active=true` 的身份。选择板块的 `is_alice.value=true` 时，身份区域显示“匿名”；提交仍查找激活身份并发送其 `code`。因此匿名展示不意味着创建请求省略身份字段。

### PutThread 请求

| Thread 字段号 | 字段 | 类型 | 当前创建调用的取值 |
| ---: | --- | --- | --- |
| 2 | `title` | `string` | 标题输入 |
| 3 | `category_id` | `uint64` | 已选板块的 `model.id` |
| 5 | `tags` | `repeated Tag` | 每项只构造 `Tag.model.id` |
| 6 | `identity_code` | `string` | 当前激活身份的 `code` |
| 7 | `content` | `string` | 原始正文文本 |

请求构造示意如下，示例文字与 ID 占位符只用于说明字段关系：

```text
PutThread(Thread {
  title: "示例标题"
  category_id: <板块 ID>
  tags: [
    { model: { id: <标签 ID> } }
  ]
  identity_code: "<激活身份码>"
  content: "示例正文"
})
```

`Tag.model` 位于 Tag 的 field 1，`Model.id` 位于 Model 的 field 1。这里的标签是嵌套实体列表，与 Feed 查询中的 `tag_ids` 数字列表采用不同消息结构。

创建请求没有设置 `Thread.model`、完整 `Category`、计数、状态或权限字段。没有选择标签时列表为空；标题留空时普通字符串默认值可被省略。成功响应类型为完整 `Thread`，后续导航使用其中的实体信息。

### 提交校验与结果

提交函数按以下顺序检查；未通过时不会调用 `PutThread`，错误交由“发帖失败”弹窗展示。

| 顺序 | 检查 | 错误消息 |
| ---: | --- | --- |
| 1 | 正文 `length` 非零 | 请输入主题帖内容 |
| 2 | 存在激活身份 | 请选择发帖身份 |
| 3 | 已选择板块 | 请选择发帖版块 |

标题输入明确标为“非必填”，提交函数也没有标题非空检查。正文未经过 `trim()`，当前提交函数没有校验标签数量或文本最大长度；空白正文、服务端长度限制和内容校验仍待确认。

点击发送后，App 进入提交状态，禁用发送按钮并显示加载指示，标题和正文输入设为只读。校验或 RPC 失败时显示“发帖失败”与错误消息，用户点击“好”后才复位提交状态。

成功后标记本次已经发送，删除主题草稿，返回上一页，并延迟约 500 ms 导航到 Thread 页面，携带响应对象。该回调未主动刷新 Feed 或个人资料统计。

### 创建主题的动态链路

2026-09-13 从底部新增按钮进入发帖页，探索板块、标签、身份菜单、传送门和预览后，仅点击发送一次并成功创建主题。最终使用指定标题、纯文本正文、科技板块及当前激活身份，未附加标签或传送门。

| 发送前操作 | 动态结果与静态实现的对应关系 |
| --- | --- |
| 进入编辑器、打开板块菜单并选择科技 | 未新增 TreeHole RPC；板块来自已初始化目录，科技的 ID 为 6 |
| 添加“问与答”标签后移除 | 页面标签随本地状态改变，没有 RPC；最终发送时无标签 |
| 打开默认身份菜单 | 展示已有身份，没有 RPC；本次没有切换默认身份，未触发身份写入 |
| 离开发帖页后重新进入 | 弹出继续编辑草稿提示，继续后恢复科技板块，没有 RPC；此时尚未填写标题和正文 |
| 插入指向已有第 5 楼的传送门 | 触发 `GetPost{thread_id, floor: 5}`，成功后正文插入 `#<六位主题编号>!5`，完整结果见[预览与传送门](#预览与传送门) |
| 替换为最终正文并预览、返回 | 预览显示指定正文，返回后标题、正文、科技板块和身份保留，没有新增 TreeHole RPC |

实际创建请求为 `/model.TreeHole/PutThread`，使用 `application/grpc-web-text+proto`。请求仅编码以下四个字段：

```text
Thread {
  title: "<指定标题>"       // Field 2
  category_id: 6           // Field 3
  identity_code: "<激活身份码>" // Field 6
  content: "<指定正文>"     // Field 7
}
```

`model`、完整 `category` 和 `identity`、权限与计数均未提交，空标签列表没有编码。响应为 HTTP 200、`grpc-status: 0`，Thread 包含新 `model.id`、创建及更新时间、原始标题与正文、`category_id=6`、展开的科技 Category、身份码、`last_reply_at`、`preview` 及 `can_delete=true`。`is_alice` 和 `disable_hate` 均为空的 BoolValue 内层消息，表示 wrapper 存在而 value 默认为 false；`status` 和各计数未编码，按默认 0 解读。

创建响应没有展开 `identity`。进入新主题后，`GetThread{thread_id: <新 ID>, should_statistic: true}` 的响应补充了 `Identity{model: {}, code: <身份码>}`。本次创建返回的两个 Timestamp 的 nanos 为 `889646814`，随后读取为 `889646000`，说明此样本的读回时间精度与创建响应不同；不能据该差异推断发生了内容编辑，也不能将首次创建响应原样当作后续读回。

成功回调直接使用创建响应进入详情，没有先做只含 ID 的 `GetThread` 预查询。详情初始化还发出两次 `GetThreadPostsEx{thread_id: <新 ID>, size: 15}`，均成功返回空列表。页面显示新主题编号、指定标题与正文、科技板块及删除入口，确认创建与读回一致；此期间未观察到 Feed、个人资料或未读通知数刷新。

## 创建回复

### 普通回复与楼层回复入口

主题底部“回复帖子”进入回复编辑器，携带所属 Thread 和发送完成回调。底部入口读取 `Thread.is_read_only`；为 true 时显示“本主题帖禁止回复”。这属于客户端入口判断，服务端对只读主题的拒绝方式尚未验证。

回复卡片上的“回复”还会携带当前 Post 作为 `replyToPost`。编辑器显示其楼层、身份码和最多 3 行 `preview`，提交时从该对象取引用目标的主键。

两种入口都从当前 profile 查找激活身份。主题 `is_alice.value=true` 时，编辑器显示“匿名”，请求仍携带激活身份码；普通主题可通过身份选择器修改默认身份，具体副作用见[用户模块](06-user.md#默认身份与停用)。

### 主题内身份提示

回复编辑器挂载时，除读取本地草稿外，还发送：

```text
GetThreadUserIdentities(Thread {
  model: { id: <所属主题 ID> }
})
```

`IdentitiesResponse` 的 field 1 为 `repeated Identity identities`。非空时，编辑器在历史图标旁把返回的 `Identity.code` 以“，”连接展示；这个响应没有替换 profile 中的可选身份列表，也不决定创建请求所用的激活身份。

2026-09-13 的引用回复链路确认，该查询返回 `grpc-status: 0`，响应包含一个 Identity，其 `model.id`、`user_id`、`code`、`is_active=true` 均有值。返回身份码与当前账号此前在该主题的回复身份一致，编辑器左下角的历史提示显示同一码；右下角当前身份选择器也显示该码。这个单身份样本确认了查询和展示链路，但不能确定多身份的选择范围、是否包含停用身份及响应顺序。

### PutPost 请求

| Post 字段号 | 字段 | 类型 | 当前创建调用的取值 |
| ---: | --- | --- | --- |
| 2 | `thread_id` | `uint64` | 所属主题的 `model.id` |
| 4 | `identity_code` | `string` | 当前激活身份的 `code` |
| 5 | `content` | `string` | 原始正文文本 |
| 9 | `reply_to_post_id` | `UInt64Value` | 可选，被回复 Post 的 `model.id` |

普通回复只设置前 3 个字段。引用已有回复时，App 在引用目标 ID 为真值的分支构造 wrapper：

```text
PutPost(Post {
  thread_id: <所属主题 ID>
  identity_code: "<激活身份码>"
  content: "示例回复正文"
  reply_to_post_id: { value: <被回复 Post 的 ID> }
})
```

这里的引用值是 Post 主键，不是楼层号。App 没有设置新回复的 `model`、`floor`、`reply_to_floor`、`reply_to_identity_code` 或展开的 `reply_to_post`，也没有复制板块和标签字段。

### 校验、发送与列表更新

回复提交先检查正文 `length` 非零，再检查存在激活身份，错误消息分别为“请输入回帖内容”和“请选择发帖身份”。正文不调用 `trim()`；其他服务端输入与权限约束尚未确认。

发送按钮在提交期间禁用并显示加载指示。失败显示“回帖失败”及错误消息，点击“好”后复位提交状态。成功则标记已经发送，删除当前主题的回复草稿，调用可选的 `onReply(返回 Post)`，随后返回上一页。

当前 Thread 页的完成回调会重置回复加载状态并触发新查询，按原排序处理：

| 发送前的排序 | 回调处理 |
| --- | --- |
| 最早 `SORTASC` | 保持最早，使用返回 Post 的 `floor` 作为定位目标 |
| 最新 `SORTDESC` | 保持最新，从该排序首屏重新查询 |
| 热门 `SORTPOPULAR` | 切换为最新，再重新查询 |

上述分支都会退出“只看楼主”。最早排序的楼层定位与分页构造见[Thread 页面模块](04-thread.md#首屏楼层定位与上下加载)。回调没有直接把新 Post 追加到旧数组，也没有重新读取主题正文或 profile；因此不能据此假定主题回复计数、Feed 和个人统计同时刷新。

## 草稿、预览与正文引用

### 草稿保存和恢复

两个编辑器使用客户端本地草稿存储，相关读取、保存和删除不调用 TreeHole RPC。进入页面发现草稿时，弹出“有未完成的草稿，是否继续编辑？”，提供删除草稿或继续编辑两个选项。

| 草稿 | 存储标识 | 保存内容 | 离开页面时的保存条件 |
| --- | --- | --- | --- |
| 新主题 | `draft` 下的 `thread` | `title`、`content`、`categoryId`、`tagIds` | 尚未发送，且标题、正文、板块或标签任一非空 |
| 回复 | `draft` 下的 `postOfThread<主题 ID>` | `content`、`replyToPost` | 尚未发送，且正文或被回复对象存在 |

保存发生在导航离开页面的回调中，不是每次输入都提交。主题草稿共用一个标识，回复草稿按主题分开；两者都不保存发帖身份，恢复后仍使用当前 profile 的激活身份。

主题草稿恢复时，板块 ID 与标签 ID 要重新匹配当前可用目录，已不在目录中的选项可能无法恢复。其恢复回调给原生正文输入框赋值，但未直接同步正文编辑状态；恢复后不再输入便发送时，两者是否一致尚未验证。

回复恢复回调同时恢复输入框内容、正文状态与 `replyToPost`。2026-09-09 的观察确认了普通回复离开后重新进入可以恢复正文，恢复过程中没有 `PutPost`；2026-09-13 另确认了仅选板块的主题草稿可恢复板块。主题草稿的正文状态同步、带引用的恢复、跨进程恢复及删除草稿后的完整行为仍未验证。

### 预览与传送门

两个编辑器均把当前正文交给 Markdown 预览页面，预览入口不提交 `PutThread` 或 `PutPost`。2026-09-13 的引用回复观察确认，预览显示输入的中文正文，返回编辑器后正文与引用目标均保留；这段预览往返没有产生新的 TreeHole RPC。该样本只覆盖普通文本，完整 Markdown 和嵌入内容的渲染兼容性尚未逐项验证。

正文工具中的“插入传送门”先检查主题 ID 和可选楼层文本，再用读取接口确认目标：

| 输入目标 | 查询构造 | 成功后插入正文的形式 |
| --- | --- | --- |
| 主题 | `GetThread(PostsQueryRequest{thread_id})`，不设置 `should_statistic` | `#000123` |
| 主题中的楼层 | `GetPost(Post{thread_id, floor})` | `#000123!7` |

表中的数字为格式示例，主题 ID 会补足至少 6 位。`GetPost` 使用 Post 的 field 2 `uint64 thread_id` 和 field 3 `uint64 floor`，不设置 `model.id`。查询失败的界面统一显示“无法插入传送门 / 帖子不存在”，该文案不能证明服务端错误一定是目标不存在。

2026-09-13 在新主题编辑器输入不带 `#` 的主题数字时，本地提示“无法插入传送门 / 请检查帖子 ID”，没有 RPC。改为 `#` 加六位主题编号、楼层为 5 后，`GetPost` 返回 HTTP 200、`grpc-status: 0`，正文插入对应的 `#<六位主题编号>!5`。

该 `GetPost` 响应包含目标 Post 的主键、主题 ID、楼层、身份码、正文、摘要和引用关系 wrapper，并展开 `identity` 与所属 `thread`（后者还展开 Category）。此样本没有展开 `reply_to_post`，与此前 `GetThreadPostsEx` 的引用回复列表样本不同。存在引用 ID 不能保证所有读取接口都返回引用正文；传送门插入仅需查询确认目标，其文本后来已从最终发帖正文移除。

传送门最终是 `content` 中的文本；它不设置 `reply_to_post_id`。结构化回复关系与正文链接可以分别存在，服务端通知与提及效果尚未通过这两种写入路径对照验证。

## 删除主题与回复

### 入口与请求

主题和回复操作栏分别依据 `Thread.can_delete`（field 27）、`Post.can_delete`（field 22）显示删除入口。确认弹窗提示不可恢复；只有用户确认后才调用删除 RPC。

原 App 直接传入操作栏收到的完整 Thread 或 Post 实体，编码器输出其中已经填充且符合编码条件的字段。它没有重新构造只含 `model.id` 的请求；`DeleteThread` 和 `DeletePost` 都返回名为 `EmptyRequest` 的空消息。

复现调用时应区分“实体主键”和“当前已证实的请求构造”：`Thread{model:{id}}` 或 `Post{model:{id}}` 可以表达目标，但服务端是否接受这种精简删除请求尚未验证。回复的 `floor` 也不能代替 Post 主键。

### 成功与失败回调

| 操作 | 成功后的客户端行为 | 失败后的客户端行为 |
| --- | --- | --- |
| `DeleteThread` | 返回上一页 | 显示“删除失败”及错误消息 |
| `DeletePost` | 若有更新回调，将原 Post 的 `status` 改为 `POSTSTATUSKILLED = 2` 后交回详情页 | 显示“删除失败”及错误消息 |

删除回复的本地状态修改用于触发已删除楼层的展示，服务端没有在该响应中返回新的完整 Post。静态回调等待 `DeletePost` 成功，再将原 Post 的 `status` 设为 2，并调用页面更新回调；没有主动重新请求整份回复列表，也未同步刷新主题或 Feed 计数。实际页面仍可能随后触发列表的游标追加查询，不能把“没有完整刷新”理解成删除后绝不会出现读取请求。

2026-09-13 已验证删除当前账号刚创建的主题和回复，并执行删除后的独立读取，具体结果见下文。这些样本没有确定一般删除权限、时间限制、实际不可恢复性或服务端存储层的删除方式。

### 主题删除与读回

2026-09-13，在刚创建的科技主题详情中点击“删除”，弹窗提示“确定要删除这个主题帖？此操作将不可恢复。”，确认期间没有新增业务 RPC。点击“确定”一次后调用 `/model.TreeHole/DeleteThread`，请求与响应类型为 `Thread → EmptyRequest`，使用 `application/grpc-web-text+proto`。

请求编码当前详情已读回的完整 Thread：`model` 的主键及创建、更新时间，`title`、`category_id`、展开的 `category`、`identity_code`、`content`、`last_reply_at`、展开的 `identity`、`preview`、`can_delete=true`，以及空内层消息形式的 `is_alice`、`disable_hate` wrapper。`status=0` 及零计数没有编码。该请求包含详情读取补充的身份对象和读回时间精度，不能把它描述为只提交 ID 或直接重用最初的创建响应。

`DeleteThread` 返回 HTTP 200，一个长度为 0 的 protobuf 数据帧，以及 `grpc-status:0`、空 `grpc-message` 的 body trailer。删除响应没有返回更新后的 Thread。页面随后回到此前的通知页，与静态成功回调等待 RPC 后调用 `navigation.goBack()` 一致；本次没有显示主题删除占位页，也没有自动查询 Feed、通知、未读计数或个人资料。失败分支的“删除失败”弹窗仍仅由静态实现确认。

为确认删除后的读取行为，随后手动从首页进入编号跳转，查询刚删除的主题：

```text
GetThread request: { thread_id: <已删除主题 ID> }
HTTP status: 200
Response header grpc-status: 2
Response header grpc-message (decoded): 帖子不存在
Content-Length: 0
Body: no data frame or trailer frame
```

这里的错误状态来自 HTTP 响应头，`grpc-message` 使用百分号编码；不能把 HTTP 200 和空正文解释为成功返回空 Thread，也不能根据中文消息将实际状态 2 改记为 5。编号跳转页显示“错误 / 帖子不存在”，没有导航到详情，因而没有详情阶段的 `GetThread{should_statistic:true}` 或 `GetThreadPostsEx`，也没有 `SearchThreads`。

删除后的独立查询确认当前账号无法再通过该 ID 取得主题。此行为与回复删除后仍返回占位 Post 的样本不同，但不据此判断数据库是否物理删除、其他账号读取结果或重复删除的服务端行为。

### 回复删除与读回

2026-09-13，删除[引用回复与关联读取](#引用回复与关联读取)流程中创建的第 7 楼。点击该楼的“删除”后出现“确定要删除这个回帖？此操作将不可恢复。”确认框；确认框停留期间没有新增 TreeHole RPC，点击“确定”后仅发送一次 `DeletePost`。

请求包含当前列表中的 Post 实体：除 `model.id` 外，还携带创建与更新时间、`thread_id`、`floor`、`identity_code`、原始 `content` 和 `preview`、三个引用 wrapper、`identity`、展开的 `reply_to_post`、`can_delete=true`，以及空消息形式的 `hide_identity` 和 `disable_hate` wrapper。正常状态 0 没有编码为请求中的 `status` 字段。该报文确认 App 提交完整实体，但不能证明这些附加字段都是服务端必需字段。

`DeletePost` 返回 HTTP 200、一个长度为 0 的 Protobuf 数据帧和 `grpc-status: 0` trailer。页面随后把原回复卡片替换为“此楼已被删除。”与原楼层号，原正文、引用卡片、身份信息和操作按钮不再显示；没有重新导航，也没有收到包含更新后 Post 的删除响应。

| 阶段 | 实际请求 | 结果 |
| --- | --- | --- |
| 确认删除 | `DeletePost(<当前 Post 实体>)` | 空消息成功响应，页面显示删除占位行 |
| 删除后自动追加 | `GetThreadPostsEx{thread_id, top:1, last:7, size:15}` | 空列表；不是从起始游标重新加载 |
| 主动返回列表顶部并下拉刷新 | `GetThreadPostsEx{thread_id, size:15}` | 第 1 至 7 楼仍在列表中，第 7 楼已变为删除状态 |

删除后自动追加查询发生于页面占位行出现的同一阶段。结合静态代码中独立的 `onEndReached` 加载入口，可以推测卡片高度变化促成了触底加载；本次没有记录组件事件，因此不把这一具体触发原因视为已验证。删除回调本身只更新本地状态，观察窗口内也没有 `GetThread`、`GetProfile` 或 Feed 查询。主动下拉刷新是本次为确认服务端状态另行执行的操作，不属于删除回调。

刷新后的目标 Post 保留相同主键、`thread_id`、楼层、身份码和引用关系，关键字段如下：

```text
model: { id: <原 Post ID> }
floor: 7
status: 2
content: "[此帖已被删除]"
preview: "[此帖已被删除]"
reply_to_post_id: { value: <第 5 楼的 Post ID> }
reply_to_floor: { value: 5 }
can_delete: true
```

该读回还保留展开的引用对象，`model.updated_at` 与删除前相同。页面仍只渲染删除占位行；服务端正文占位字符串与页面的固定提示文案不同。因此复现时应根据 `status=POSTSTATUSKILLED` 选择展示分支，不能仅根据 `can_delete` 显示删除按钮，也不能仅根据更新时间判断内容是否已删除。此样本确认的是读取接口返回删除占位实体，不涉及数据库是否物理删除原正文的结论。

## 举报与投诉

### 入口与 Report 消息

主题正文长按菜单、主题更多菜单和回复长按菜单均有“投诉”。点击后只确认是否投诉当前主题或楼层，没有填写说明或选择分类的步骤。

| 字段号 | Report 字段 | 类型 | 当前 App 投诉请求 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 未设置 |
| 2 | `user_id` | `uint64` | 未设置 |
| 3 | `target` | `ReportTarget` | 主题为 0，回复为 1 |
| 4 | `type` | `ReportType` | 未设置，使用默认值 0 |
| 5 | `target_id` | `uint64` | 被投诉 Thread 或 Post 的 `model.id` |

`ReportTarget` 为 `REPORTTARGETTHREAD = 0`、`REPORTTARGETPOST = 1`。已恢复的 `ReportType` 如下，但这些分类没有在当前投诉入口中供用户选择。

| ReportType | 值 |
| --- | ---: |
| `REPORTTYPENORMAL` | 0 |
| `REPORTTYPEPOLITICS` | 1 |
| `REPORTTYPEPORN` | 2 |
| `REPORTTYPECONTACT` | 3 |
| `REPORTTYPEABUSE` | 4 |
| `REPORTTYPEKY` | 5 |

### 请求构造与反馈

```text
PutReport(Report {
  target: 0
  target_id: <主题 ID>
})

PutReport(Report {
  target: 1
  target_id: <Post ID>
})
```

回复投诉取的是被投诉回复的主键，不是所属主题 ID 或楼层号。主题的 `target=0` 与默认 `type=0` 通常都不编码，因此主题投诉的实际 payload 可以只有 field 5；这不表示目标类型丢失。消息本身没有自由文本说明字段。

确认回调等待 `PutReport` 完成后提示“投诉成功”，不读取返回 Report 的具体字段。两个主题投诉入口还会关闭菜单；回复投诉回调没有相同的显式关闭步骤。上述回调未见专门的失败 `catch`、加载状态或重复投诉处理。

上述反馈来自静态实现，动态样本尚未验证成功分支。能否投诉自己、重复投诉限制、分类的服务端接受范围、成功响应的实际字段及最终处理结果均未验证；客户端成功提示不能证明目标已经被隐藏或删除。

### 主题投诉的动态链路

2026-09-13 从编号跳转进入深水区的一条主题，经右上角更多菜单提交了一次投诉。页面标题、板块及 `Thread.model.id` 均与指定目标相符。观察到的业务调用顺序如下：

| 操作 | RPC 与结果 |
| --- | --- |
| 按主题编号跳转 | `GetThread{thread_id}` 预查询，HTTP 200、`grpc-status: 0` |
| 进入详情 | `GetThread{thread_id, should_statistic: true}`，HTTP 200、`grpc-status: 0` |
| 读取回复 | 两次 `GetThreadPostsEx{thread_id, size: 15}`，均成功返回空列表；页面显示“暂时还没有回帖” |
| 打开更多菜单并选择“投诉” | 显示“确定要投诉这个主题帖？”及取消、确定按钮；这两步未观察到新增业务 RPC |
| 点击确定一次 | 调用 `/model.TreeHole/PutReport`；约 58.17 秒后收到 HTTP 503 响应头，未取得完整响应 |
| 手动退出后重新进入 | 再次完成预查询、详情读取及两次空回复列表读取，均为 HTTP 200、`grpc-status: 0` |

更多菜单同时展示“订阅设置”和“复制链接”，打开菜单没有触发订阅接口。投诉确认没有原因输入框或分类选择，也没有先调用身份查询接口。

本次 `PutReport` 的 protobuf 请求仅编码 field 5，解码为 `Report{target_id: <主题 ID>}`；protobuf 消息长 4 字节，外层为 flags=0 的 gRPC-Web 数据帧。结合生成代码可确认，`target=REPORTTARGETTHREAD(0)` 和 `type=REPORTTYPENORMAL(0)` 使用默认值而省略，`model`、`user_id` 未设置，请求不携带完整 Thread。

捕获的响应头声明 `application/grpc-web-text+proto` 和 `Content-Length: 95`，但响应正文为未捕获状态，且记录了 `stream reset by client (INTERNAL_ERROR)`。因此没有可解码的 Report 或 gRPC trailer；不能将其记作空 Report，也不能将流重置中的 `INTERNAL_ERROR` 当作服务端返回的 gRPC 状态码。HTTP 503 无法单独说明业务拒绝原因，也不足以判断服务端是否已经保存投诉。

确认后对话框消失，请求等待期间底部菜单仍可见，截图未捕获到“投诉成功”提示。静态成功分支是在等待 RPC 完成后关闭菜单并提示成功，没有显式刷新主题、Feed 或个人信息；这次捕获中，提交后至手动重新进入前也未出现这些业务读取。

重新进入后，同一账号仍能读取原主题，返回的 `status` 未编码，按默认值为 `THREADSTATUSNORMAL(0)`，回复列表仍为空。这只说明本次观察窗口内主题仍可读取，不能据此判断投诉记录是否写入或最终审核结果。为避免重复提交产生不明确的副作用，本次没有重试；主题正文长按入口及回复投诉尚未动态验证。

## 已验证结果与边界

### 普通回复

2026-09-09 的一次普通回复发送确认了以下结果。示例只保留字段关系，不记录具体账号、正文或实体 ID。

```text
PutPost 请求字段：
  2 thread_id: <所属主题 ID>
  4 identity_code: <激活身份码>
  5 content: <回复正文>
  // Field 9 reply_to_post_id: absent

成功响应片段：
  model: { id: <新回复 ID> }
  floor: <新楼层号>
  can_delete: true
```

该请求返回 HTTP 200，gRPC trailer 为 `grpc-status: 0`；发送后页面显示对应楼层和删除入口，删除未执行。这一观察支持普通回复成功路径，包括草稿恢复、请求字段、返回实体及发送后展示。

### 引用回复与关联读取

2026-09-13，通过主题编号入口进入一个已有 6 条回复的主题，核对第 5 楼正文后点击该楼的“回复”，预览正文并发送。编辑器顶部显示第 5 楼的身份码与正文摘要。实际请求按以下顺序出现；其中详情页的主题与回复查询在时间上重叠。

| 阶段 | RPC 与关键字段 | 实际结果 |
| --- | --- | --- |
| 主题编号预查询 | `GetThread{thread_id}` | 成功取得主题，随后进入详情 |
| 详情初始化 | `GetThread{thread_id, should_statistic:true}`；`GetThreadPostsEx{thread_id, size:15}` | 两个请求独立发出；列表返回第 1 至 6 楼 |
| 列表追加读取 | `GetThreadPostsEx{thread_id, top:1, last:6, size:15}` | 返回空列表；后续滚动又出现同参数的空查询 |
| 进入引用回复编辑器 | `GetThreadUserIdentities{model:{id:<主题 ID>}}` | 返回一个历史 Identity，并显示在编辑器中 |
| 预览并返回 | 无新增 TreeHole RPC | 正文和引用目标保留 |
| 点击发送 | `PutPost`，设置 `thread_id`、`identity_code`、`content`、`reply_to_post_id` | 成功创建第 7 楼，引用目标仍为第 5 楼 |
| 返回详情 | `GetThreadPostsEx{thread_id, size:15}` | 重新取得第 1 至 7 楼，包含新回复及展开的引用对象，页面滚动到第 7 楼 |
| 返回后的追加读取 | `GetThreadPostsEx{thread_id, top:1, last:7, size:15}` | 返回空列表 |

上述 RPC 均返回 HTTP 200，且 trailer 为 `grpc-status: 0`。本次只有一次 `PutPost`；发送后到返回页面及追加查询结束，没有新的 `GetThread`、`GetProfile` 或 Feed 查询。初始排序为“最早 / 全部评论”，返回后仍为该状态；其他排序及“只看楼主”下的发送回调没有在本次运行。

请求中的引用字段是被回复 Post 的主键，服务端在响应中补充被回复身份和楼层：

```text
PutPost 请求：
  thread_id: <主题 ID>
  identity_code: <当前身份码>
  content: <回复正文>
  reply_to_post_id: { value: <第 5 楼的 Post ID> }

PutPost 成功响应片段：
  model: { id: <新 Post ID> }
  floor: 7
  reply_to_post_id: { value: <第 5 楼的 Post ID> }
  reply_to_identity_code: { value: <第 5 楼的身份码> }
  reply_to_floor: { value: 5 }
  can_delete: true
```

这次 `PutPost` 响应没有携带 `identity` 或 `reply_to_post` 展开实体。随后独立的 `GetThreadPostsEx` 响应才包含新回复的 `reply_to_post`，其主键、楼层、正文和 `preview` 对应第 5 楼；页面据此显示引用卡片、完整新正文和删除入口。因而创建成功响应与列表读取响应的实体展开程度并不相同，不能要求它们始终包含相同字段。

该回复随后通过原 App 删除，删除请求、占位展示和服务端读回见[回复删除与读回](#回复删除与读回)。创建与删除主题、传送门使用的 `GetPost` 已补充动态成功样本；投诉仍缺少动态成功报文。带标签创建主题、匿名板块创建及切换身份后发帖未验证。尚未验证的共同边界包括文本长度与内容校验、失效身份或受限账号、请求成功但响应丢失后的重试、连续点击和重复操作，以及服务端是否接受比原 App 更少的字段。客户端禁用按钮和本地发送标记不构成服务端幂等保证；本次也没有验证引用回复是否为对方产生站内通知。
