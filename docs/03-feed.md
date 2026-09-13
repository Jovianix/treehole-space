# Feed 页面模块

本文记录 Android App 2.0.19（versionCode 77）的时间线、热门、板块与标签列表，包括目录来源、查询参数、刷新分页和主题卡片展示。请求构造与页面逻辑来自 App 静态实现；时间线、热门和标签首屏已有成功报文，其他观察的覆盖范围在文末说明。

所有方法均使用带认证的 TreeHole gRPC-Web 调用，传输规则见[App 通信通用协议](01-rpc-protocol.md)。登录阶段取得目录并写入应用状态的顺序见[登录认证模块](02-authentication.md)。

## 页面入口与查询关系

首页固定包含“时间线”和“热门”，随后追加可浏览标签页签。底部“板块”入口则把当前可用的板块生成为另一组页签。这些页面共用主题列表组件，区别主要是 RPC 方法及基础过滤条件。

| 页面 | RPC | 基础查询条件 |
| --- | --- | --- |
| 时间线 | `GetLatestThreads` | `sort = SORTDESC` |
| 热门 | `GetHottestThreads` | `sort = SORTDESC` |
| 首页标签页签 | `GetLatestThreads` | `sort = SORTDESC`，`tag_ids = [当前标签 ID]` |
| 板块页签 | `GetLatestThreads` | `sort = SORTDESC`，`category_id = 当前板块 ID` |
| 从主题详情进入的独立板块页 | `GetLatestThreads` | 与板块页签相同 |

App 热门主题调用的是独立的 `GetHottestThreads`，请求仍设置 `SORTDESC = 1`。Thread 页的“热门回复”使用另一方法和 `SORTPOPULAR = 2`，两者的参数不能互换。

页签容器启用了延迟挂载及相邻页预加载，因此请求出现不一定对应刚刚点击的页签。各页列表在挂载时加载首屏；再次点击已经聚焦的底部导航，只将当前列表滚回顶部，该回调不发起刷新。

## 板块与标签目录

### 目录接口

| RPC | 请求 → 响应 | App 中的用途 |
| --- | --- | --- |
| `GetAllCategories` | `EmptyRequest → CategoriesResponse` | 提供板块页签及设置中的板块目录 |
| `GetBrowsableTags` | `EmptyRequest → TagsResponse` | 提供首页追加的标签页签 |
| `GetAllTags` | `TagsRequest → TagsResponse` | 初始化标签数据；`all = true` 用于自定义时间线的完整标签目录 |

`CategoriesResponse` 的 field 1 为 `repeated Category categories`；`TagsResponse` 的 field 1 为 `repeated Tag tags`。`TagsRequest` 只有 field 1 `bool all`：登录初始化使用默认请求，自定义时间线页面明确设置为 `true`。

已有成功报文中，`GetAllCategories` 返回 11 个板块，`GetBrowsableTags` 返回“干货”（ID 5），默认 `GetAllTags` 返回 6 个标签。此前自定义时间线查询 `GetAllTags(all=true)` 返回过 15 个标签。这是不同用途的目录，不能用默认标签列表替代可浏览页签或完整设置目录。

### Category 字段与开放时段

| 字段号 | 字段 | 类型 | 用途或已知含义 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | `model.id` 用作过滤参数与页签标识 |
| 2 | `name` | `string` | 板块标题 |
| 3 | `rank` | `int32` | 排序字段；当前页签构造保留目录响应顺序，没有再按 ID 排序 |
| 4 | `open_time` | `Int32Value` | 开放时间，客户端按 HHmm 整数解释 |
| 5 | `close_time` | `Int32Value` | 关闭时间，客户端按 HHmm 整数解释 |
| 6 | `is_alice` | `BoolValue` | 板块的特殊身份标志 |
| 7 | `hide_in_timeline` | `BoolValue` | 在个人时间线设置中会使该板块开关强制关闭并禁用 |
| 8 | `disable_hate` | `BoolValue` | 板块点踩配置；实体操作栏实际读取 Thread/Post 自身的对应字段 |

板块页签在生成时按 UTC+8 的小时和分钟计算 `当前时间 = 小时 × 100 + 分钟`，然后应用以下规则：

- `open_time` 或 `close_time` 任一 wrapper 缺失时，保留该板块。
- 开放时间不晚于关闭时间时，保留 `open_time ≤ 当前时间 < close_time` 的板块。
- 开放时间晚于关闭时间时，按跨午夜时段处理，保留 `当前时间 ≥ open_time` 或 `当前时间 < close_time` 的板块。

例如，成功目录响应包含以下片段：

```text
Category {
  model: { id: 3 }
  name: "深夜食堂"
  rank: 2
  open_time: { value: 1800 }
  close_time: { value: 600 }
}
```

这会使板块页签在 UTC+8 的 18:00 至次日 06:00 之间可见。该规则控制客户端入口；直接请求板块时的服务端时段限制尚未验证。当前页签保存在组件初始状态中，未见跨越开放时间边界时定时重建页签的处理。

### Tag 字段与页签来源

| 字段号 | 字段 | 类型 | 用途或已知含义 |
| ---: | --- | --- | --- |
| 1 | `model` | `Model` | `model.id` 用作标签过滤参数 |
| 2 | `name` | `string` | 页签及主题标签名称 |
| 3 | `color` | `int64` | 标签颜色值，用于徽标显示 |
| 4 | `hide` | `BoolValue` | 标签隐藏标志；不能据此统一排除所有浏览入口 |
| 5 | `browsable` | `BoolValue` | 可浏览标志；首页直接采用 `GetBrowsableTags` 返回的列表 |

首页按 `GetBrowsableTags` 的返回顺序创建页签，没有再次根据 `hide` 过滤。已观察到“干货”的 `hide` 与 `browsable` 均为 true，同时被返回为可浏览标签。因此这两个字段不能解释成简单的互斥状态。

板块和标签名称、ID、顺序及开放时段均属于响应数据，示例不构成可以长期固定的客户端目录。

## 主题查询消息

时间线、热门、板块和标签列表均使用 `ThreadsQueryRequest`，返回 `ThreadsResponse`。

| 字段号 | 字段 | Protobuf 类型 | App 的用法 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64` | 首屏与刷新使用 0；继续加载使用当前列表最后一项的 `last_reply_at` |
| 2 | `size` | `uint32` | 固定为 10 |
| 3 | `sort` | `Sort` 枚举 | 本模块各入口均设置 `SORTDESC = 1` |
| 4 | `category_id` | `uint64` | 板块入口设置；其他入口保持默认值 |
| 5 | `tag_ids` | packed `repeated uint64` | 标签入口设置单个 ID；其他入口为空 |

`last` 在 App 生成类中以 JavaScript 字符串读写，线路类型仍是 `int64`。已有主题响应的 `last_reply_at` 是超出 JavaScript 安全整数范围的整数，分页时应原样保留，不换算成毫秒、页码或已加载条数。

首屏构造将 `last` 设置为空字符串，经当前 serializer 编码为显式的整数 0。三条已观察到的 Feed 首屏请求中，field 1 均存在且值为 0。下面展示“干货”标签首屏的解码内容：

```text
GetLatestThreads(ThreadsQueryRequest {
  last: 0
  size: 10
  sort: 1
  tag_ids: [5]
})
```

该请求的 Protobuf payload 为 `08 00 10 0a 18 01 2a 01 05`，不含外层 gRPC-Web 帧。成功响应只有 field 1 `repeated Thread threads`，没有总数、下一页 token 或 `has_more` 字段。Thread 的完整结构见[Thread 页面模块](04-thread.md)。

## 首屏、刷新与分页

### 首屏与下拉刷新

列表首次挂载时立即请求一页。下拉刷新先显示刷新状态，约 800 ms 后重新请求首屏，保留原来的板块或标签条件。

成功取得非空列表时，首屏加载将结果加入当前数组，刷新则用新结果替换数组。当前实现对空结果统一跳过数组更新，因此刷新返回空列表时也会保留旧内容。这个行为来自静态实现，尚未通过空刷新响应验证页面表现。

列表的加载函数没有专门捕获 RPC 失败，也没有通过 `finally` 保证清除刷新状态。网络失败时的完整界面恢复过程尚未验证。

### 继续加载

列表触发末尾加载时，保留 `size = 10`、`sort` 和过滤条件，将 `last` 设置为当前数组最后一个 Thread 的 `last_reply_at`，成功后把新数组追加到末尾。客户端不重排服务端返回的主题，也没有在追加时按 ID 去重。

这个逻辑同样适用于 App 首页热门列表。通用列表组件虽然有使用已加载数量的另一种游标模式，但首页热门没有启用它。当前只能确认 App 的请求构造，尚未取得热门第二页报文，不能据此认定该游标与服务端热门分页规则完全匹配。

列表没有根据空页或不足 10 条设置结束标志，也没有显式的分页请求互斥状态。底部“我是有底线的”是固定页脚，不能作为服务端已经返回最后一页的依据。快速滚动、连续触底、数据变化时的重复与遗漏尚未动态验证。

## 主题卡片与详情入口

Feed 直接用 `ThreadsResponse.threads` 中的实体渲染卡片，不逐条调用 `GetThread`。

| 展示信息 | 数据来源与处理 |
| --- | --- |
| 标题 | `Thread.title`，非空时显示 |
| 摘要 | `Thread.preview`，最多显示 4 行 |
| 板块与标签 | `category.name`、`tags[].name` 和 `tags[].color` |
| 浏览量 | `view_count` |
| 赞踩数值 | `like_count - hate_count`，显示净值 |
| 回复数量 | `reply_count` |
| 置顶标识 | `is_top` |
| 备注与特殊状态提示 | `remark`、`is_sage` |
| 已读外观 | `has_read` 结合个人设置 `inactive_read` |

点击卡片时，App 将当前 Thread 对象作为路由参数进入详情；若启用了已读置灰，先更新本地卡片外观。这个点击回调没有单独的标记主题已读 RPC。详情页随后重新调用 `GetThread` 并设置 `should_statistic = true`，具体行为见[Thread 页面模块](04-thread.md)。

## 筛选与折叠的生效范围

### 服务端时间线筛选

个人设置中的 `filtered_category_ids` 和 `filtered_tag_ids` 不会被复制进每次 Feed 请求。普通时间线仍只发送上述查询字段；已有同一账号的设置修改前后对照表明，服务端会结合个人配置筛选结果。

| 查询场景 | 既有动态观察 |
| --- | --- |
| 普通 `GetLatestThreads`，排除板块 1 | 返回列表不再出现该板块；恢复设置后可再次返回 |
| 普通 `GetLatestThreads`，排除标签 3、4 | 返回列表不再出现带这些标签的主题 |
| `GetHottestThreads` | 仍可返回个人已排除的板块和标签 |
| `GetLatestThreads(category_id=1)`，个人已排除板块 1 | 仍返回该板块主题，也出现带已排除标签 4 的主题 |
| `GetLatestThreads(tag_ids=[3])`，个人同时排除标签 3 | 返回空列表；取消排除后，同一查询恢复为非空 |

这些结果说明普通时间线、热门、显式板块和显式标签查询的过滤效果不同。它们覆盖的是已有账号与输入组合；不能把个人排除列表作为所有页面通用的访问限制。设置编辑和保存规则归入[用户模块](06-user.md)。

### 客户端卡片折叠

主题卡片还会根据内容和个人偏好改变展示。这些判断发生在客户端，相关实体仍可能由服务端正常返回。

| 原因 | 判断及显示 |
| --- | --- |
| 关键词屏蔽 | 对 `filtered_words` 解出的词逐项执行 `title.includes(word) || content.includes(word)`，匹配后显示关键词折叠提示 |
| 服务端折叠状态 | `status = THREADSTATUSCOLLAPSED`，显示 `hide_reason` 或默认折叠提示 |
| 净点踩折叠 | `hide_bad_threads.value = true` 且 `hate_count - like_count ≥ 10`，显示点踩折叠提示 |
| 已读置灰 | `inactive_read.value = true` 且卡片已读时改变标题、摘要颜色，保留卡片 |

关键词使用区分大小写的字面子串匹配，对象是标题与原始正文，不只是 `preview`。已有观察中，添加匹配主题标题的关键词后卡片折叠，但重新查询仍返回该主题；一个 256 踩、36 赞的主题也在开启净点踩折叠后显示相应提示。Feed 卡片折叠后的详情正文行为见[Thread 页面模块](04-thread.md)。

## 已确认与待确认

2026-09-12 的成功报文覆盖目录读取，以及时间线、热门、标签 ID 5 三种首屏查询；三次查询均携带认证，返回 `grpc-status: 0` 和 10 个 Thread。此前页面观察还覆盖板块切换、列表浏览与个人过滤设置的效果。

首屏之外的准确分页边界、热门第二页的实际接受情况、置顶和并发新增对游标的影响、空刷新与请求失败的页面表现，以及跨板块开放时段的界面更新尚未验证。当前事实区分了 App 的请求构造和服务端已观察行为，不将静态分支直接视为成功路径。
