# 前端状态与缓存

Web 端使用 TanStack Query 管理服务端状态，Zustand 管理会话，组件本地状态只保留输入、展开与临时提示。

## QueryClient 默认值

`apps/web/src/main.tsx` 中创建全局 `QueryClient`：

- `retry: 1`
- `staleTime: 30_000`

除这两项外沿用 TanStack Query 的默认行为，包括窗口聚焦时刷新；订阅、设置等查询在各自配置中显式关闭了不需要的自动刷新。退出登录时 `queryClient.clear()` 清空全部缓存。

## 键工厂

所有键集中在 `apps/web/src/forum-keys.ts`：

| 键 | 形态 |
| --- | --- |
| `profile` | `['profile']` |
| `categories` / `browsableTags` / `allTags` | 固定单键 |
| `composeCategories` / `composeTags` | 发帖页独立缓存，避免与浏览页共享过滤结果 |
| `threadFeeds` | `['threads']`，前缀匹配全部信息流 |
| `threadFeed(mode, categoryId, tagId)` | `['threads', mode, categoryId, tagId]` |
| `personalThreadFeed(mode)` | `['personal-threads', 'threads' \| 'favorites']` |
| `userPosts` | `['user-posts']` |
| `thread(threadId)` | `['thread', id]` |
| `threadPosts` | `['thread-posts']`，前缀匹配某主题的全部回复查询 |
| `threadPostFeed(threadId, onlyAuthor, sort, initialFloor)` | 末尾仅在楼层非 `0` 时附加楼层 |
| `searchThreads(keyword)` | `['search-threads', keyword]` |
| `unreadNotificationCount` | `['unread-notification-count']` |
| `notificationFeed(onlyUnread)` | `['notifications', boolean]` |
| `subscription(threadId)` | `['subscription', id]` |
| `identityQuota` | `['identity-quota']` |
| `threadIdentities(threadId)` | `['thread-identities', id]` |

`threadPostFeed` 把 `initialFloor` 纳入键，使“从某一楼层进入”与“从头进入”成为两条独立缓存，返回时不会互相覆盖分页状态。

## 列表分页

分页统一使用 `useInfiniteQuery`，但不同列表的游标语义不同：

| 列表 | 每页 | 游标 | 终止条件 |
| --- | --- | --- | --- |
| 最新时间线 | 20 | 上一页最后一条的 `lastReplyAt` | 空页、游标为空或为 `0`、与上一页游标相同 |
| 热门 | 20 | 已加载条数 | 空页、短页或整页 ID 都已在之前的页中出现 |
| 我的主题 / 收藏 | 20 | 已加载条数 | 空页或整页 ID 都已在之前的页中出现 |
| 我的回帖 | 20 | 上一条回帖 ID | 空页、游标为 `0` 或与上一页相同 |
| 通知 | 10 | 上一条 `lastUpdateAt` | 空页、游标为 `0` 或与上一页相同 |
| 主题回复 | 15 | 见下节 | 空页或方向走完 |

热门列表以“已加载条数”作为 `last`，是因为该排序没有稳定的时间游标；若服务端返回重复页，客户端比较整页 ID 后停止，避免无限追加。

### 主题回复

`useThreadPosts` 的查询参数包括 `onlyAuthor`、`sort`、`initialFloor`。首次请求：

- 未指定楼层：`last` 为空，按 `sort` 取第一页。
- 指定楼层 `F`：若 `F > 7`，以 `F - 7` 作为 `top` 向上取一页，保证目标楼层前有上下文；否则从头取。

后续翻页分两个方向：

- 向下：以当前最后楼层为 `last`，`direction = DOWN`。
- 向上：以当前最前楼层为 `top`，`direction = UP`，结果过滤掉 `>= top` 的重复项并按楼层升序排列。

“热门”排序不做继续分页：首次结果之后停止，因为热门顺序与楼层顺序不一致，继续按楼层游标取会失真。

刷新时客户端保留当前可见范围，重新请求覆盖对应页，而不是清空后从第一页开始。

## 缓存补丁

`apps/web/src/forum-cache.ts` 定义了两类操作：

- `threadStateKeys(id)`：主题详情、全部信息流、搜索、个人资料。
- `postStateKeys(id)`：在主题状态之上再加该主题的回复列表与“我的回帖”。

`refreshForumQueries()` 先取消进行中的查询，再按前缀失效。`profile` 与 `unread-notification-count` 使用 `refetchType: 'all'`，即使当前没有观察者也会重新拉取；其余使用 `'active'`，只刷新正在显示的查询，避免后台请求堆积。

互动操作（点赞、点踩、收藏、赞赏）在服务端返回后直接把响应补丁写回：

- 主题详情 `thread(id)`；
- `['threads']` 与 `['personal-threads']` 下所有无限列表的每一页；
- `['search-threads']` 下的普通数组。

补丁同时更新视图字段与 `raw` 中的原始字段，保证后续组件读取任一来源都一致。

已读状态由 `markThreadRead()` 就地修改列表项，并保留原 `dataUpdatedAt`，这样标记已读不会让列表被误判为“刚刷新过”。

删除回帖时 `markPostDeleted()` 把状态改为 `POSTSTATUSKILLED`、内容替换为 `[此帖已被删除]`，并同步修改引用它的 `replyToPost` / `replyTo`，避免引用块继续显示已删除正文。

## 互动更新

互动操作不采用乐观更新，一律等待服务端返回后再补丁缓存；请求失败时刷新相关查询，让界面回到服务端状态。

点赞 / 点踩切换时，客户端先发送一次 `RATETYPENORMAL` 取消原态度，并用这次响应更新缓存，再发送目标态度。这样服务端每次只处理单步变化，不需要理解“从赞直接切到踩”的复合语义。若第二步失败，界面提示“原赞踩已取消，新状态提交未确认”，并刷新查询。

收藏与赞赏同样等待响应后补丁。赞赏要求鱼干余额至少为 1，并在操作前弹出确认。

## 会话

会话由 `apps/web/src/session-store.ts` 的 Zustand store 持有：

- 令牌持久化在 Cookie `treehole_session`，`Max-Age` 为 `2147483647`，`Path=/`，`SameSite=Lax`，HTTPS 下加 `Secure`。
- 启动时读取 Cookie 恢复会话。若开发环境存在 `__TREEHOLE_DEV_TOKEN__`，优先使用开发令牌，且不写入 Cookie。
- 各类会话都按 UTC+8 自然日自动签到。`localStorage` 的 `treehole.check-in.<account>` 保存最近一次确认签到的日期（`YYYY-MM-DD`）。同源标签页通过 `storage` 事件同步，侧栏与个人页共享状态。
- 退出登录清除 Cookie、store 与全部 Query 缓存。

## 草稿

发主题与回帖草稿写入 `localStorage`：

- `treehole.draft.thread`
- `treehole.draft.reply.<threadId>`

新建主题共用一份草稿，保存标题、板块、标签和正文。每个主题单独保存一份回帖正文，主楼和各楼层共用。回复目标由本次点击的回复按钮决定。

编辑时自动保存，点击关闭时保存非空草稿。提交成功或丢弃后清除对应草稿。读取到损坏 JSON 时按无草稿处理，不影响页面渲染。

## 错误处理

`describeRequestError()` 在 `GrpcWebError` 上追加 gRPC 状态与 HTTP 状态，供提示条展示。主题不存在用 `isThreadNotFound()` 精确判断，其他错误统一显示服务端消息或通用失败文案。
