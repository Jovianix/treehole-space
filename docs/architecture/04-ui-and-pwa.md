# UI 与 PWA

## 布局

`ForumShell` 的顶栏右侧提供侧栏开关。收起后，桌面端和移动端都完全隐藏侧栏，正文按整个窗口居中。

- 桌面端（≥ 1024px）默认展开，侧栏与正文并排，正文在剩余空间内居中。展开状态保存在 `localStorage` 的 `treehole-sidebar-open` 中。
- 移动端默认收起，展开后侧栏浮在顶栏下方、正文上方，不改变正文宽度，也不影响桌面端的展开偏好。

主内容列宽上限 780px，移动端占满可用宽度。页面顶部有跳转到主内容的无障碍链接。

侧栏导航项为时间线、RSA 工具、我的、偏好设置、通知。桌面端的「新建主题」按钮位于帖子列表顶部，移动端另有悬浮发帖按钮。

## 视觉与主题

样式基于 Tailwind CSS 4，设计变量定义在 `apps/web/src/index.css` 的 `@theme` 中（画布、表面、文字、分隔线、品牌色、赞 / 踩 / 赞赏 / 危险 / 成功色）。暗色通过 `[data-theme=dark]` 切换，组件统一使用语义色而不是固定色值。

`ThemeProvider` 支持 `light`、`dark`、`system` 三种模式，键为 `treehole-theme-mode`。选择 `system` 时监听 `prefers-color-scheme`。`index.html` 内联一段脚本，在首屏渲染前读取该键并设置 `data-theme` 与 `color-scheme`，避免刷新时闪白。

## 页面

| 路径 | 页面 |
| --- | --- |
| `/` | 时间线 |
| `/trend` | 热门 |
| `/boards` | 板块与标签入口 |
| `/new` | 发主题 |
| `/tools/rsa` | RSA 工具 |
| `/notifications` | 通知 |
| `/me` | 我的 · 总结 |
| `/me/threads` | 我的发帖 |
| `/me/posts` | 我的回复 |
| `/me/favorites` | 收藏 |
| `/me/settings` | 偏好设置 |
| `/category/:id`、`/tag/:id` | 分类 / 标签信息流 |
| `/thread/:id` | 主题详情，支持 `?floor=` |

「我的」各页共用标题与导航，账号默认打码。总结页包含统计信息、RSA 工具入口、身份管理和退出登录。`/me/identities` 重定向到 `/me`。未匹配路径显示 404 页面。

## 交互细节

- 主题卡片显示标题、摘要、板块、浏览 / 回复数与净投票；折叠或隐藏主题按阅读偏好展示提示，可单次“仍要查看”。
- 回复列表支持按楼层跳转、引用跳转、只看楼主、最早 / 最新 / 热门排序。
- 正文渲染 Markdown，禁用原始 HTML；`#123`、`#123!4` 与站内链接被转为应用内跳转，见 [05-links.md](05-links.md)。
- 设置页的过滤词上限 10 个，重复词不写入；自定义时间线板块与标签会强制关闭 `hide_in_timeline`。
- 发帖页按板块开放时段过滤可选板块；标题可选，标签最多 3 个。
- 身份切换调用 `SetActiveIdentity`；特殊身份或非正常状态的身份不允许启用 / 停用。

## PWA

`vite-plugin-pwa` 以 `registerType: 'prompt'` 注册 service worker，只在生产构建启用（`devOptions.enabled: false`）。`PwaStatus` 仅在 `import.meta.env.PROD` 下挂载。

预缓存匹配 `**/*.{js,css,html,png,svg,ico,woff2}`，导航回退到 `index.html`，并启用 `cleanupOutdatedCaches`。`runtimeCaching` 为空：RPC 与远程内容始终走网络，不做离线缓存。

更新检测：

- 注册成功后每小时检查一次；
- 浏览器恢复在线、页面重新可见时也会检查；
- 有更新时显示提示条，由用户选择“稍后”或“刷新更新”；
- 若当前有进行中的写操作（`queryClient.isMutating() > 0`），刷新按钮禁用并提示等操作完成，避免提交被中断；
- 离线时只显示离线提示，不阻止继续浏览已缓存页面。

manifest 的 `id`、`start_url`、`scope` 与图标路径都是根路径绝对地址，`display` 为 `standalone`，主题色 `#3867d6`，背景色 `#f7f7f8`。

## 分支与发版

- 日常开发、文档修改与联调在 `dev` 分支完成，不直接提交到 `main`。
- 合并到 `main` 触发生产部署，service worker 预缓存清单随之更新。
- 已安装的 PWA 在下次检查时发现新版本，由用户确认后刷新；未确认前继续使用旧缓存。
- 小改动先在 `dev` 累积，按发布需要合并，避免每次提交都让客户端走一遍更新提示。

## 构建与子路径

`apps/web/vite.config.ts` 未设置 `base`，所有静态资源与 manifest 路径按根目录生成。应用内链接通过 `import.meta.env.BASE_URL` 识别前缀，但仅设置 `BASE_URL` 不足以完成子路径部署：还需同步调整 Vite `base`、manifest 的 `start_url` / `scope` 与 `index.html` 中的图标路径。部署环境需把未知路径回退到 `index.html`，并提供 HTTPS 以启用 service worker。
