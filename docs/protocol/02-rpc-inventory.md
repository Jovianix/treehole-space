# RPC 接口清单

[treehole.proto](../../packages/proto/proto/treehole.proto) 的 `model.TreeHole` 定义 **43 个一元 RPC**，路径为 `POST /model.TreeHole/<Method>`。

表中 `authorization` 一列记录仓库实际调用方式。`携带` 表示使用会话令牌，`省略` 表示按无令牌流程调用，`未见调用` 表示没有对应的业务调用样例。`GetSiteConfig`、`GetAllCategories`、`GetAllTags` 与 `GetBrowsableTags` 均有带令牌的请求。协议定义没有逐方法鉴权声明，各方法是否强制鉴权未实测。

## 一、已收录 RPC 总表（43 个）

### 1. 连通性与站点配置（2 个）

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `Ping` | `EmptyRequest` → `EmptyRequest` | 省略 | 服务端连通性检查 |
| `GetSiteConfig` | `EmptyRequest` → `SiteConfig` | 携带 | 获取站点级全局配置 |

### 2. 登录认证（2 个）

详细参数与渠道枚举见 [03-auth-and-user.md](03-auth-and-user.md)。

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `GetOAuthConfig` | `OAuthConfigRequest` → `OAuthConfigResponse` | 省略 | 请求交大邮箱验证码 |
| `OAuthLogin` | `OAuthLoginRequest` → `OAuthLoginResponse` | 省略 | 使用邮箱验证码登录并换取原始会话令牌 |

### 3. 用户资料、身份与设置（9 个）

详细字段与边界行为见 [03-auth-and-user.md](03-auth-and-user.md)。

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `GetProfile` | `EmptyRequest` → `User` | 携带 | 获取当前用户资料、身份列表、设置、鱼干余额与基础统计 |
| `UpdateSetting` | `Setting` → `Setting` | 携带 | 保存用户设置（按整对象提交） |
| `CheckIn` | `EmptyRequest` → `FishResponse` | 携带 | 每日签到领取鱼干 |
| `SetActiveIdentity` | `IDRequest` → `User` | 携带 | 切换当前活跃发帖身份 |
| `GetCreateIdentityQuota` | `EmptyRequest` → `QuotaResponse` | 携带 | 查询本月及总剩余身份创建额度 |
| `CreateIdentity` | `EmptyRequest` → `User` | 携带 | 创建新匿名身份 |
| `DisableIdentity` | `Identity` → `User` | 携带 | 停用指定身份（传 `Identity.model.id`） |
| `GetPunishments` | `EmptyRequest` → `PunishmentsResponse` | 携带 | 获取用户处罚记录 |
| `GetUserStats` | `EmptyRequest` → `UserStatsResponse` | 携带 | 获取更细粒度的用户统计信息 |

### 4. 元数据、信息流与检索（9 个）

详细游标语义与过滤规则见 [04-forum-and-write.md](04-forum-and-write.md)。

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `GetAllCategories` | `EmptyRequest` → `CategoriesResponse` | 携带 | 获取全部板块及其开放时段配置 |
| `GetAllTags` | `TagsRequest` → `TagsResponse` | 携带 | 获取标签列表（可区分全部标签或发帖可选标签） |
| `GetBrowsableTags` | `EmptyRequest` → `TagsResponse` | 携带 | 获取可用于信息流筛选的可浏览标签 |
| `GetLatestThreads` | `ThreadsQueryRequest` → `ThreadsResponse` | 携带 | 最新时间线信息流 |
| `GetHottestThreads` | `ThreadsQueryRequest` → `ThreadsResponse` | 携带 | 热门主题信息流 |
| `GetUserThreads` | `ThreadsQueryRequest` → `ThreadsResponse` | 携带 | 当前用户发布的主题列表 |
| `GetUserFavThreads` | `ThreadsQueryRequest` → `ThreadsResponse` | 携带 | 当前用户收藏的主题列表 |
| `GetUserPosts` | `PostsQueryRequest` → `PostsResponse` | 携带 | 当前用户发表的回帖列表 |
| `SearchThreads` | `SearchRequest` → `ThreadsResponse` | 携带 | 按关键词搜索主题 |

### 5. 主题读取、写入与互动（15 个）

详细字段、翻页方向与写操作规则见 [04-forum-and-write.md](04-forum-and-write.md)。

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `GetThread` | `PostsQueryRequest` → `Thread` | 携带 | 读取主题详情，可传 `should_statistic` |
| `GetThreadPosts` | `PostsQueryRequest` → `PostsResponse` | 未见调用 | 回复列表查询，不含 `direction` |
| `GetThreadPostsEx` | `PostsQueryRequestEx` → `PostsResponse` | 携带 | 主题回复双向分页、楼层定位、排序与只看楼主 |
| `GetPost` | `Post` → `Post` | 未见调用 | 按主题 ID 与楼层号读取单条回帖 |
| `GetThreadUserIdentities` | `Thread` → `IdentitiesResponse` | 未见调用 | 获取指定主题内的回帖身份候选 |
| `PutThread` | `Thread` → `Thread` | 携带 | 发布新主题 |
| `PutPost` | `Post` → `Post` | 携带 | 发布回帖或引用回复 |
| `DeleteThread` | `Thread` → `EmptyRequest` | 携带 | 删除主题（按原对象编码） |
| `DeletePost` | `Post` → `EmptyRequest` | 携带 | 删除回帖（按原对象编码） |
| `PutReport` | `Report` → `Report` | 携带 | 举报主题或回帖 |
| `RateThread` | `RateRequest` → `Thread` | 携带 | 对主题点赞、点踩或取消态度 |
| `RatePost` | `RateRequest` → `Post` | 携带 | 对回帖点赞、点踩或取消态度 |
| `FavThread` | `FavRequest` → `Thread` | 携带 | 收藏或取消收藏主题 |
| `AppreciateThread` | `AppreciateRequest` → `Thread` | 携带 | 对主题消耗鱼干赞赏 |
| `AppreciatePost` | `AppreciateRequest` → `Post` | 携带 | 对回帖消耗鱼干赞赏 |

### 6. 通知与订阅（6 个）

详细字段与回写语义见 [03-auth-and-user.md](03-auth-and-user.md)。

| RPC | 请求 → 响应 | `authorization` | 用途说明 |
| --- | --- | --- | --- |
| `GetUnreadNotificationCount` | `EmptyRequest` → `CountReply` | 携带 | 获取未读通知总数 |
| `GetAllNotifications` | `NotificationQueryRequest` → `NotificationResponse` | 携带 | 分页获取全部或仅未读通知 |
| `PutNotificationRead` | `Notification` → `EmptyRequest` | 携带 | 将单条通知标记为已读（原对象设置 `has_read = true`） |
| `PutAllNotificationRead` | `EmptyRequest` → `EmptyRequest` | 携带 | 将全部通知标记为已读 |
| `GetSubscribe` | `Subscribe` → `Subscribe` | 携带 | 读取指定主题的订阅配置 |
| `PutSubscribe` | `Subscribe` → `Subscribe` | 携带 | 更新指定主题的订阅配置 |

## 二、接口范围

当前定义未收录编辑已发布内容、恢复停用身份或流式推送通知的 RPC。`GetThreadPosts` 和 `GetThreadPostsEx` 均有 `top`、`last`，两者请求的第 7 号字段分别是 `should_statistic` 和 `direction`。

`GetUserParticipateThreads` 不在本仓库定义中，无法从源码确定其签名或线上可用性。
