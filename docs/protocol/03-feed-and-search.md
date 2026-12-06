# 信息流与搜索

## 信息流接口

| RPC | 请求 → 响应 | 用途 |
| --- | --- | --- |
| `GetLatestThreads` | `ThreadsQueryRequest → ThreadsResponse` | 时间线 |
| `GetHottestThreads` | 同上 | 热门 |
| `GetUserThreads` | 同上 | 我的主题 |
| `GetUserFavThreads` | 同上 | 我的收藏 |

`ThreadsQueryRequest` 字段：

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64` | 游标，单位随排序变化 |
| 2 | `size` | `uint32` | 每页数量 |
| 3 | `sort` | `Sort` | `SORTASC` / `SORTDESC` / `SORTPOPULAR` |
| 4 | `category_id` | `uint64` | 板块过滤 |
| 5 | `tag_ids` | `repeated uint64` | 标签过滤，packed 编码 |

`ThreadsResponse` 只有 `repeated Thread threads`（字段 1），没有总数与下一页令牌，是否还有数据由客户端根据返回数量和游标判断。

## 时间线

固定 `sort = SORTDESC`，`size = 20`。首页 `last = 0`，之后取上一页最后一条的 `last_reply_at` 作为下一页 `last`。以下情况停止加载：

- 返回空页；
- 游标为空或为 `0`；
- 与上一页游标相同（服务端未推进游标）。

板块与标签过滤通过 `category_id`、`tag_ids` 传入，查询键也包含这两个值，因此切换板块会得到独立的分页缓存。

## 热门

固定 `sort = SORTPOPULAR`，`size = 20`。热门排序没有可靠的时间游标，客户端把“已加载条数”作为 `last`：

```text
last = 已加载的主题总数
```

停止条件比时间线更保守：空页、不足 20 条，或整页 ID 都已在之前的页中出现。重复页判断用于防止服务端忽略游标时无限追加。

热门列表与其他信息流一样，首屏取一页，继续滚动时再加载；不做定时刷新。

## 我的主题与收藏

固定 `SORTDESC`、`size = 20`，游标同样是已加载条数。空页或整页重复时停止。

两者共用 `personalThreadFeed(mode)` 的键形态，`mode` 为 `threads` 或 `favorites`，缓存互不覆盖。

## 个人回帖

`GetUserPosts` 使用 `PostsQueryRequest`，`size = 20`，游标为上一页最后一条回帖的 ID。返回 `PostsResponse.posts`，normalizer 会附带所属主题信息，列表可直接跳转到对应楼层。

## 搜索

`SearchThreads` 使用 `SearchRequest`：

| 字段号 | 字段 | 类型 | Web 取值 |
| ---: | --- | --- | --- |
| 1 | `keyword` | `string` | 去除首尾空白后的输入 |
| 2 | `page_size` | `uint32` | 不设置 |
| 3 | `offset` | `uint32` | 不设置 |

Web 只取一次结果，使用普通 `useQuery` 而不是无限查询：`page_size`、`offset` 保持默认，不做分页。关键词为空时不发请求。服务端如何分词、匹配标题还是正文、是否过滤权限，客户端不做假设。

搜索结果使用与信息流相同的主题卡片渲染，不额外高亮关键词，也不预取正文。

### 主题编号快捷跳转

搜索框同时承担编号跳转。输入满足 `^#?(\d{1,6})$` 或为站内主题链接时，页面显示“前往 #xxxxxx”：

1. 点击后调用 `GetThread(threadId)`，不发送 `SearchThreads`；
2. 成功则导航到 `/thread/<id>`，链接带 `floor` 时附加 `?floor=`；
3. 失败显示错误，不进入详情。

预取不设置 `should_statistic`，因此不会计入浏览数；进入详情后主题页会按自己的规则再读取一次。识别细节见 [../architecture/05-links.md](../architecture/05-links.md)。

## 浏览页的板块与标签

- 浏览页使用 `GetAllCategories` 与 `GetBrowsableTags`，只展示可浏览标签。
- 发帖页使用独立的 `GetAllCategories` 与 `GetAllTags({ all: false })` 缓存，避免浏览页的过滤结果影响可选标签。
- 板块开放时段由发帖页在客户端过滤：`open_time` / `close_time` 为 `HHMM` 形式的整数，按 UTC+8 计算当前时间；未设置时段的板块始终可选；跨零点的时段（`open > close`）按“晚于 open 或早于 close”判断。
- 开放时段只影响发帖时的板块选择，不影响浏览已有主题。

## 与上游 App 的差异

上游 App 的搜索页在输入变化时用无锚点正则匹配编号，并可在结果为空时显示快捷入口；Web 要求整个输入就是编号或站内主题链接，避免普通关键词被误判。上游搜索请求同样只填 `keyword`，未实现分页；Web 与此一致。
