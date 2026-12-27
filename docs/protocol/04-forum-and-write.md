# 论坛浏览、写入与互动协议

本文按 [treehole.proto](../../packages/proto/proto/treehole.proto) 记录请求、响应与游标约定。鉴权头的发送方式见 [RPC 清单](02-rpc-inventory.md)。

## 一、板块与标签元数据

| RPC | 请求 → 响应 | 字段与用法 |
| --- | --- | --- |
| `GetAllCategories` | `EmptyRequest` → `CategoriesResponse` | `repeated Category categories = 1` |
| `GetBrowsableTags` | `EmptyRequest` → `TagsResponse` | `repeated Tag tags = 1`，用于浏览 |
| `GetAllTags` | `TagsRequest` → `TagsResponse` | `bool all = 1`，查询全部标签传 `true`，查询发帖标签传 `false` |

| 字段号 | Category | Tag |
| ---: | --- | --- |
| 1 | `Model model` | `Model model` |
| 2 | `string name` | `string name` |
| 3 | `int32 rank` | `int64 color` |
| 4 | `Int32Value open_time` | `BoolValue hide` |
| 5 | `Int32Value close_time` | `BoolValue browsable` |
| 6 | `BoolValue is_alice` | — |
| 7 | `BoolValue hide_in_timeline` | — |
| 8 | `BoolValue disable_hate` | — |

### 板块开放时段约定

`open_time` 与 `close_time` 按 UTC+8 的 `HHMM` 整数解释。缺少任一包装消息视为开放。普通时段取 `open <= time < close`，跨零点取 `time >= open` 或 `time < close`。这是发帖前的客户端过滤规则，浏览请求未按此过滤。

## 二、信息流与搜索

### 1. 主题信息流（4 个接口）

四个主题列表接口共用同一组请求与响应消息：

| RPC | 业务列表 | 请求 `sort` | `last` 游标语义 |
| --- | --- | --- | --- |
| `GetLatestThreads` | 最新时间线 | `SORTDESC` | 首页传 `0`，后续传上一页末条的 `last_reply_at` |
| `GetHottestThreads` | 热门主题 | `SORTPOPULAR` | **条数偏移量**（已加载主题总数） |
| `GetUserThreads` | 我的主题 | `SORTDESC` | **条数偏移量**（已加载主题总数） |
| `GetUserFavThreads` | 我的收藏 | `SORTDESC` | **条数偏移量**（已加载主题总数） |

请求 `ThreadsQueryRequest`：

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64` | 分页游标，含义随接口变化（见上表） |
| 2 | `size` | `uint32` | 每页条数 |
| 3 | `sort` | `Sort` | `SORTASC` / `SORTDESC` / `SORTPOPULAR` |
| 4 | `category_id` | `uint64` | 可选，按板块过滤 |
| 5 | `tag_ids` | `repeated uint64` | 可选，按标签过滤（packed 编码） |

响应 `ThreadsResponse` 仅包含 `repeated Thread threads = 1`，不返回总数与下一页令牌。

四种请求的 `last` 均从 `0` 开始。偏移量按已收到的条数累加，重复项也计入偏移量。

### 2. 个人回帖列表：`GetUserPosts`

- **签名**：`GetUserPosts(PostsQueryRequest) → PostsResponse`
- **分页游标**：以上一页最后一条回帖的实体 ID 作为下一页游标。
- **响应结构**：`PostsResponse` 含 `repeated Post posts = 1` 和 `uint64 total = 2`。`Post.thread` 可携带所属主题。

### 3. 主题搜索：`SearchThreads`

- **签名**：`SearchThreads(SearchRequest) → ThreadsResponse`

请求 `SearchRequest`：

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `keyword` | `string` | 搜索关键词 |
| 2 | `page_size` | `uint32` | 分页大小（可省略） |
| 3 | `offset` | `uint32` | 分页偏移（可省略） |

请求可编码 `page_size` 和 `offset`，仓库中的搜索调用仅传去除首尾空白的 `keyword`。分页参数是否生效、分词规则和匹配范围未确认。

## 三、主题与回复读取

### 1. 读取主题详情：`GetThread`

- **签名**：`GetThread(PostsQueryRequest) → Thread`
- `PostsQueryRequest` 的字段 1–6 与下文 `PostsQueryRequestEx` 相同，第 7 项为 `bool should_statistic`。详情请求填 `thread_id`，需要统计浏览时传 `true`，无须统计时传 `false`。
- 主题不存在的错误匹配条件为 `grpc-status = 2` 且解码后的 `grpc-message` 为 `帖子不存在`。

`Thread` 消息字段：

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 实体元信息（含 ID、创建/更新时间） |
| 2 | `title` | `string` | 标题，可为空 |
| 3 | `category_id` | `uint64` | 板块 ID |
| 4 | `category` | `Category` | 板块详情 |
| 5 | `tags` | `repeated Tag` | 标签列表 |
| 6 | `identity_code` | `string` | 发帖身份编码 |
| 7 | `content` | `string` | Markdown 正文 |
| 8 | `view_count` | `uint64` | 浏览数 |
| 9 | `like_count` | `uint64` | 点赞数 |
| 10 | `hate_count` | `uint64` | 点踩数 |
| 11 | `reply_count` | `uint64` | 回复数 |
| 12 | `is_top` | `bool` | 是否置顶 |
| 13 | `is_fav` | `bool` | 当前用户是否已收藏 |
| 14 | `is_like` | `bool` | 当前用户是否已点赞 |
| 15 | `is_hate` | `bool` | 当前用户是否已点踩 |
| 16 | `status` | `ThreadStatus` | `THREADSTATUSNORMAL` / `THREADSTATUSHIDE` / `THREADSTATUSCOLLAPSED` |
| 17 | `last_reply_at` | `int64` | 最后回复时间戳（单位见 [01-transport-and-conventions.md](01-transport-and-conventions.md)） |
| 18 | `identity` | `Identity` | 发帖身份详情 |
| 19 | `is_sage` | `bool` | 是否标记为 sage |
| 20 | `is_read_only` | `bool` | 是否只读（禁止回复） |
| 21 | `hide_in_timeline` | `bool` | 是否从时间线隐藏 |
| 22 | `is_alice` | `BoolValue` | 匿名标记 |
| 23 | `last_read` | `UInt64Value` | 服务端记录的上次已读楼层 |
| 24 | `has_read` | `bool` | 当前用户是否已读 |
| 25 | `appreciation_count` | `uint64` | 获赞赏数 |
| 26 | `is_appreciated` | `bool` | 当前用户是否已赞赏 |
| 27 | `can_delete` | `bool` | 当前用户是否有权删除 |
| 28 | `has_popular` | `bool` | 是否达到热门状态 |
| 29 | `remark` | `string` | 备注 |
| 30 | `preview` | `string` | 正文摘要 |
| 31 | `disable_hate` | `BoolValue` | 是否禁止点踩 |
| 32 | `hide_reason` | `string` | 隐藏原因 |

### 2. 回复分页与楼层定位：`GetThreadPostsEx`

- **签名**：`GetThreadPostsEx(PostsQueryRequestEx) → PostsResponse`

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `thread_id` | `uint64` | 主题 ID |
| 2 | `last` | `uint64` | 已加载末楼 |
| 3 | `top` | `uint64` | 起始楼层或已加载首楼 |
| 4 | `size` | `uint32` | 请求条数 |
| 5 | `sort` | `Sort` | `SORTASC`、`SORTDESC`、`SORTPOPULAR` |
| 6 | `only_author` | `bool` | 只看楼主 |
| 7 | `direction` | `LoadDirection` | `LOADDIRECTIONDOWN = 0`、`LOADDIRECTIONUP = 1` |

首次读取使用 `LOADDIRECTIONDOWN`，`last = 0`，`top` 为起始基准楼层（从头读取用 `0`）。续页以已加载首楼和末楼分别作为 `top` 和 `last`。向上请求只保留 `floor < top` 的回复。热门排序使用单页请求。

### 3. 读取单条回帖与主题内身份

- `GetPost(Post) → Post`，请求填 `uint64 thread_id = 2` 与 `uint64 floor = 3`。回帖 ID 在 `Post.model.id`。
- `GetThreadUserIdentities(Thread) → IdentitiesResponse`，请求填 `Thread.model.id`，响应为 `repeated Identity identities = 1`。

`Post` 消息字段：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 实体元信息（含 ID、创建时间） |
| 2 | `thread_id` | 所属主题 ID |
| 3 | `floor` | 楼层号 |
| 4 | `identity_code` | 发帖身份编码 |
| 5 | `content` | Markdown 正文 |
| 6 | `like_count` | 点赞数 |
| 7 | `hate_count` | 点踩数 |
| 8 | `status` | `PostStatus`：`POSTSTATUSNORMAL`、`POSTSTATUSCOLLAPSED`、`POSTSTATUSKILLED`、`POSTSTATUSHIDE` |
| 9 | `reply_to_post_id` | 被引用回帖 ID，`UInt64Value` |
| 10 | `reply_to_identity_code` | 被引用回帖身份，`StringValue` |
| 11 | `reply_to_floor` | 被引用楼层，`UInt64Value` |
| 12 | `is_like` | 当前用户是否已点赞 |
| 13 | `is_hate` | 当前用户是否已点踩 |
| 14 | `identity` | 发帖身份详情 |
| 15 | `reply_to_post` | 被引用回帖详情 |
| 16 | `thread` | 所属主题信息（可选） |
| 17 | `hide_identity` | `BoolValue`，是否隐藏身份 |
| 18 | `user_thread_identity_id` | `UInt64Value`，主题内身份 ID |
| 19 | `user_thread_identity` | 主题内身份详情 |
| 20 | `appreciation_count` | 获赞赏数 |
| 21 | `is_appreciated` | 当前用户是否已赞赏 |
| 22 | `can_delete` | 当前用户是否有权删除 |
| 23 | `remark` | 备注 |
| 24 | `hide_reason` | 隐藏原因 |
| 25 | `preview` | 摘要 |
| 26 | `disable_hate` | `BoolValue`，是否禁止点踩 |

## 四、内容写入与管理

当前定义未收录编辑已发布主题或回帖的独立 RPC。下表“必填”指仓库的写入参数要求。

### 1. 发布主题：`PutThread`

- **签名**：`PutThread(Thread) → Thread`
- 标签上限 3 个来自客户端校验，协议字段为 `repeated Tag`，未声明数量上限。

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 否 | 主题标题，未提供时省略 |
| `category_id` | 是 | 目标板块 ID（`uint64`） |
| `tags` | 否 | 标签对象数组，每项填 `{ model: { id } }` |
| `identity_code` | 是 | 发帖使用的身份编码 |
| `content` | 是 | Markdown 正文，去空白后不能为空 |

### 2. 发布回帖：`PutPost`

- **签名**：`PutPost(Post) → Post`

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `thread_id` | 是 | 所属主题 ID |
| `identity_code` | 是 | 回帖使用的身份编码 |
| `content` | 是 | Markdown 正文，不能为空 |
| `reply_to_post_id` | 否 | 引用目标回帖的 ID（`UInt64Value`） |

**引用字段**：请求仅以 `reply_to_post_id` 表示引用目标。响应可通过 `reply_to_post`、`reply_to_floor` 和 `reply_to_identity_code` 提供引用详情。

### 3. 删除：`DeleteThread` / `DeletePost`

| RPC | 请求 → 响应 | 语义与注意事项 |
| --- | --- | --- |
| `DeleteThread` | `Thread` → `EmptyRequest` | 按读取到的主题原对象编码 |
| `DeletePost` | `Post` → `EmptyRequest` | 按读取到的回帖原对象编码，响应不含删除后的状态 |

`can_delete` 表示删除权限。删除请求的最小字段集和删除后的状态未确认。

### 4. 举报：`PutReport`

- **签名**：`PutReport(Report) → Report`

| 字段 | 说明 |
| --- | --- |
| `target` | `ReportTarget`，举报主题省略，默认 `REPORTTARGETTHREAD = 0`，回帖传 `REPORTTARGETPOST = 1` |
| `target_id` | 被举报的主题 ID 或回帖 ID |
| `type` | `ReportType`，省略时的枚举默认值为 `REPORTTYPENORMAL = 0` |

## 五、互动接口

| RPC | 请求 → 响应 | 请求约定 |
| --- | --- | --- |
| `RateThread` / `RatePost` | `RateRequest` → `Thread` / `Post` | `uint64 id = 1`，`RateType type = 2` |
| `FavThread` | `FavRequest` → `Thread` | `uint64 id = 1`，`bool is_fav = 2` 表示目标收藏状态 |
| `AppreciateThread` / `AppreciatePost` | `AppreciateRequest` → `Thread` / `Post` | `uint64 id = 1`，`int32 amount = 2`，当前请求传 `1`，字段不表示小数 |

`RATETYPELIKE = 1` 表示赞，`RATETYPEHATE = -1` 表示踩，`RATETYPENORMAL = 0` 表示取消。赞踩互切按先取消、再提交目标态的顺序发送。`disable_hate` 为真时不发起新的踩，已有踩仍可请求取消。

服务端是否接受直接切换赞踩、重复赞赏或大于 1 的 `amount`，尚未确认。
