# RPC 覆盖

`packages/proto/proto/treehole.proto` 的 `service TreeHole` 定义 43 个 RPC；`@treehole/api` 的 `TreeHoleClient` 封装其中 42 个；Web 页面实际调用 38 个。差额来自三类情况：proto 中存在但客户端未封装的旧接口、客户端已封装但 Web 未使用的接口，以及仅用于联调探针的接口。

## 覆盖总表

| # | RPC | 客户端方法 | Web 使用 | 说明 |
| ---: | --- | --- | --- | --- |
| 1 | `Ping` | `ping` | 否 | 仅探针使用 |
| 2 | `GetOAuthConfig` | `requestEmailCode` | 是 | 请求邮件验证码 |
| 3 | `OAuthLogin` | `loginWithEmailCode` | 是 | 验证码登录 |
| 4 | `GetSiteConfig` | `getSiteConfig` | 否 | 站点配置，Web 未读取 |
| 5 | `GetProfile` | `getProfile` | 是 | 当前用户资料 |
| 6 | `UpdateSetting` | `updateSetting` | 是 | 保存设置 |
| 7 | `CheckIn` | `checkIn` | 是 | 签到 |
| 8 | `SetActiveIdentity` | `setActiveIdentity` | 是 | 切换当前身份 |
| 9 | `GetAllCategories` | `getAllCategories` | 是 | 浏览页与发帖页 |
| 10 | `GetAllTags` | `getAllTags` | 是 | 发帖页传 `all: false` |
| 11 | `GetBrowsableTags` | `getBrowsableTags` | 是 | 浏览页标签 |
| 12 | `GetHottestThreads` | `getHottestThreads` | 是 | 热门 |
| 13 | `GetLatestThreads` | `getLatestThreads` | 是 | 时间线 |
| 14 | `GetUserThreads` | `getUserThreads` | 是 | 我的主题 |
| 15 | `GetUserPosts` | `getUserPosts` | 是 | 我的回帖 |
| 16 | `GetUserFavThreads` | `getUserFavThreads` | 是 | 我的收藏 |
| 17 | `SearchThreads` | `searchThreads` | 是 | 搜索 |
| 18 | `GetThreadUserIdentities` | `getThreadUserIdentities` | 是 | 回帖身份候选 |
| 19 | `PutThread` | `putThread` | 是 | 发主题 |
| 20 | `PutPost` | `putPost` | 是 | 回帖 |
| 21 | `DeleteThread` | `deleteThread` | 是 | 删除主题 |
| 22 | `DeletePost` | `deletePost` | 是 | 删除回帖 |
| 23 | `PutReport` | `putReport` | 是 | 举报 |
| 24 | `GetPost` | `getPost` | 是 | 按楼层取单帖 |
| 25 | `GetThread` | `getThread` | 是 | 主题详情 |
| 26 | `GetThreadPosts` | — | 否 | proto 中存在，客户端未封装 |
| 27 | `GetThreadPostsEx` | `getThreadPostsEx` | 是 | 回复分页 |
| 28 | `RateThread` | `rateThread` | 是 | 主题赞 / 踩 |
| 29 | `FavThread` | `favThread` | 是 | 收藏 |
| 30 | `RatePost` | `ratePost` | 是 | 回帖赞 / 踩 |
| 31 | `AppreciateThread` | `appreciateThread` | 是 | 主题赞赏 |
| 32 | `AppreciatePost` | `appreciatePost` | 是 | 回帖赞赏 |
| 33 | `GetUnreadNotificationCount` | `getUnreadNotificationCount` | 是 | 未读数 |
| 34 | `GetAllNotifications` | `getAllNotifications` | 是 | 通知列表 |
| 35 | `PutNotificationRead` | `putNotificationRead` | 是 | 单条已读 |
| 36 | `PutAllNotificationRead` | `putAllNotificationRead` | 是 | 全部已读 |
| 37 | `GetSubscribe` | `getSubscribe` | 是 | 读取订阅 |
| 38 | `PutSubscribe` | `putSubscribe` | 是 | 保存订阅 |
| 39 | `GetCreateIdentityQuota` | `getCreateIdentityQuota` | 是 | 身份创建额度 |
| 40 | `CreateIdentity` | `createIdentity` | 是 | 创建身份 |
| 41 | `DisableIdentity` | `disableIdentity` | 是 | 启用 / 停用身份 |
| 42 | `GetPunishments` | `getPunishments` | 否 | 处罚记录，Web 未展示 |
| 43 | `GetUserStats` | `getUserStats` | 否 | 用户统计，Web 未展示 |

## 未接入的 5 个方法

| 方法 | 状态 | 原因 |
| --- | --- | --- |
| `GetThreadPosts` | proto 有，客户端无 | 分页统一走 `GetThreadPostsEx`，后者支持方向与楼层游标，旧接口没有补充封装的必要 |
| `GetSiteConfig` | 已封装，Web 未用 | 当前界面不依赖站点级配置 |
| `GetPunishments` | 已封装，Web 未用 | 个人页未提供处罚记录入口 |
| `GetUserStats` | 已封装，Web 未用 | 个人页统计直接取 `User` 字段，不调用独立统计接口 |
| `Ping` | 已封装，Web 未用 | 仅用于探针连通性检查 |

## 上游尚未恢复的方法

当前 `.proto` 来自对官方接口的整理，上游 Android App 仍有少量方法未收录，已知包括 `GetUserParticipateThreads`（用户参与过的主题）。这类方法不影响现有页面；若后续需要补齐，应先确认请求 / 响应消息的字段编号，再扩展 proto 与客户端，避免仅凭方法名猜测结构。

## 维护方式

新增 RPC 时按以下顺序改动：

1. 在 `treehole.proto` 中补充消息与 `rpc`；
2. 执行 `npm run generate --workspace=@treehole/proto`；
3. 在 `TreeHoleClient` 中添加封装，明确默认参数与整数类型；
4. 如需在 Web 使用，补充 `normalizers.ts` 的视图转换与查询键；
5. 更新本表的计数与说明。
