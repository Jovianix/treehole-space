# 链接接管

站内链接处理集中在 `apps/web/src/shared/links.ts`，Markdown 渲染在 `apps/web/src/shared/markdown/markdown-parser.ts`。目标是把粘贴进来的论坛链接、正文中的主题编号都留在应用内跳转，同时不把外站链接误判为站内路由。

## 已知域名

```text
treehole.space
web.treehole.space
treehole-web.vercel.app
```

运行时还会把 `window.location.host` 与 `hostname` 加入白名单，因此自定义部署域名下的链接同样按站内处理。比较时统一转小写，`host`（含端口）与 `hostname` 任一匹配即可。

## 站内路由白名单

静态路由：

```text
/  /trend  /boards  /new  /notifications
/me  /me/settings  /me/threads  /me/posts  /me/favorites  /me/identities
```

动态路由只接受 `/thread/<段>`、`/category/<段>`、`/tag/<段>`，每段不能为空且不能再含 `/`。

`parseInternalLink()` 的判定顺序：

1. 去首尾空白，空串返回 `null`。
2. 判断是否为绝对 URL（带协议或以 `//` 开头）。绝对 URL 只接受 `http:` / `https:` 且域名在白名单内；相对路径直接按站内处理。
3. 去掉部署前缀 `BASE_URL`，规范化路径（补前导 `/`、去掉尾部 `/`）。
4. 路径命中白名单才返回 `pathname + search + hash`，否则返回 `null`。

返回值是 React Router 可直接使用的站内路径，查询参数与锚点保留。

## 链接生成

`buildAppUrl(path)` 使用当前 `origin` 与 `BASE_URL` 拼接，`path` 的前导斜杠会被去掉后再接前缀，避免出现双斜杠。

`buildThreadUrl(id, floor?)` 生成 `/thread/<id>`，`floor` 为有限数字时追加 `?floor=<整数>`，用于“复制链接”。

## 主题编号快捷跳转

`parseThreadShortcut()` 识别两种输入：

- `#123` 或 `123`：正则 `^#?(\d{1,6})$`，必须是完整输入。
- 粘贴的站内主题链接：先经 `parseInternalLink()`，再要求路径为 `/thread/<1-20 位数字>`；`floor` 参数同样要求 1-20 位数字且为安全整数。

快捷输入的 ID 会去掉前导零（`Number()`），链接中的 ID 用 `BigInt` 转换后再转字符串，避免超过 `Number.MAX_SAFE_INTEGER` 时精度丢失。楼层为 `0` 时仍会带入，具体是否滚动到该楼层由主题页处理。

在顶栏搜索浮窗提交编号或主题链接后，客户端同时发起关键词搜索和 `getThread(threadId, { shouldStatistic: false })` 预览请求。主题预览或不存在的提示排在关键词结果上方。点击预览才进入详情页。

## Markdown 渲染

`markdown-it` 配置：

```text
html: false
linkify: true
breaks: false
typographer: false
```

关闭原始 HTML，正文中的标签按文本输出；自动识别裸链接；不把单个换行转成 `<br>`；不做排印替换。

渲染后追加两条规则：

1. **主题门户**：在 `linkify` 之后扫描文本节点，把 `#123`、`#123!4` 转成 `<a href="/thread/123?floor=4" data-thread-portal>`。只处理不在链接标签内、且 `#` 后为 1-6 位数字的片段；`(?!\d)` 防止把更长的数字截断。楼层的前导零会被去掉。
2. **站内链接**：把已经生成的 `<a>` 中命中 `parseInternalLink()` 的 `href` 改为站内路径，并标记 `data-internal-link`；主题门户链接跳过此步。

`MarkdownContent` 在容器上监听点击：只处理左键、无修饰键、目标是 `a[data-thread-portal]` 或 `a[data-internal-link]` 的情况，阻止默认行为后交给 React Router。其他链接保持浏览器默认行为（新标签页或当前页跳转由浏览器决定）。

## 边界

- 站外域名即使路径相同也不会被接管。
- 非 `http(s)` 协议（`javascript:`、`mailto:` 等）不会被当作站内链接。
- 路径白名单是硬编码集合，新增路由时需要同步更新 `STATIC_ROUTES`，否则旧链接仍会按外部链接打开。
- `BASE_URL` 只影响链接拼接与解析；静态资源与 PWA 路径仍按根目录生成，见 [04-ui-and-pwa.md](04-ui-and-pwa.md)。
