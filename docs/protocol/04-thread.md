# 主题与回复

## 读取主题

`GetThread(PostsQueryRequest) → Thread`。Web 只传 `thread_id` 与 `should_statistic`：

```text
GetThread(PostsQueryRequest {
  thread_id: <id>
  should_statistic: true   // 仅详情页首次读取
})
```

`should_statistic` 控制浏览数是否 +1。`useThread` 用 ref 记录是否已经成功读取：进入详情后的第一次请求传 `true`，之后的互动刷新、手动刷新、缓存重取都传 `false`。这样一次访问只计一次浏览，重复读取不会累加统计。

主题不存在时服务端返回 `grpc-status: 2`、`grpc-message: 帖子不存在`。Web 用 `isThreadNotFound()` 精确匹配这两个值，展示“帖子不存在”页面；其他错误按通用错误处理。

### Thread 字段

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | 创建者信息 |
| 2 | `title` | `string` | 标题，可为空 |
| 3 | `category_id` | `uint64` | 板块 ID |
| 4 | `category` | `Category` | 板块详情 |
| 5 | `tags` | `repeated Tag` | 标签 |
| 6 | `identity_code` | `string` | 发帖身份编码 |
| 7 | `content` | `string` | Markdown 正文 |
| 8 | `view_count` | `uint64` | 浏览数 |
| 9 | `like_count` | `uint64` | 赞 |
| 10 | `hate_count` | `uint64` | 踩 |
| 11 | `reply_count` | `uint64` | 回复数 |
| 12 | `is_top` | `bool` | 置顶 |
| 13 | `is_fav` | `bool` | 当前用户是否收藏 |
| 14 | `is_like` | `bool` | 当前用户是否赞 |
| 15 | `is_hate` | `bool` | 当前用户是否踩 |
| 16 | `status` | `ThreadStatus` | `NORMAL` / `HIDE` / `COLLAPSED` |
| 17 | `last_reply_at` | `int64` | 最后回复时间，微秒 |
| 18 | `identity` | `Identity` | 发帖身份详情 |
| 19 | `is_sage` | `bool` | 是否 sage |
| 20 | `is_read_only` | `bool` | 是否只读 |
| 21 | `hide_in_timeline` | `bool` | 是否从时间线隐藏 |
| 22 | `is_alice` | `BoolValue` | 匿名板块标记 |
| 23 | `last_read` | `UInt64Value` | 上次读到楼层 |
| 24 | `has_read` | `bool` | 是否已读 |
| 25 | `appreciation_count` | `uint64` | 赞赏数 |
| 26 | `is_appreciated` | `bool` | 当前用户是否赞赏 |
| 27 | `can_delete` | `bool` | 是否可删除 |
| 28 | `has_popular` | `bool` | 是否达到热门 |
| 29 | `remark` | `string` | 备注 |
| 30 | `preview` | `string` | 摘要 |
| 31 | `disable_hate` | `BoolValue` | 是否禁止点踩 |
| 32 | `hide_reason` | `string` | 隐藏原因 |

视图层把 `identity?.code || identityCode` 作为展示用身份名，`lastReplyAt` 转成十进制字符串，`status` 保留原始枚举，由组件映射成可读文案。

## 读取回复

`GetThreadPostsEx(PostsQueryRequestEx) → PostsResponse`。Web 参数：

| 字段 | 说明 |
| --- | --- |
| `thread_id` | 主题 ID |
| `size` | 15 |
| `sort` | 最早 `SORTASC` / 最新 `SORTDESC` / 热门 `SORTPOPULAR` |
| `only_author` | 只看楼主 |
| `top` | 向上翻页的起点楼层 |
| `last` | 向下翻页的起点楼层 |
| `direction` | `LOADDIRECTIONDOWN` / `LOADDIRECTIONUP` |

### 首次加载与楼层定位

从主题卡片进入时没有楼层参数，按当前排序取第一页。

从通知、引用或 `?floor=F` 进入时：

- `F > 7`：以 `F - 7` 作为 `top` 请求一页，保证目标楼层上方有上下文；
- 否则从头取第一页。

这一页的查询键包含初始楼层，因此从不同楼层进入同一主题会各自保留分页状态。

### 翻页规则

向下：

- 以当前最后楼层为 `last`，方向 `DOWN`；
- 返回空页时停止。

向上：

- 以当前最前楼层为 `top`，方向 `UP`；
- 结果过滤掉楼层 `>= top` 的重复项；
- 过滤后按楼层升序插入到列表前面。

热门排序不分页：热门顺序与楼层顺序不一致，继续用楼层游标取会得到错位结果。首次请求后不再加载更多。

刷新时客户端保留当前已加载范围，重新请求并覆盖对应页，不把列表重置到第一页。

## 单个回帖

`GetPost({ thread_id, floor })` 用于：

- 回帖时按楼层引用；
- 引用前取回目标回帖，展示引用预览。

响应是完整 `Post`，可直接用于引用预览。

### Post 关键字段

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 创建信息 |
| 2 | `thread_id` | 所属主题 ID |
| 3 | `floor` | 楼层 |
| 4 | `identity_code` | 发帖身份编码 |
| 5 | `content` | Markdown 正文 |
| 6 | `like_count` | 赞 |
| 7 | `hate_count` | 踩 |
| 8 | `status` | `PostStatus` |
| 9 | `reply_to_post_id` | 被引用回帖 ID，`UInt64Value` |
| 10 | `reply_to_identity_code` | 被引用身份，`StringValue` |
| 11 | `reply_to_floor` | 被引用楼层，`UInt64Value` |
| 12 | `is_like` | 当前用户是否赞 |
| 13 | `is_hate` | 当前用户是否踩 |
| 14 | `identity` | 发帖身份详情 |
| 15 | `reply_to_post` | 被引用回帖详情 |
| 16 | `thread` | 所属主题 |
| 17 | `hide_identity` | 是否隐藏身份 |
| 18 | `user_thread_identity_id` | 主题内身份 ID |
| 19 | `user_thread_identity` | 主题内身份详情 |
| 20 | `appreciation_count` | 赞赏数 |
| 21 | `is_appreciated` | 当前用户是否赞赏 |
| 22 | `can_delete` | 是否可删除 |
| 23 | `remark` | 备注 |
| 24 | `hide_reason` | 隐藏原因 |
| 25 | `preview` | 摘要 |
| 26 | `disable_hate` | 是否禁止点踩 |

`status` 的展示规则：

- `NORMAL`：正常渲染；
- `COLLAPSED`：折叠，需展开；
- `KILLED`：显示 `[此帖已被删除]`；
- `HIDE`：显示隐藏提示。

删除回帖后，客户端会把引用它的其他回帖中的 `reply_to_post` / `reply_to` 一并改为删除占位，避免引用块继续展示原文。

## 已读与折叠

- 进入主题后调用 `markThreadRead()` 就地修改列表缓存中的 `hasRead`，不额外发请求；服务端已读状态由 `last_read` 等字段在下次读取时返回。
- 正文命中屏蔽词、主题被隐藏或折叠、净踩达到 10 时，阅读组件显示提示，用户可选择“仍要查看”，仅对当前渲染生效，不写入设置。
- `hide_in_timeline` 的主题仍可通过直接链接访问，只是不出现在时间线。

## 与上游 App 的差异

上游详情页固定使用 `GetThreadPostsEx` 并以 15 条为页大小；Web 沿用这一页大小，但增加了初始楼层预取与双向翻页。上游部分版本在每次进入详情时都带 `should_statistic=true`，Web 改为只计首次成功读取。
