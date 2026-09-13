# 用户模块

本文记录 Android App 2.0.19（versionCode 77）的个人资料、个人内容列表、身份管理、设置与屏蔽，以及自动签到。接口字段和页面调用方式以 App 实现为依据；既有动态观察覆盖个人页面、列表、身份配额、设置保存与签到，身份创建、停用和切换尚未实际验证。

所有 RPC 均使用带认证的 TreeHole gRPC-Web 调用，通用格式见[App 通信通用协议](01-rpc-protocol.md)。登录、会话恢复和退出见[登录认证模块](02-authentication.md)；主题订阅使用独立消息，归入[站内通知与主题订阅模块](07-notifications-subscriptions.md)。

## 接口与数据来源

| RPC | 请求 → 响应 | App 中的用途 |
| --- | --- | --- |
| `GetProfile` | `EmptyRequest → User` | 取得当前账号、身份、设置、余额和统计 |
| `GetSiteConfig` | `EmptyRequest → SiteConfig` | 初始化站点配置，个人页读取其中的背景图地址 |
| `GetPunishments` | `EmptyRequest → PunishmentsResponse` | 个人页读取本人受到的限制提示 |
| `GetUserThreads` | `ThreadsQueryRequest → ThreadsResponse` | 我的发帖 |
| `GetUserPosts` | `PostsQueryRequest → PostsResponse` | 我的回帖 |
| `GetUserFavThreads` | `ThreadsQueryRequest → ThreadsResponse` | 我的收藏 |
| `GetCreateIdentityQuota` | `EmptyRequest → QuotaResponse` | 身份页读取领取配额 |
| `CreateIdentity` | `EmptyRequest → User` | 领取新身份 |
| `SetActiveIdentity` | `IDRequest → User` | 设置默认发帖身份 |
| `DisableIdentity` | `Identity → User` | 身份菜单中的“删除” |
| `UpdateSetting` | `Setting → Setting` | 保存个人设置 |
| `CheckIn` | `EmptyRequest → FishResponse` | 恢复登录态后的自动签到 |

自定义时间线另用 `GetAllCategories` 和 `GetAllTags(all=true)` 获取目录，其字段见[Feed 页面模块](03-feed.md#板块与标签目录)。个人页面没有独立的 `GetSetting` 或 `GetIdentities` RPC；设置和身份列表都来自 `User`。生成服务中另有 `GetUserStats`、`GetUserParticipateThreads`，但当前个人页没有确认的调用入口。

## 个人资料与账户展示

### User 与关联数据

`GetProfile` 不带用户 ID，取得的是认证对应的当前用户。App 将响应转换为对象保存到全局登录状态；“我的”、账户、身份和设置页面读取这份状态。

| 字段号 | User 字段 | 类型 | 用途或已知含义 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 用户 ID、注册时间等公共元数据 |
| 2 | `account` | `string` | 账号名；账户页用它拼接邮箱 |
| 3 | `identities` | `repeated Identity` | 身份管理与编辑器可选身份 |
| 4 | `status` | `UserStatus` | NORMAL 0、READONLY 1、BANNED 2 |
| 5 | `role` | `UserRole` | NORMAL 0、ADMIN 1、SUPERADMIN 2；本文不展开管理功能 |
| 6 | `setting` | `Setting` | 屏蔽和显示偏好 |
| 7 | `fish` | `UserFish` | 小鱼干总余额 |
| 8 | `stat` | `UserStat` | 个人统计 |
| 9 | `config` | `UserConfig` | 附加配置，当前个人设置页不编辑它 |

关联消息的结构如下。`UserConfig` 与 `Setting` 是不同消息，不能混入 `UpdateSetting`。

```text
UserFish:
  1 Model model
  2 uint64 user_id
  3 double fish_count

UserStat:
  1 uint64 user_id
  2 int64 liked_count
  3 int64 thread_count
  4 int64 appreciation_count

UserConfig:
  1 Model model
  2 uint64 user_id
  3 uint32 extra_slot
  4 uint32 extra_gacha

SiteConfig:
  1 Model model
  2 string user_bg_url
```

`UserConfig` 附加数值的业务规则尚未确认，当前身份页的领取判断也没有读取它们。个人页统计直接读取 `User.stat`，不能用独立的 `UserStatsResponse` 结构替代这个内嵌消息。

### 页面字段映射与刷新

| 页面展示 | 数据来源及处理 |
| --- | --- |
| 账号与 UID | `User.account`、`User.model.id` |
| “发帖”数 | `User.stat.thread_count`，缺失时按 0 展示 |
| “获赞”数 | `User.stat.liked_count`，缺失时按 0 展示 |
| 小鱼干余额 | `User.fish.fish_count`，缺失时按 0；显示前计算 `Math.round(fish_count * 10) / 10` |
| 个人页背景 | `SiteConfig.user_bg_url`；空字符串时使用 App 默认图片 |
| 账户页邮箱 | `User.account + "@sjtu.edu.cn"` |
| 账户页注册日期 | `User.model.created_at.seconds` 转换后格式化为 `YYYY-MM-DD` |

个人页的头像使用 App 自带图片，当前页面没有上传头像、修改昵称或修改邮箱的调用。账户页提供资料展示和退出登录，不额外请求资料。其邮箱后缀是客户端展示逻辑，不能据此认定 `account` 在线路上已经包含完整邮箱地址。

“我的”挂载时调用 `GetPunishments`，同时用已有 profile 渲染页面，没有等待处罚查询后才加载所有内容，也没有在每次聚焦时重新调用 `GetProfile`。因此服务器端余额或统计发生变化后，页面可能继续显示先前保存在内存中的值。

### 本人限制提示

`GetPunishments(EmptyRequest)` 返回 field 1 `repeated Punishment punishments`。个人页逐项显示限制对象、到期时间与限制类型，不提交处罚操作。

存在 `identity_id` wrapper 时，提示对象取展开的 `identity.code`；否则显示“帐号”。到期时间使用 `end_at`，格式为 `YYYY-MM-DD HH:mm`。`type` 决定提示文字：

| PunishType | 提示内容 |
| --- | --- |
| `PUNISHTYPEMUTE = 0` | 禁止发言 |
| `PUNISHTYPENOCREATETHREAD = 1` | 禁止创建新主题帖 |
| `PUNISHTYPEBANCATEGORY = 2` | 禁止在 `category.name` 对应板块发言 |

已恢复的消息字段如下；存在关联实体或其他字段，不表示个人页会逐项展示。

| 字段号 | Punishment 字段 | 类型 |
| ---: | --- | --- |
| 1、2 | `model`、`end_at` | `Model`、`Timestamp` |
| 3、4 | `user_id`、`identity_id` | `UInt64Value` |
| 5、6 | `type`、`reason` | `PunishType`、`string` |
| 7、8、9 | `category_id`、`from_thread_id`、`from_post_id` | `UInt64Value` |
| 10、11 | `from_thread`、`from_post` | `Thread`、`Post` |
| 12、13 | `ban_user`、`days` | `bool`、`uint64` |
| 14、15、16 | `category`、`user`、`identity` | `Category`、`User`、`Identity` |
| 17 | `announcement_thread_id` | `uint64` |

已有运行观察确认此查询发生于个人页挂载。不同限制类型的真实提示、过期记录的返回规则及受限时各写入接口的错误尚未逐项验证。

## 我的发帖、回帖与收藏

### 查询与分页

三个入口均请求当前账号的内容，未设置用户 ID，也未设置板块、标签或主题范围。请求消息结构沿用[Feed 页面模块](03-feed.md#主题查询消息)与[Thread 页面模块](04-thread.md#getthread-请求)，但游标的业务含义不同。

| 页面 | 请求 | 首屏或刷新 | 继续加载 |
| --- | --- | --- | --- |
| 我的发帖 | `GetUserThreads(ThreadsQueryRequest)` | `last=0, size=10, sort=1` | `last` 为当前已加载主题数量 |
| 我的收藏 | `GetUserFavThreads(ThreadsQueryRequest)` | `last=0, size=10, sort=1` | `last` 为当前已加载主题数量 |
| 我的回帖 | `GetUserPosts(PostsQueryRequest)` | `last=0, size=10, sort=1` | `last` 为当前末条 Post 的 `model.id` |

`sort=1` 表示 `SORTDESC`。前两者将数量转换为字符串赋给 `int64 last`；刷新时使用空字符串，由当前编码器写为整数 0。我的回帖使用 `uint64 last`，没有设置 `top`、`thread_id`、`only_author` 或 `should_statistic`，也不使用带 `direction` 的 `PostsQueryRequestEx`。

例如，已加载 10 个收藏后，下一次构造为：

```text
GetUserFavThreads(ThreadsQueryRequest {
  last: 10
  size: 10
  sort: 1
})
```

我的回帖同样取得 10 条后，下一次 `last` 应来自末条回复的主键，不能照搬上例的 10，也不能使用该回复的楼层号。`ThreadsResponse` 的 field 1 为 `repeated Thread threads`；`PostsResponse` 的 field 1 为 `repeated Post posts`，field 2 为 `uint64 total`，当前个人回复列表未用 `total` 控制结束。

列表挂载时请求首屏，下拉刷新延迟约 800 ms 重取，触底直接继续加载。成功非空时刷新替换、分页追加；空响应不会清空旧数组，也不设置持久的结束标志。当前实现未按 ID 去重，没有专门的分页请求互斥或失败后统一恢复逻辑。这些是静态实现，精确分页边界、并发变化和失败表现尚未动态核对。

### 卡片展示与详情定位

我的发帖和收藏共用主题卡片，两个入口均关闭已读置灰；我的发帖还开启身份显示。其余主题卡片字段与个人屏蔽判断见[Feed 页面模块](03-feed.md#主题卡片与详情入口)。

我的回帖使用独立的简略卡片：显示所属主题标识、`floor`、创建时间、身份码及最多 3 行 `preview`；点赞数和点踩数分开显示，不计算成详情操作栏的净值。卡片直接读取展开的 `Post.thread` 和 `Post.identity`，没有逐条补查关联对象。

点击个人回复卡片时，将 `Post.thread` 与 `Post.floor` 交给 Thread 页面，再由详情页请求正文并定位附近回复。个人回复卡片本身不提供点赞或删除操作，也没有复用详情回复组件的关键词、状态和净点踩折叠分支。

既有运行观察支持三个列表能够加载和滚动；早期记录主要确认页面表现、路径和 HTTP 200，不能将各页精确游标及每条响应都视为已经完成报文验证。

## 身份管理

### 身份列表与消息

身份页直接遍历 `User.identities`，不单独获取身份列表。每行显示 `code`；次行优先显示 `remark`，为空时显示由 `model.created_at` 计算的相对创建时间。`is_active=true` 的身份显示勾选标识。

| 字段号 | Identity 字段 | 类型 | 用途或已知含义 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 身份主键与创建时间 |
| 2 | `user_id` | `uint64` | 所属用户 |
| 3 | `code` | `string` | 身份码，发帖和回复读取此值 |
| 4 | `status` | `IdentityStatus` | NORMAL 0、DELETED 1、BANNED 2 |
| 5 | `type` | `IdentityType` | NORMAL 0、ADMIN 1，仅记录结构 |
| 6 | `is_active` | `bool` | 当前默认身份 |
| 7 | `remark` | `string` | 身份说明 |
| 8 | `is_special` | `bool` | 特殊身份标志，具体规则未确认 |

当前列表没有再按 `status` 筛选，也没有重命名或编辑备注的入口。个人的全局 `Identity` 与回复中的 `UserThreadIdentity` 是不同消息，后者见[Thread 页面模块](04-thread.md#thread-与-post-字段参考)。

### 领取配额与新身份

身份页挂载时发送 `GetCreateIdentityQuota(EmptyRequest)`。`QuotaResponse` 的 field 1 为 `uint64 monthly_remain`，field 2 为 `uint64 remain`；当前页面的领取按钮只读取 `monthly_remain`，没有使用 `remain`。

| 页面条件 | 显示行为 |
| --- | --- |
| `User.identities.length ≥ 5` | 显示“最多同时拥有 5 个身份”，不显示领取按钮 |
| 身份数不足 5，配额尚未取得 | 暂不显示领取按钮 |
| 身份数不足 5，`monthly_remain = 0` | 显示“本月领取次数已用尽” |
| 身份数不足 5，`monthly_remain > 0` | 显示“领取新身份” |

点击领取会确认本月剩余数量，确认后发送 `CreateIdentity(EmptyRequest)`，不提交自定义身份码。成功后用返回的完整 `User` 替换本地 profile，结束按钮加载状态，并再次请求领取配额。没有专门的失败 `catch` 或 `finally` 保证复位加载状态。

“最多 5 个”是当前客户端固定的入口条件，配额值来自服务端；尚未验证服务端实际容量限制、配额重置时区、领取后是否自动激活，以及特殊账号条件。

### 默认身份与停用

非激活身份的菜单包含“设为默认”和“删除”，当前激活身份的菜单为空。原 UI 因此不能直接删除激活身份。

```text
SetActiveIdentity(IDRequest {
  id: <Identity.model.id>
})

DisableIdentity(Identity {
  model: { id: <Identity.model.id> }
})
```

`IDRequest` 的 field 1 为 `uint64 id`。两个请求都使用身份主键；设置默认不发送身份码，停用只构造嵌套的 `Identity.model.id`，不复制完整身份或手动设置 `status`。

删除确认文案说明历史发帖不受影响、以后不能再用该身份创建新帖，并提示不可恢复。这是客户端展示的业务说明，历史内容保留和恢复限制尚未通过真实停用验证。

两种操作成功后均将响应 `User` 写回全局 profile，没有另外调用 `GetProfile`。当前回调也没有删除后重新读取领取配额的处理。身份页未见专门的 RPC 失败提示或回滚分支。

发帖和回复编辑器中的身份选择器也调用 `SetActiveIdentity` 并更新全局 profile，选择行为会修改默认身份。提交内容时再从 `User.identities` 查找 `is_active` 身份并发送其 `code`，不能将编辑器选择理解为只对单篇草稿生效的本地选项。

## 设置与屏蔽

### Setting 与页面入口

“我的 → 设置”包含屏蔽词、自定义时间线，以及“置灰已读主题帖”“折叠点踩过多的主题帖”“折叠点踩过多的楼层”三个开关。打开设置页读取已有 `User.setting`，编辑提交才调用 `UpdateSetting`。

| 字段号 | Setting 字段 | 类型 | 含义与当前行为 |
| ---: | --- | --- | --- |
| 1、2 | `model`、`user_id` | `Model`、`uint64` | 原 UI 保存时不设置 |
| 3 | `filtered_words` | `string` | JSON 字符串数组，例如 `["关键词"]` |
| 4 | `filtered_tag_ids` | `string` | JSON 数字数组，保存排除标签的 ID |
| 5 | `inactive_read` | `BoolValue` | 已读主题置灰 |
| 6 | `hide_bad_posts` | `BoolValue` | 净点踩回复折叠 |
| 7 | `hide_bad_threads` | `BoolValue` | 净点踩主题折叠 |
| 8 | `enable_push_notifications` | `BoolValue` | 附加通知偏好，当前设置页没有对应开关 |
| 9 | `enable_utilities` | `BoolValue` | 附加入口配置，当前设置页没有对应开关 |
| 10 | `filtered_category_ids` | `string` | JSON 数字数组，保存排除板块的 ID |

三个列表均是 Protobuf string 内嵌 JSON 数组。清空时发送字符串 `"[]"`，不能改为 repeated 字段。板块和标签列表使用数字 ID；客户端采用严格比较，不能用名称或字符串形式的 ID 替代。wrapper 缺失与显式 false 的区别见[App 通信通用协议](01-rpc-protocol.md#默认值与字段存在性)。

### 保存与字段覆盖

`UpdateSetting` 具有覆盖行为。既有对照先提交包含多个 true 开关、板块排除 `[1]` 的设置，再只发送 `inactive_read=false`；后一次响应和独立的 `GetProfile` 读回均显示其他配置被清空或移除。

以下片段只展示该对照中后一次请求及相关返回字段：

```text
UpdateSetting(Setting {
  inactive_read: { value: false }
})

Setting {
  filtered_words: "[]"
  filtered_tag_ids: "[]"
  filtered_category_ids: "[]"
  inactive_read: { value: false }
  enable_utilities: { value: false }
  // hide_bad_posts, hide_bad_threads, enable_push_notifications: absent
}
```

保存单项改动时必须保留其他当前配置，不能依赖“遗漏字段保持不变”。原 UI 不发送 `model` 和 `user_id` 也能成功保存，当前用户由认证确定。

| 提交入口 | 实际发送的 Setting 字段号 | 覆盖风险 |
| --- | --- | --- |
| 设置页三个开关 | 3、4、5、6、7、8 | 遗漏板块排除 field 10 |
| 屏蔽词添加、删除 | 3、4、5、6、7、8 | 同样遗漏 field 10 |
| 自定义时间线开关 | 3、4、5、6、7、8、10 | 保留两个 ID 列表与关键词 |

三个入口都没有提交 field 9；其余布尔 wrapper 从当前设置读取，缺失时按 false 构造，所以保存也可能将缺失转换为显式 false。

已复现的配置丢失过程是：关闭“综合版”后，`filtered_category_ids="[1]"`；随后关闭已读置灰，新请求缺少 field 10，响应和重新读取的 profile 都变为 `"[]"`。屏蔽词提交也捕获到相同字段遗漏，但没有另行重复这套非空板块前置对照。

成功后 App 将响应 `Setting` 写回全局 `User.setting`。关键词和自定义时间线编辑器另有局部编辑状态，不能据成功路径推定失败时会完整恢复。并发保存、旧快照覆盖和断网后的界面一致性尚未验证。

### 自定义时间线

页面挂载时读取 `GetAllTags(TagsRequest{all:true})` 和 `GetAllCategories(EmptyRequest)`，再根据当前排除列表渲染开关。文案“查看以下板块的帖子”“查看包含以下标签的帖子”中的 ON 表示允许：关闭时加入排除列表，打开时移除。

板块的 `hide_in_timeline.value=true` 会使该开关强制关闭并禁用。既有观察中“深水区”即使不在个人排除列表中也显示 OFF；这属于站点目录限制，与用户主动排除不同。

2026-09-08 的完整设置目录包含以下取值，仅作为响应示例，不构成长期固定枚举：

| 板块 | ID |
| --- | --- |
| 综合版、校园、深夜食堂、情感 | 1、2、3、4 |
| 学业、科技、值班室、游戏 | 5、6、7、8 |
| 深水区、泛二次元、时事 | 9、10、11 |

| 标签 | ID |
| --- | --- |
| 灌水、钓鱼、NSFW、吃瓜、干货 | 1、2、3、4、5 |
| 站务、令人不适、🎂、问与答、性相关 | 6、7、8、9、10 |
| 争议、转载、未经证实、讨论、谜语人 | 11、12、13、14、15 |

普通时间线、热门、显式板块和显式标签查询的实际过滤范围不同，详见[Feed 页面模块](03-feed.md#服务端时间线筛选)。配置开关本身不能解释成对全部页面通用的访问限制。

### 屏蔽词编辑与限制

添加或删除词条会生成新的完整 JSON 数组，再合并其他设置发送。添加时拒绝空字符串和与现有词完全相同的重复项，不调用 `trim()`；删除按字符串过滤对应项。

| 输入或操作 | 已确认行为 |
| --- | --- |
| 添加空字符串 | 提示“屏蔽词不能为空”，没有 `UpdateSetting` |
| 添加已有词 | 提示“已有该屏蔽词”，没有 `UpdateSetting` |
| 已有 10 个词 | 当前页面移除添加入口，显示数量上限 |
| 直接提交 11 个词 | 服务端返回 `grpc-status: 2`，消息为“最多可设置 10 个屏蔽词”；读回确认旧配置未替换 |
| 输入 11 个 ASCII 字符的词 | 原 App 能提交成功，服务端读回完整字符串 |

页面文案“每个屏蔽词不超过 10 字符”与上述成功观察不一致。当前只确认 11 个 ASCII 字符可保存，尚未确定真正长度上限，也未验证空白词、Unicode 长度计算等边界。

关键词的内容匹配、已读外观和主题折叠见[Feed 页面模块](03-feed.md#客户端卡片折叠)，回复的对应规则见[Thread 页面模块](04-thread.md#回复展示与引用)。`inactive_read` 的 true/false 保存和读回已验证，颜色数值尚未完成可靠量化；Markdown 链接、代码块等特殊内容的关键词匹配未逐项测试。

### 无设置入口的字段

既有完整设置对照中，`enable_push_notifications` 的 true/false 可以保存和读回；`enable_utilities` 提交 true 后仍返回 false，原因未确认。原个人页判断的是 `enable_utilities` wrapper 是否存在，因此显式 false 时也可能显示附加入口。这里仅记录字段保存和入口判断，不展开其附属功能。

这些字段与单主题的 `Subscribe` 消息不同。修改主题订阅不调用 `UpdateSetting`，也不能从一个配置保存成功推定通知投递已经验证。

## 自动签到与余额

### 触发与响应

App 唯一的业务 `CheckIn` 调用位于恢复登录态后的页面布局初始化链，发生于 profile 和目录初始化之后；验证码登录成功回调没有该调用，具体初始化差异见[登录认证模块](02-authentication.md)。个人页自身没有签到按钮或绑定聚焦的签到调用。

```text
CheckIn(EmptyRequest {})

FishResponse {
  fish_count: 4.4
}
```

`FishResponse` 只有 field 1 `double fish_count`，App 将其显示为本次签到获得的小鱼干数量。上面的 4.4 来自一次成功响应，对应 Protobuf payload 为 `09 9a 99 99 99 99 99 11 40`，不含 gRPC-Web 帧。

成功时显示“签到成功，获得 … 个小鱼干”；失败被空 `catch` 忽略。此调用点没有按日期去重、记录当天已签到或刷新 profile 余额的处理，所以没有提示不能证明没有请求。

### 已观察的成功与重复签到

2026-09-07 的个人页首次进入及已挂载页面切换观察中，有 `GetPunishments`，没有新增 `CheckIn`。应用的 React 上下文重新初始化时，观察到 profile 与目录读取后接 `CheckIn`；这覆盖上下文重新初始化，不代表全部冷启动情形。

| 场景 | 报文与业务结果 |
| --- | --- |
| 当天重复签到 | 响应头 `grpc-status: 2`，解码后的消息为“今天已经签过到了”；响应体为空，没有 `FishResponse` |
| 2026-09-08 首次签到 | HTTP 200，trailer `grpc-status: 0`，返回 `fish_count=4.4`，页面显示对应奖励 |
| 成功后的余额 | 独立读取 `GetProfile` 确认 `User.fish.fish_count` 比签到前增加 4.4 |
| 随后进入个人页 | App 仍显示签到前余额，没有同步刷新 |

奖励值已由提示和余额增量交叉确认。由于启动先读取 profile，签到成功后只显示提示，独立读取得到的新余额不会自动写回 App 的内存状态。`FishResponse.fish_count` 因此不能直接替换为账户总余额，也不能由这次样本推定每日固定奖励 4.4。

## 验证边界

个人页、账户、三个个人列表和身份配额已有运行观察；2026-09-12 的认证样本也确认了成功读取 profile 和站点配置。设置覆盖、原 UI 丢失板块排除、屏蔽词数量限制及一次超出文案长度的成功保存，已有请求和读回对照。签到已有重复错误与次日首次成功的报文、奖励和余额对照。

身份领取、设为默认和停用的真实响应及持久化尚未验证；客户端的 5 个身份上限、月度配额和删除文案不能替代服务端规则。个人列表准确分页边界、各种限制状态、设置失败和并发保存、关键词最大长度，以及签到奖励算法与跨日时区也仍待确认。
