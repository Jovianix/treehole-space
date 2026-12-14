# 写入与互动

## 发主题

`PutThread(Thread) → Thread`。客户端只填写入所需字段：

| 字段 | 说明 |
| --- | --- |
| `title` | 可选；未传时不编码 |
| `category_id` | 必填，`uint64` |
| `tags` | 由 `tagIds` 转成 `{ model: { id } }`，最多 3 个（界面限制） |
| `identity_code` | 发帖身份，必填 |
| `content` | Markdown 正文，去空白后不能为空 |

界面校验：板块、正文、身份三者缺一不可；标题允许留空。板块列表经开放时段过滤，标签可选项来自 `GetAllTags({ all: false })`。

提交成功后：

1. 用响应中的完整 `Thread` 补丁到主题详情缓存；
2. 失效信息流、个人主题、搜索与个人资料，使新主题出现在列表；
3. 清除 `treehole.draft.thread` 草稿。

匿名板块（`is_alice`）中展示统一的匿名身份，不显示具体身份名。

## 回帖

`PutPost(Post) → Post`：

| 字段 | 说明 |
| --- | --- |
| `thread_id` | 主题 ID |
| `identity_code` | 回帖身份 |
| `content` | 正文，不能为空 |
| `reply_to_post_id` | 引用目标，`UInt64Value`，可选 |

引用流程：

1. 用户在回复列表中点击“引用”或按楼层选择引用；
2. 若只有楼层号，先调用 `GetPost({ thread_id, floor })` 取回目标；
3. 展示引用预览；
4. 提交时只传 `reply_to_post_id`，不传楼层或身份文本，由服务端回填 `reply_to_floor`、`reply_to_identity_code`。

成功后的缓存处理：

- 失效该主题的回复列表与主题详情；
- 刷新“我的回帖”与个人资料；
- 失效该主题的身份候选缓存，因为新回复可能引入新的身份；
- 清除 `treehole.draft.reply.<threadId>`。

## 编辑

协议没有提供编辑主题或回帖的 RPC。Web 也不提供编辑入口；已发布内容只能删除后重发。

## 删除

| RPC | 请求 | 行为 |
| --- | --- | --- |
| `DeleteThread` | 完整 `Thread` 消息 | 删除主题 |
| `DeletePost` | 完整 `Post` 消息 | 删除回帖 |

两处都编码调用方已有的完整对象，而不是只传 ID；服务端据此校验归属与状态。

删除主题后，客户端移除该主题详情与回复查询，过滤信息流、搜索与个人列表中的对应项，再刷新列表与个人资料。

删除回帖后，客户端把该回帖状态置为 `POSTSTATUSKILLED`、内容替换为 `[此帖已被删除]`，并同步引用它的回帖。随后刷新回复列表与个人资料。是否可删除由响应中的 `can_delete` 决定，界面不自行推断。

## 举报

`PutReport(Report) → Report`：

| 字段 | 说明 |
| --- | --- |
| `target` | `THREAD = 0` / `POST = 1` |
| `target_id` | 主题或回帖 ID |
| `type` | `ReportType`，可选 |

主题举报省略 `target`，依赖 proto 默认值 `0`；回帖举报显式传 `POST`。举报类型未选择时不编码，由服务端使用默认值。提交成功后只提示结果，不改动本地内容。

## 互动

### 点赞与点踩

| RPC | 请求 | 响应 |
| --- | --- | --- |
| `RateThread` | `RateRequest { id, type }` | `Thread` |
| `RatePost` | 同上 | `Post` |

`RateType`：`HATE = -1`、`NORMAL = 0`、`LIKE = 1`。

切换态度时客户端分两步：

```text
当前 LIKE，目标 HATE  ->  先发 NORMAL，再发 HATE
当前 HATE，目标 LIKE  ->  先发 NORMAL，再发 LIKE
再次点击当前态度      ->  发 NORMAL
```

这样服务端每次只需处理单步状态变化。两次请求依次执行：第一步的响应先补丁缓存，第二步成功后再次补丁；若第二步失败，界面提示原态度已取消、新状态未确认，并刷新查询。整个过程不是乐观更新，界面只在收到响应后变化。

主题被标记 `disable_hate` 且当前不是踩时，点踩按钮禁用；已是踩状态仍允许取消。

### 收藏

`FavThread(FavRequest { id, is_fav }) → Thread`。客户端显式发送目标状态，不做取反推断，避免并发点击导致状态漂移。成功后补丁主题详情与各列表中的 `is_fav`。

### 赞赏

| RPC | 请求 | 响应 |
| --- | --- | --- |
| `AppreciateThread` | `AppreciateRequest { id, amount }` | `Thread` |
| `AppreciatePost` | 同上 | `Post` |

Web 每次固定 `amount = 1`。操作前要求鱼干余额至少为 1，并弹出确认；成功后补丁 `appreciation_count` 与 `is_appreciated`，并刷新个人资料中的余额。

重复赞赏已赞赏的对象会由服务端拒绝，客户端展示错误，不预先拦截。

## 写操作与缓存一致性

所有写操作遵循同一顺序：

1. 取消相关查询，避免旧请求回写覆盖；
2. 发请求；
3. 成功则用响应补丁或失效缓存；
4. 失败则保留原状态并提示，不把查询失败误报为写失败。

`refreshForumQueries()` 对 `profile` 与未读通知数使用 `refetchType: 'all'`，其余只刷新活跃查询，详见 [../architecture/03-web-state.md](../architecture/03-web-state.md)。

## 与上游 App 的差异

上游 App 的 `UpdateSetting` 曾以整对象覆盖方式提交，可能把未修改字段写回默认值；Web 先取最新资料，再合并本次修改的字段后提交，不复现该问题。上游删除接口同样发送完整对象，Web 保持一致。
