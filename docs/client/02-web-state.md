# 前端状态、缓存与会话

`apps/web` 按职责划分三层状态：**TanStack Query** 管理服务端数据与缓存、**Zustand** 管理登录会话、组件本地状态管理输入、展开、排序和临时提示等。

以下文件相对 `apps/web/src/`。查询和分页在 [forum-data.ts](../../apps/web/src/forum-data.ts)，键定义在 [forum-keys.ts](../../apps/web/src/forum-keys.ts)，缓存操作与互动、身份写入分别在 [forum-cache.ts](../../apps/web/src/forum-cache.ts) 和 [forum-mutations.ts](../../apps/web/src/forum-mutations.ts)。

| 模块 | 数据层文件 |
| --- | --- |
| 会话与客户端 | `session-store.ts`、`session-cookie.ts`、`App.tsx`、`app/forum-client-context.tsx` |
| 发帖与草稿 | `features/compose/compose-data.ts`、`features/compose/drafts.ts` |
| 删除与举报 | `features/moderation/moderation-data.ts` |
| 通知与订阅 | `features/notifications/notification-data.ts` |
| 设置与签到 | `features/settings/settings-data.ts`、`features/settings/daily-check-in.tsx` |

## 一、QueryClient 配置与查询键工厂

### 全局配置

`apps/web/src/main.tsx` 中初始化全局 `QueryClient`：

- `retry: 1`
- `staleTime: 30_000`
- 其余查询选项沿用 TanStack Query 默认值。

订阅 `useSubscribe`、设置页 `useSettingsProfile` 与搜索 `useSearchThreads` 均设 `staleTime: 0`，关闭聚焦和网络恢复重取。前两者设 `refetchOnMount: 'always'`，设置页与普通资料查询共享 `profile` 键。搜索使用 `useQuery`，禁用重试，关键词去除首尾空白后非空才启用，仅传 `keyword`，不分页。其余查询沿用全局 `staleTime`。

### 键工厂（`apps/web/src/forum-keys.ts`）

| 键工厂成员 | 键形态 | 说明 |
| --- | --- | --- |
| `profile` | `['profile']` | 当前用户资料 |
| `categories` / `browsableTags` / `allTags` | `['categories']` / `['browsable-tags']` / `['all-tags']` | 板块、可浏览标签和全部标签 |
| `composeCategories` / `composeTags` | `['compose-categories']` / `['compose-tags']` | 发帖页独立缓存 |
| `threadFeeds` | `['threads']` | 公共信息流前缀 |
| `threadFeed(mode, categoryId, tagId)` | `['threads', mode, categoryId ?? null, tagId ?? null]` | `mode` 为 `latest` 或 `hottest` |
| `personalThreadFeeds` | `['personal-threads']` | 个人主题与收藏的共同前缀 |
| `personalThreadFeed(mode)` | `['personal-threads', mode]` | `mode` 为 `threads` 或 `favorites` |
| `userPosts` | `['user-posts']` | 我的回帖列表 |
| `thread(threadId)` | `['thread', threadId]` | 主题详情 |
| `threadPosts` | `['thread-posts']` | 前缀匹配主题回复查询 |
| `threadPostFeed(threadId, onlyAuthor, sort, initialFloor)` | `['thread-posts', threadId, onlyAuthor, sort]` | `sort` 默认 0，仅当 `initialFloor !== '0'` 时追加该字符串 |
| `searchThreads(keyword)` | `['search-threads', keyword]` | 单次搜索结果数组 |
| `unreadNotificationCount` | `['unread-notification-count']` | 未读通知数（以字符串保存防精度丢失） |
| `notifications` | `['notifications']` | 所有通知列表的前缀 |
| `notificationFeed(onlyUnread)` | `['notifications', onlyUnread]` | 「全部」与「未读」独立缓存，切换标签不互清 |
| `subscription(threadId)` | `['subscription', threadId]` | 主题订阅状态 |
| `identityQuota` | `['identity-quota']` | 身份创建额度 |

## 二、分页加载与主题读取策略

### 无限列表分页（`useInfiniteQuery`）

各列表均采用 `useInfiniteQuery`，按接口游标语义采用不同的终止条件：

| 列表 | 每页条数 | 游标来源 | 终止条件 |
| --- | ---: | --- | --- |
| 最新时间线 | 20 | 上页末条 `lastReplyAt` | 空页、游标为空或 `0`、与上页游标相同 |
| 热门 | 20 | 已加载总条数 | 空页、不足 20 条、或整页 ID 均已在前页出现（不做定时刷新） |
| 我的主题 / 收藏 | 20 | 已加载总条数 | 空页或整页 ID 均已在前页出现 |
| 我的回帖 | 20 | 上一条回帖 ID | 空页、游标为 `0` 或与上页相同 |
| 通知 | 10 | 上一条 `lastUpdateAt` | 空页、游标为 `0` 或与上页相同（静默加载） |
| 主题回复 | 15 | 双向楼层游标 | 空页或对应方向走完 |

热门与个人主题列表用整页重复判定是否停止翻页，展平各页时直接拼接。

### 主题详情统计控制（`useThread`）

`useThread` 使用 `ref` 记录当前详情页挂载周期内是否已成功读取：
- 当前挂载周期内，首次成功读取前发出的详情请求均传 `shouldStatistic: true`。命中新鲜缓存时不一定发请求。
- 后续的互动后刷新、手动刷新与缓存重取均传 `false`；
- 顶栏搜索浮窗的主题编号/链接预览同样固定传 `false`。

### 主题回复双向分页（`useThreadPosts`）

`threadPostsOptions()` 以主题 ID、只看楼主、排序和起始楼层区分查询。每页请求 15 条。

1. **首次加载**：`direction = LOADDIRECTIONDOWN`，`last = '0'`，目标楼层 `F > 7` 时 `top = F - 7`，否则为 `'0'`。
2. **向下翻页**：`top` 取首个非空页的首楼，`last` 取末页末楼。热门排序、末楼为零、与前页游标相同或普通空页时停止。
3. **向上翻页**：仅升序、未启用只看楼主且第一页首楼大于 1 时可用。`top` 取该首楼，`last` 取已加载末楼，`direction = LOADDIRECTIONUP`。只保留 `floor < top` 的回复，升序插入。
4. **刷新**：向上游标保留原相邻页的 `followingPage` 引用，向上页为空时可继续重放原窗口。相关用例见 [forum-data.test.ts](../../apps/web/src/forum-data.test.ts)。

## 三、写操作与缓存一致性

### 写入顺序与缓存失效（`apps/web/src/forum-cache.ts`）

写请求通常先执行，成功后再取消相关读取、更新缓存并使关联查询失效。互动失败也会刷新相关查询。后续读取失败保留为查询错误，不重试已确认的写入。

`threadListKeys` 包含 `threads`、`personal-threads` 与 `search-threads` 三个前缀。
- **`threadStateKeys(id)`**：主题详情、全部信息流、搜索结果、个人资料。
- **`postStateKeys(id)`**：在 `threadStateKeys(id)` 基础上增加该主题回复列表与「我的回帖」。
- **`refreshForumQueries()`**：先 cancel 再按前缀 invalidate；其中 `profile` 与 `unread-notification-count` 使用 `refetchType: 'all'`（即使当前无观察者也强制重拉），其余使用 `'active'`（仅刷新当前展示的查询，避免后台请求堆积）。

### 就地缓存补丁

- **互动响应补丁**：主题互动只更新详情、公共信息流、个人主题列表和搜索数组中的对应字段。回帖互动只更新该主题的回复列表与「我的回帖」。两者都同步修改已有 `raw` 上的对应字段。
- **已读就地标记（`markThreadRead()`）**：进入主题后直接修改列表缓存中的 `hasRead` 字段，且保留原 `dataUpdatedAt` 时间戳，避免列表被误判为“刚刷新过”。
- **回帖删除占位（`markPostDeleted()`）**：将目标回帖状态改为 `POSTSTATUSKILLED`、正文替换为 `[此帖已被删除]`，并同步修改同一列表内引用它的 `replyToPost` / `replyTo`，防止引用块残留已删除原文。

### 各写操作的缓存与交互策略

| 写操作 | 策略与缓存联动 |
| --- | --- |
| **发主题** | 有 ID 时写入详情并刷新 `threadStateKeys(id)`，无 ID 时只刷新 `threadListKeys` 与资料 |
| **回帖** | 按 `postStateKeys(threadId)` 刷新，重新读取引用和排序结果 |
| **删主题** | 移除订阅、详情与该主题回复查询，从公共和个人列表及搜索中过滤该项，刷新 `threadListKeys`、我的回帖和资料 |
| **删回帖** | 执行 `markPostDeleted()`，刷新 `postStateKeys(threadId)` |
| **举报** | 仅提示结果，不改动本地缓存 |
| **赞 / 踩** | **非乐观更新**。赞踩互切拆为两步：先发 `RATETYPENORMAL` 取消原态并补丁缓存，再发目标态再次补丁；第二步失败提示“原赞踩已取消，新状态提交未确认”并刷新查询；任一失败均刷新查询回退至服务端状态 |
| **收藏** | 将当前 `isFav` 取反作为请求目标，成功后补丁收藏状态并刷新主题相关查询 |
| **赞赏** | 固定 `amount = 1`，资料缺失、余额不足 1 或 `isAppreciated` 为真时禁用。确认后提交，成功后补丁赞赏字段并刷新含资料在内的关联查询 |
| **身份切换 / 创建 / 停用** | 三者均调用 `synchronizeIdentity`。先取消相关查询，用 `normalizeUser` 的结果替换 `profile`，再按 `profile`、`identity-quota`、`threads`、`personal-threads`、`search-threads`、`thread`、`thread-posts`、`user-posts` 八个前缀刷新 |
| **保存设置** | 先重新拉取最新资料，仅将变更字段合并到最新 `Setting` 后提交整对象（保留 Web 未展示的 `enable_push_notifications` 与 `enable_utilities` 原值）；成功后补丁资料并刷新 `profile` 和 `threadListKeys` |
| **通知已读** | 共用 `['notification-read']`。成功后在「全部」标已读、从「未读」移除，全部已读作用于所有项。刷新通知列表与未读数。打开主题或回帖来源时独立发起不计浏览的 `GetThread`，成功才跳转。未读项同时提交已读，不等待跳转校验 |
| **保存订阅** | 成功后用响应替换订阅缓存，随后使该键失效，活跃查询重拉。重拉失败不影响保存本身的成功状态 |

## 四、会话管理与自动签到

### 会话持久化（`apps/web/src/session-store.ts`）

Zustand 的 `session` 为 `{ token }` 或 `null`。登录时 `setSession` 将去除首尾空白的令牌写入浏览器 Cookie。

| Cookie 属性 | 值 |
| --- | --- |
| 名称 | `treehole_session` |
| 值 | `encodeURIComponent(token)` |
| `Max-Age` | `2147483647` |
| `Path` | `/` |
| `SameSite` | `Lax` |
| `Secure` | 仅 HTTPS 环境附加 |

- **启动恢复**：应用启动时读取 Cookie 恢复会话，登录后的 `DailyCheckInProvider` 会拉取资料。
- **开发环境令牌**：`apps/web/vite.config.ts` 用 `loadEnv` 读取根目录环境变量。仅 `command === 'serve'` 时用 `TREEHOLE_TOKEN` 填充 `__TREEHOLE_DEV_TOKEN__`，构建时固定为空串。`session-store.ts` 仅在 `import.meta.env.DEV` 下优先使用该令牌，初始化不写 Cookie。
- **登出与失效**：退出登录写入 `Max-Age=0` 清除 Cookie、清空 store 并执行 `queryClient.clear()`。令牌失效后若后续 RPC 返回非 0 `grpc-status`，页面仅展示错误，不自动登出，由用户手动退出重登。

### 自动签到

从 Cookie 恢复、新登录与开发令牌三类会话均启用按 **UTC+8 自然日** 的自动签到：

- **触发时机**：取得账号且页面可见时检查，跨 UTC+8 零点或恢复可见时重新检查。`attemptedDay` 限制每次挂载每天自动尝试一次，失败后可手动重试。
- **状态同步**：以 `localStorage` 键 `treehole.check-in.<account>` 保存最近一次确认签到日期（`YYYY-MM-DD`），同源多标签页通过 `storage` 事件同步，侧栏按钮联动禁用。
- **结果与容错**：成功或捕获 HTTP 200 且 `code` 是 2、6、9 的 `GrpcWebError` 时记录日期，不检查消息。代码注释将 `FishResponse.fish_count` 解释为奖励，实际丢弃签到响应并重取 `GetProfile` 显示余额。其他请求错误不写日期。余额读取成功的提示可手动关闭，5 秒后自动消失。

## 五、本地草稿（`drafts.ts`）

草稿持久化在 `localStorage`，读取到损坏 JSON 时静默按无草稿处理，不阻塞渲染：

| 键名 | 作用域与存储内容 |
| --- | --- |
| `treehole.draft.thread` | 全局新建主题草稿，保存标题、板块、标签与正文 |
| `treehole.draft.reply.<threadId>` | 单主题独立回帖正文草稿，主楼回复与楼层引用共用；回复目标由当次点击的回复按钮决定 |

生命周期：输入编辑时自动保存，关闭编辑器时保留非空草稿，主动丢弃时清除对应键。发送成功后仅清除仍与提交快照一致的草稿，保留后续编辑。

其他 `localStorage` 键为 [侧栏与主题](03-ui-and-pwa.md) 的 `treehole-sidebar-open`、`treehole-theme-mode`，以及 [RSA 密钥库](04-links-and-rsa.md) 的 `treehole_rsa_keys_v1`。

## 六、请求错误处理

- **`describeRequestError()`**：`GrpcWebError` 优先取 `grpcMessage`，否则取 `message`。优先附加 gRPC 码，无 gRPC 码且 HTTP 状态大于零时才附加 HTTP 状态。
- **`isThreadNotFound()`**：精确匹配 `code === 2` 且解码后 `grpcMessage === '帖子不存在'`，用于主题详情页展示不存在状态、刷新提示过滤，以及搜索浮窗的编号预览灰字提示。
- **登录表单容错**：验证码请求失败保留输入并展示服务端消息；登录失败停留在验证码步骤允许直接重试。
