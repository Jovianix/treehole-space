# 站内链接接管与内置 RSA 工具

本文档说明 `apps/web` 中两项前端增强能力的实现规则：一是将论坛链接与正文中的 `#编号` 统一收拢到应用内路由，二是在本地完成与社区惯例互通的 RSA 加解密及正文密文识别。

## 一、站内链接接管与 Markdown 渲染

链接解析与生成集中在 `apps/web/src/shared/links.ts`，Markdown 渲染集中在 [markdown-parser.ts](../../apps/web/src/shared/markdown/markdown-parser.ts)。

### 1. 已知域名与路由白名单

**域名白名单**：
- [KNOWN_HOSTS](../../apps/web/src/shared/links.ts) 包含 `treehole.space`、`web.treehole.space` 与 `treehole-web.vercel.app`。
- 运行时动态追加当前页面的 `window.location.host` 与 `hostname`，因此自定义部署域名下的链接同样自动按站内接管。匹配时统一转小写，`host`（含端口）或 `hostname` 任一命中即可。

**路径白名单**：
- 静态路由（`STATIC_ROUTES`）：
  ```text
  /  /trend  /boards  /new  /notifications
  /me  /me/settings  /me/threads  /me/posts  /me/favorites  /me/identities
  ```
  `/tools/rsa` 在 [页面路由](../../apps/web/src/app/forum-routes.tsx) 中注册，但不在 `STATIC_ROUTES` 内，`parseInternalLink()` 对该路径返回 `null`。
- 动态路由正则为 `/^\/(?:thread|category|tag)\/[^/]+$/`，只要求参数为单个非空路径段。

### 2. 解析与生成函数

**`parseInternalLink()` 判定顺序**：
1. 去除首尾空白，空串直接返回 `null`。
2. 判断是否为绝对 URL（含协议或以 `//` 开头）：绝对 URL 仅允许 `http:` / `https:` 且域名命中白名单；相对路径直接按站内处理。
3. 若存在部署前缀 `BASE_URL` 则剥离，无前缀也可匹配，规范化路径（补前导 `/`、去末尾 `/`）。
4. 路径命中白名单则返回 `pathname + search + hash`（供 React Router 直接导航，保留查询参数与锚点），否则返回 `null`。

**链接生成**：
- `buildAppUrl(path)`：使用当前 `origin` 与 `BASE_URL` 拼接，自动去除 `path` 前导斜杠防止出现双斜杠。
- `buildThreadUrl(id, floor?)`：生成 `/thread/<id>`，`floor` 为有限数字时追加 `?floor=<整数>`，用于「复制链接」。

### 3. 主题编号快捷跳转（`parseThreadShortcut()`）

用于顶栏搜索浮窗的主题快捷预览，仅识别两类完整输入：
- 编号格式：`#123` 或 `123`（正则 `^#?(\d{1,6})$`，须完整匹配），解析后用 `Number()` 去除前导零。
- 站内主题链接：先经 `parseInternalLink()` 校验，再要求路径为 `/thread/<1-20 位数字>`，可选 `floor` 参数仅在为 1–20 位数字且是安全整数时保留，否则忽略该参数；ID 经 `BigInt` 转换后再转字符串，避免超过 `Number.MAX_SAFE_INTEGER` 丢精度。`floor` 为 `0` 时仍透传给主题页决定是否滚动。

### 4. Markdown 渲染与点击接管

`markdown-it` 基础配置：

```text
html: false
linkify: true
breaks: false
typographer: false
```

关闭原始 HTML（标签按纯文本输出）、启用裸链接自动识别、单换行不转 `<br>`、不做排印替换。渲染管线在 `linkify` 之后追加两条规则：

1. **主题门户（`data-thread-portal`）**：扫描不在已有链接标签内的文本节点，将 `#123` 转为指向 `/thread/123` 的链接，`#123!4` 则指向 `/thread/123?floor=4`。正则为 `/#(\d{1,6})(?!\d)(?:!(\d+))?/g`，跳过链接内文本与代码。主题号转为数字，楼层号按字符串去除前导零。
2. **站内链接改写（`data-internal-link`）**：扫描已有 `<a>` 标签（跳过主题门户链接），命中 `parseInternalLink()` 时将 `href` 改为站内路径并标记 `data-internal-link`。

`MarkdownContent` 在容器层监听点击事件：仅拦截鼠标左键、无修饰键、目标位于 `a[data-thread-portal]` 或 `a[data-internal-link]` 内且未被阻止的点击，阻止默认跳转后交由 React Router 导航；其余链接保持浏览器默认行为。

### 5. 链接接管边界

- 站外域名即使路径结构相同也不会被接管；非 `http(s)` 协议（如 `javascript:`、`mailto:`）一律不视为站内链接。
- 未命中白名单的路径保留原链接，由浏览器处理。
- `BASE_URL` 仅影响应用内链接拼接与解析，子路径部署的静态资源与 PWA 改造见 [03-ui-and-pwa.md](03-ui-and-pwa.md)。

---

## 二、内置本地 RSA 工具

入口为 `/tools/rsa`。密钥管理、加解密和候选提取均在浏览器本地执行，不调用论坛 RPC。

### 1. 兼容目标与实现约束

[rsa-crypto.ts](../../apps/web/src/features/rsa/rsa-crypto.ts) 的加解密必须使用 `jsencrypt`（RSAES-PKCS1-v1_5），禁止改用浏览器原生 Web Crypto API，以保持与 `bejson.com/enc/rsa/` 完全互通。

- 算法：`RSAES-PKCS1-v1_5`
- 密钥格式：PEM
- 密文格式：标准 Base64 单行文本

### 2. 密钥管理

- **存储格式**：写入 `localStorage` 键 `treehole_rsa_keys_v1`，为包含 `{ id, label, publicKey, privateKey, createdAt }` 元素的数组。读取时逐项校验字段类型，损坏的 JSON 或非法条目自动丢弃。
- **支持操作**：生成 1024 或 2048 位密钥对（默认 2048 位）；导入私钥（自动推导公钥）或仅导入公钥；重命名、删除、复制公钥或私钥。
- **导入**：[rsa-store.ts](../../apps/web/src/features/rsa/rsa-store.ts) 优先保存去除首尾空白后的非空公钥文本，不校验其格式或与私钥的配对关系。未填公钥时尝试从私钥推导，失败则拒绝。加解密时 `normalizePem` 提取 PEM 块或给裸 Base64 补齐 `PUBLIC KEY` / `RSA PRIVATE KEY` 头尾。
- **降级与同步**：无法取得 `localStorage` 时使用内存存储。`setItem` 写入失败时保留内存中的变更。同源其他标签页修改该键会通过 `storage` 事件触发重新加载。

### 3. 加解密约束

- **加密**：支持选用本地公钥或临时粘贴公钥。单次明文字节上限受密钥模数限制：
  ```text
  maxBytes = ceil(bits / 8) - 11
  ```
  即 1024 位最多 `117` 字节，2048 位最多 `245` 字节。界面按 UTF-8 字节数实时显示已用长度，空输入或超长直接拒绝；加密成功后自动将 Base64 密文复制到剪贴板。
- **解密**：工具页按候选顺序遍历本地私钥，或使用临时粘贴的私钥。`decryptWithPrivateKey` 去掉密文中的空白，失败返回 `null`。

### 4. 正文密文与公钥启发式识别

`extractCiphertextCandidates()` 先将完整的 PEM 公私钥块替换为换行，然后逐行去除首尾空白。

- 仅含 `[A-Za-z0-9+/=]` 且长度至少 40 的连续行拼成一组。遇到不符合条件的行或文本结束时，整组长度至少 120 才保留。
- 其余非空行按 `/[A-Za-z0-9+/=]{120,}/g` 提取行内候选。结果按首次出现顺序去重。

[互动工具栏](../../apps/web/src/interaction-controls.tsx) 在有候选时显示「RSA 解密」。打开弹窗后按候选和本地私钥的顺序尝试，首个成功结果显示明文与密钥名称，未命中时可粘贴临时私钥。

[正文公钥栏](../../apps/web/src/features/rsa/rsa-dialogs.tsx) 仅识别完整的 PUBLIC KEY 或 RSA PUBLIC KEY PEM 块，去重后使用第一项。点击「用此公钥加密」在原页打开加密弹窗。裸 Base64 公钥可用于手动加密，不触发正文公钥栏。
