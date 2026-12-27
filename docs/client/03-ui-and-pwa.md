# UI 架构、页面交互与 PWA

本文档说明 `apps/web` 的响应式布局、Tailwind CSS 4 主题体系、路由结构、核心页面交互约定，以及 PWA 预缓存与构建部署约束。

## 一、布局与视觉主题

### 响应式壳层（`ForumShell`）

- **侧栏开关**：顶栏右侧提供折叠按钮；收起后桌面端与移动端均完全隐藏侧栏，主内容区相对整个视口居中。
  - **桌面端（`>= 1024px`）**：默认展开，侧栏与正文并排，正文在剩余空间内居中；展开状态持久化至 `localStorage` 的 `treehole-sidebar-open`。
  - **移动端**：默认收起，展开时浮于顶栏下方、正文上方，不挤压正文宽度，也不覆写桌面端偏好。
- **内容区与导航**：
  - 主内容区最大宽度 `780px`，移动端占满可用宽度，适配 iOS PWA 安全区（safe-area）；页面顶部提供跳转到主内容的无障碍链接。
  - 侧栏导航包含：时间线、RSA 工具、我的、偏好设置、通知；同时承载当日签到状态与手动重试入口。
  - 桌面端「新建主题」按钮位于帖子列表顶部，移动端额外提供右下角悬浮发帖按钮。

### 设计变量与暗色模式

- **语义色系统**：基于 Tailwind CSS 4，在 `apps/web/src/index.css` 的 `@theme` 中统一定义画布、表面、文字、分隔线、品牌色及赞 / 踩 / 赞赏 / 危险 / 成功等语义变量；暗色主题通过 `[data-theme=dark]` 切换。
- **模式切换与防闪白**：`ThemeProvider` 支持 `light`、`dark`、`system` 三种模式，持久化于 `localStorage` 键 `treehole-theme-mode`（选择 `system` 时监听 `prefers-color-scheme`）。`index.html` 内联首屏前置脚本，在渲染前读取该键并设置 `data-theme` 与 `color-scheme`，避免刷新白屏闪烁。

## 二、页面路由与模块划分

未登录时 `App` 渲染 `AuthPanel`。登录后的路由由 [forum-routes.tsx](../../apps/web/src/app/forum-routes.tsx) 定义。页面组件刻意采用静态导入，跳过路由级代码分割，让 PWA 预缓存包含各页面的单一应用包，避免弱网下切页时等待加载造成闪烁。

| 路径 | 页面 | 备注 |
| --- | --- | --- |
| `/` | 时间线 | 最新主题流 |
| `/trend` | 热门 | 热门主题流 |
| `/boards` | 板块与标签入口 | 浏览全部板块与可浏览标签 |
| `/category/:id`、`/tag/:id` | 分类 / 标签信息流 | 按板块或标签筛选的时间线 |
| `/thread/:id` | 主题详情 | `?floor=<n>` 接受 1–20 位十进制数字且不超过 uint64 上限，否则按 0 处理 |
| `/new` | 发主题 | 叠加编辑器，背景取 `location.state.background`，默认 `/`。无草稿时用 `?category=` 预选板块 |
| `/tools/rsa` | RSA 工具 | 纯本地加解密与密钥管理，见 [04-links-and-rsa.md](04-links-and-rsa.md) |
| `/notifications` | 通知 | 支持「全部」与「未读」筛选 |
| `/me` | 我的 · 总结 | 账号统计、RSA 入口、身份管理、退出登录 |
| `/me/threads` | 我的发帖 | 个人发布的主题列表 |
| `/me/posts` | 我的回复 | 个人回帖列表，可直接跳转对应楼层 |
| `/me/favorites` | 收藏 | 个人收藏的主题列表 |
| `/me/settings` | 偏好设置 | 屏蔽词、屏蔽板块/标签与阅读偏好 |

- **路由约定**：`/me/identities` 以 `replace` 重定向至 `/me`。未匹配路径渲染「页面不存在」。

## 三、核心页面交互约束

### 1. 信息流与搜索浮窗

- **主题卡片**：展示标题、摘要、板块、浏览数 / 回复数与净投票；搜索结果复用相同卡片组件，不做关键词高亮，也不预取正文。
- **顶栏搜索浮窗**：仅在按 `Enter` 或点击搜索按钮时发请求，输入过程中不触发查询。若完整输入符合主题编号（`^#?(\d{1,6})$`）或站内主题链接，同时请求主题预览（`should_statistic: false`）并排在关键词结果上方；点击预览才进入详情（保留 `floor` 参数）。主题不存在或搜索服务不可用时展示灰色提示，搜索失败不影响预览卡片展示。

### 2. 主题详情、回复与阅读保护

- **阅读屏蔽与折叠**：`THREADSTATUSHIDE` 和 `POSTSTATUSHIDE` 只显示隐藏提示，`THREADSTATUSCOLLAPSED` 和 `POSTSTATUSCOLLAPSED` 允许「仍要查看」。传入阅读偏好时，标题或正文包含屏蔽词也会折叠。净踩数达到 10 时，只有对应的 `hide_bad_threads` 或 `hide_bad_posts` 开启才折叠。展开状态保存在当前组件内。
- **状态与匿名展示**：`POSTSTATUSKILLED` 在楼层列表显示「此楼已被删除。」。匿名标记 `is_alice` 使编辑器显示「匿名」并隐藏身份选择。阅读组件直接显示归一后的 `identityName`，没有按该标记统一替换。
- **回复交互**：支持按楼层跳转、引用跳转、只看楼主、最早 / 最新 / 热门排序；当主题或回帖标记 `disable_hate` 且当前未点踩时禁用点踩按钮（已点踩时仍允许点击取消）。
- **Markdown 与链接**：禁用原始 HTML，站内链接与 `#123` / `#123!4` 解析规则见 [04-links-and-rsa.md](04-links-and-rsa.md)。

### 3. 通用编辑器（发帖与回帖）

- 发主题与回帖共用可调高度的编辑器，支持本地草稿自动保存与 Markdown 实时预览。
- **发主题校验**：正文去除首尾空白后非空，需有可用板块与当前活跃身份。标题可选，`TagPicker` 选满 3 个后禁选其他标签。`isCategoryOpen` 按 UTC+8 过滤板块，含开始、不含结束，支持跨零点，任一时段字段缺失即开放。两项限制均在前端执行。
- **引用回复**：直接使用已加载楼层的 `id` 与 `floor`，发送 `replyToPostId`。引用跳转通过回复分页定位。编辑器身份来自 `profile.identities`，切换时调用 `SetActiveIdentity`。

### 4. 通知、个人中心与设置

- **通知页**：回复类通知展示来源主题标题（缺标题时展示主题编号），根据来源展示主题摘要或原楼层摘要；系统消息在弹窗中展示标题、正文与关联实体；「全部已读」操作前弹出确认。
- **我的（`/me/*`）**：子页共用标题与导航，账号默认打码。总结页展示注册时间、状态、角色、鱼干余额、发帖、获赞和获感谢。身份按创建时间倒序排列，月额度或总额度为零时禁止创建。切换和停用均要求有效非零 ID、非活跃且状态正常。停用还要求 `!isSpecial`，确认文案为「删除后无法恢复。」。
- **偏好设置**：屏蔽词为空、与已有词完全相同或已有 10 个时禁用添加。板块和标签 ID 在内存中保留十进制字符串，序列化为不带引号的 JSON 整数数组。
- **自定义时间线**：[TimelineOptions](../../apps/web/src/features/settings/settings-page.tsx) 的开关表示“在时间线显示”。开关开启时从 `filtered_category_ids` 或 `filtered_tag_ids` 移除 ID，关闭时加入。`checked = !item.hideInTimeline && !excluded.includes(item.id)`。只有板块视图携带从 `Category.hide_in_timeline` 读取的 `hideInTimeline`，为真时开关强制关闭并禁用，不改写板块字段。标签视图只有 ID 与名称。

## 四、PWA 预缓存与更新机制

### 注册与缓存策略

- 由 [vite.config.ts](../../apps/web/vite.config.ts) 配置的 `vite-plugin-pwa` 以 `registerType: 'prompt'` 注册 Service Worker，仅在生产构建启用（`devOptions.enabled: false`）；`PwaStatus` 组件仅在 `import.meta.env.PROD` 下挂载。
- **预缓存范围**：匹配 `**/*.{js,css,html,png,svg,ico,woff2}`，配置 `navigateFallback: 'index.html'` 并开启 `cleanupOutdatedCaches`。
- **无接口离线缓存**：`runtimeCaching: []`，Workbox 不缓存 gRPC-Web 请求与远程内容；离线时仅显示离线提示条，不阻止浏览已缓存的静态外壳。
- **Manifest**：`name` 为「亦可赛艇 Web」，`short_name` 为「亦可赛艇」，`lang` 为 `zh-CN`。`id`、`start_url` 和 `scope` 均为 `/`，图标为 `/icons/treehole-192.png` 和 `/icons/treehole-512.png`。`display: 'standalone'`，主题色 `#3867d6`，背景色 `#f7f7f8`。

### 版本更新检测与防中断保护

1. **检查时机**：[PwaStatus](../../apps/web/src/app/pwa-status.tsx) 注册成功后每小时、恢复在线和可见性变化时检查，只有在线且页面可见才调用 `registration.update()`。
2. **交互方式**：检测到新版本后展示更新提示条，由用户自行选择「稍后」或「刷新更新」（未确认前继续使用旧缓存）。
3. **操作保护**：`useIsMutating() > 0` 或更新中禁用刷新。点击时再查 `queryClient.isMutating()`，确认后执行 `updateServiceWorker(true)`。检查覆盖所有 mutation，包括用 mutation 发起的读取。

## 五、构建与子路径部署说明

默认情况下，`apps/web/vite.config.ts` 未配置 `base`，静态资源、图标与 PWA manifest 均按站点根路径 `/` 生成。部署至任意静态托管服务时需满足：

- 未知路径回退到 `index.html`（SPA fallback）；
- 为 `index.html`、`sw.js`、`manifest.webmanifest` 配置 `Cache-Control: no-cache`；
- 启用 HTTPS 以保证 Service Worker 与 PWA 安装可用。

**子路径部署涉及的路径**：只有链接工具读取 `import.meta.env.BASE_URL`。[main.tsx](../../apps/web/src/main.tsx) 的 `BrowserRouter` 未设置 `basename`。此外还涉及 Vite `base`、manifest 的 `id`、`start_url`、`scope` 与图标，以及 `index.html`、`auth-panel.tsx`、`app/forum-shell.tsx` 中的根路径资源引用。
