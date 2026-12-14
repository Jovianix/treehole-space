# 通知与订阅

## 未读计数

`GetUnreadNotificationCount(EmptyRequest) → CountReply`：

```proto
message CountReply { uint64 count = 1; }
```

Web 以字符串保存计数，避免大数精度问题。查询键为 `['unread-notification-count']`，用于侧栏通知角标和通知页的「未读」标签。

## 通知列表

`GetAllNotifications(NotificationQueryRequest) → NotificationResponse`：

| 字段号 | 字段 | 类型 | Web 取值 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64` | 上一页最后一条的 `last_update_at` |
| 2 | `page_size` | `uint64` | 10 |
| 3 | `only_unread` | `bool` | 选中「未读」时为 `true` |
| 4 | `type` | `NotificationType` | 不传 |

响应只有 `repeated Notification notifications`（字段 1），没有总数。

`Notification` 字段：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 创建信息 |
| 2 | `user_id` | 接收者 |
| 3 | `type` | `THREADREPLIED` / `POSTREPLIED` / `SYSTEM` |
| 4 | `source_id` | 来源 ID，`UInt64Value` |
| 5 | `source` | 来源载荷，`Any` |
| 6 | `message` | 文本 |
| 7 | `count` | 聚合数量 |
| 8 | `has_read` | 是否已读 |
| 9 | `user` | 触发用户 |
| 10 | `target_id` | 目标楼层，`UInt64Value` |
| 11 | `last_update_at` | 最后更新时间，微秒 |

滚动到列表末尾附近时，客户端使用 `last_update_at` 作为游标加载下一页。遇到空页、游标为 `0` 或与上一页相同时停止。

「全部通知」和「未读」分别使用 `['notifications', false]` 与 `['notifications', true]`。切换标签不会清空另一条缓存。

## 打开通知

打开主题或回复通知时，客户端执行以下操作。

1. 根据类型取出主题与楼层；
2. 调用 `GetThread(threadId)` 确认主题仍存在；
3. 成功则导航到 `/thread/<id>?floor=<target>`；
4. 仅对未读通知同时调用单条已读。

回复类通知的来源是 `Post`，摘要展示用户在原楼层发表的内容。列表优先使用来源中的主题标题，缺少标题时显示主题编号。系统消息在弹窗中展示标题、正文和关联主题或回复，打开未读消息时也会标为已读。

`target_id` 为 `0` 或缺失时不附加楼层参数。主题已被删除时 `GetThread` 返回“帖子不存在”，页面提示错误而不导航。

## 已读回写

### 单条

`PutNotificationRead(Notification) → EmptyRequest`。客户端发送完整的 `Notification` 对象，并在编码时强制 `has_read = true`，调用方不需要先修改对象。

成功后：

- 在「全部通知」列表中把该条标记为已读；
- 在「未读」列表中移除该条；
- 重新拉取通知列表与未读计数，以服务端计数为准（一条通知可能聚合多个事件）。

### 全部

`PutAllNotificationRead(EmptyRequest) → EmptyRequest`。界面先弹出确认，成功后把所有列表项标记为已读，并重新拉取通知列表与未读计数。

两类已读操作使用同一个 mutation key `['notification-read']`，便于界面统一显示进行中状态。

## 订阅

### 读取

`GetSubscribe(Subscribe { thread_id }) → Subscribe`。请求只填主题 ID。

`Subscribe` 字段：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 创建信息 |
| 2 | `user_id` | 用户 |
| 3 | `subscribe_mention` | 我的回帖被回复时通知，`BoolValue` |
| 4 | `subscribe_post` | 主题有新跟帖时通知，`BoolValue` |
| 5 | `thread_id` | 主题 |
| 6 | `user` | 用户详情 |
| 7 | `thread` | 主题详情 |

订阅查询的 `staleTime` 为 `0`，每次挂载都重新读取；不随窗口聚焦或网络恢复自动刷新。主题页的订阅面板在展开时触发读取。

### 保存

`PutSubscribe(Subscribe) → Subscribe`。请求填写：

- `thread_id`
- `subscribe_mention`
- `subscribe_post`

两个布尔值即使为 `false` 也会编码包装消息 `{}`，以表达“显式关闭”，而不是让服务端保留原值。

保存成功后用响应替换订阅缓存，再重新读取一次；保存本身不因随后的读取失败而报错。

## 通知与缓存的联动

- 单条或全部标为已读后重新拉取未读计数和通知列表。再次打开已读通知不重复提交已读请求。
- 通知列表和分页静默加载。刷新整个页面可重新获取列表与未读计数。
- 主题页的回复、删除等写操作不会直接修改通知缓存，下一次进入通知页时重新读取。

## 与上游 App 的差异

上游 App 使用系统推送接收新通知；Web 没有推送通道，只在进入页面或手动刷新时读取。上游的未读数可能由本地推送增量维护，Web 始终以 `GetUnreadNotificationCount` 的返回值为准。
