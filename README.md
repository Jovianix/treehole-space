# 亦可赛艇 Web

treehole.space（亦可赛艇）论坛的第三方 Web 客户端，以 PWA 形式同时服务桌面浏览器、移动浏览器和可安装到主屏幕的 iOS / Android 环境。前端直接以 gRPC-Web 调用官方后端，不经过自建服务端。

## 核心特性

- **gRPC-Web 直连**：手写二进制分帧与状态解析，请求发往 `POST /model.TreeHole/<Method>`，content-type 为 `application/grpc-web+proto`，认证令牌原样放在 `authorization` 头。
- **RPC 覆盖**：`packages/proto/proto/treehole.proto` 定义 43 个 RPC，`@treehole/api` 封装 42 个，Web 实际调用 38 个。未接入的方法与原因见 [docs/protocol/01-rpc-coverage.md](docs/protocol/01-rpc-coverage.md)。
- **完整论坛流程**：时间线、热门、板块 / 标签筛选、主题详情与楼中楼、发主题 / 回帖、引用回复、点赞 / 点踩 / 收藏 / 赞赏、举报、删除、通知与订阅、身份管理、签到、设置。
- **链接接管**：站内已知域名与站内路由在应用内跳转；链接生成与识别会带上 `BASE_URL` 前缀，正文中的 `#123`、`#123!4` 与主题链接被解析为站内跳转。
- **本地 RSA 工具**：内置基于 `jsencrypt` 的密钥生成、导入、加密、解密，并可对帖子正文中被识别的密文直接解密。私钥只保存在浏览器 `localStorage`。
- **PWA 更新**：Workbox 预缓存静态资源，新版本以提示方式让用户择时刷新；更新期间若有进行中的写操作会推迟刷新。

## 目录结构

```text
treehole-space/
├── apps/
│   └── web/                 React 19 + Vite 前端（PWA 入口）
├── packages/
│   ├── proto/               .proto 定义与 pbjs / pbts 生成的静态模块
│   ├── transport/           gRPC-Web 分帧、状态解析与错误类型
│   ├── treehole-api/        RPC 封装、参数规范化、视图模型
│   └── auth/                账号与验证码相关的纯函数
├── tools/
│   └── probe/               命令行探针，用于联调与回归验证
└── docs/                    架构与协议文档
```

npm workspaces 管理，Node 要求 `>=20`。

## 快速开始

```bash
npm install
npm run dev --workspace=@treehole/web
```

开发服务器默认监听 Vite 端口，通过 `apps/web/src/config.ts` 中的 `TREEHOLE_HOST` 访问官方代理。登录使用交大邮箱前缀 + 邮件验证码，也可直接粘贴已有令牌。

`packages/proto` 的生成文件已提交到仓库；修改 `.proto` 后需要重新生成：

```bash
npm run generate --workspace=@treehole/proto
```

## 测试与检查

```bash
npm test            # 各 workspace 的 vitest
npm run typecheck   # 各 workspace 的 tsc --noEmit
npm run lint        # 根目录 eslint
npm run format:check
```

联调探针直接调用线上接口，需要令牌的操作通过环境变量传入：

```bash
npm run probe -- ping
npm run probe -- auth request-code --login-source web
npm run probe -- session status
TREEHOLE_TOKEN=<token> npm run probe -- core smoke
TREEHOLE_TOKEN=<token> npm run probe -- personal smoke
TREEHOLE_TOKEN=<token> npm run probe -- interaction smoke
```

## 环境变量

根目录 `.env.example` 只声明 `TREEHOLE_TOKEN`，供 CLI 与探针从 shell 环境读取。Web 开发服务器还会读取仓库根目录的 `.env`：`apps/web/vite.config.ts` 仅在 `command === 'serve'` 时把 `TREEHOLE_TOKEN` 注入为 `__TREEHOLE_DEV_TOKEN__`，用于跳过登录页。生产构建不会包含该变量。

浏览器端访问的接口地址写死在 `apps/web/src/config.ts`，不通过环境变量覆盖。

## 构建与部署

```bash
npm run build
npm run preview --workspace=@treehole/web
```

构建产物位于 `apps/web/dist`，可部署到任意静态站点。部署要求：

- 所有路径按站点根目录生成。`apps/web/vite.config.ts` 没有设置 `base`，PWA manifest、图标与 service worker 均使用绝对路径。若需部署到子路径，必须同时补齐 Vite `base`、manifest 的 `start_url` / `scope` 与 `index.html` 中的图标路径；仅设置 `BASE_URL` 只能让应用内链接与路由识别前缀，不足以完成子路径部署。
- 服务端需把未知路径回退到 `index.html`（Workbox 也以 `index.html` 作为 `navigateFallback`），否则刷新深层路由会 404。
- 需要 HTTPS，PWA 安装与 service worker 才能生效。

### 分支与发版约定

- 日常开发、文档改动和联调都在 `dev` 分支进行，不直接改动 `main`。
- 合并到 `main` 触发生产部署，同时更新 PWA 缓存。客户端会在下次访问时提示新版本，用户确认后刷新。
- 小改动先积累在 `dev`，合并节奏按发布需要控制，避免每次提交都让已安装的 PWA 走一次更新流程。

## 文档

- [docs/README.md](docs/README.md)：文档索引与阅读顺序。
- 架构与开发：[传输层](docs/architecture/01-transport.md)、[proto 与客户端](docs/architecture/02-proto-and-client.md)、[前端状态与缓存](docs/architecture/03-web-state.md)、[UI 与 PWA](docs/architecture/04-ui-and-pwa.md)、[链接接管](docs/architecture/05-links.md)、[RSA 工具](docs/architecture/06-rsa-tool.md)。
- 协议与业务：[协议总览](docs/protocol/00-overview.md)、[RPC 覆盖](docs/protocol/01-rpc-coverage.md)、[登录与会话](docs/protocol/02-auth.md)、[信息流与搜索](docs/protocol/03-feed-and-search.md)、[主题与回复](docs/protocol/04-thread.md)、[写入与互动](docs/protocol/05-write.md)、[用户与身份](docs/protocol/06-user.md)、[通知与订阅](docs/protocol/07-notifications.md)。

## 上游背景

亦可赛艇（Treehole）是面向上海交通大学社区的树洞应用，以主题和回复组织讨论，用户通过匿名身份发言。本项目为第三方客户端，与官方无隶属关系；接口行为以官方后端为准。

- [原站介绍与下载页](https://treehole.space/)
- [原网页版](https://web.treehole.space/)
- [Android APK 2.0.19（77）](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/com.dongyueweb.treehole_2.0.19_77_kvntfy.apk)
- [Android 版本信息](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/version.json)

文档中标注为“上游 App”的内容，指的就是上述 Android 客户端；保留这些对照仅用于排查兼容性差异。
