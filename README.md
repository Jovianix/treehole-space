# 亦可赛艇 Web（treehole-space）

上海交通大学社区树洞「亦可赛艇（Treehole）」的服务端协议逆向文档与第三方 Web / PWA 客户端。

原客户端开发者已停止维护，官方网页版与 iOS 客户端均已失效，目前仅 Android 侧仍可侧载旧版 APK。本项目基于对官方 Android APK 2.0.19（77）与原站点的逆向分析，还原了服务端 gRPC-Web 协议，并重写了纯前端客户端。客户端直连官方代理，可直接部署至任意静态托管平台。

## 仓库内容

本仓库包含两部分产出，既可作为完整的 Web 客户端自部署使用，也可单独复用协议定义与客户端包：

- **逆向协议与 SDK（`packages/*`、`docs/protocol/`）**：[treehole.proto](packages/proto/proto/treehole.proto)（收录 43 个一元 RPC，SDK 封装 42 个）、无外部运行时依赖的 gRPC-Web 传输层、类型化 API 封装与命令行联调探针，可供开发其他第三方客户端或脚本参考。
- **第三方 Web / PWA 客户端（`apps/web/`、`docs/client/`）**：基于 React 19 + Vite + Tailwind CSS 4 重写，支持桌面端、移动端浏览器及 iOS / Android 主屏幕安装。接入 36 个 RPC，支持论坛浏览、发帖、回复与互动，并内置站内链接接管、`#编号` 快捷跳转与兼容社区约定的本地 RSA 加解密工具。

## 目录结构

```text
treehole-space/
├── apps/
│   └── web/            # React 19 + Vite 前端（PWA 入口）
├── packages/
│   ├── proto/          # .proto 接口定义与 pbjs / pbts 生成的静态模块
│   ├── transport/      # gRPC-Web 二进制分帧、trailer 解析与错误封装
│   ├── treehole-api/   # RPC 客户端封装、参数规范化与视图模型
│   └── auth/           # 命令行会话令牌环境变量读取与校验
├── tools/
│   └── probe/          # 命令行联调探针，直接验证线上接口
└── docs/
    ├── protocol/       # 【核心】逆向结论、服务端 gRPC-Web 接口与业务规则
    └── client/         # 本仓库客户端复现实现与架构说明
```

使用 npm workspaces 管理，要求 Node.js `>= 20`。

## 文档导航

文档按用途分为两部分，排查接口先看 `docs/protocol/`，改动或阅读本仓库代码先看 `docs/client/`。

### 逆向与服务端协议（与前端实现无关）

| 文档 | 内容 |
| --- | --- |
| [docs/protocol/01-transport-and-conventions.md](docs/protocol/01-transport-and-conventions.md) | 逆向基线、代理地址、gRPC-Web 分帧与 Header/Trailer 约定、包装类型、64 位整数与时间表示、枚举总表 |
| [docs/protocol/02-rpc-inventory.md](docs/protocol/02-rpc-inventory.md) | 43 个一元 RPC 清单、请求/响应类型、鉴权头发送约定与接口范围 |
| [docs/protocol/03-auth-and-user.md](docs/protocol/03-auth-and-user.md) | 邮箱验证码登录与令牌格式、用户资料、身份管理、签到、设置项与序列化格式、通知与订阅 |
| [docs/protocol/04-forum-and-write.md](docs/protocol/04-forum-and-write.md) | 信息流游标语义、搜索、主题与回复字段、楼层定位、发帖/回帖/删帖/举报与互动规则 |

### 客户端复现实现（本仓库代码压缩文档）

| 文档 | 内容 |
| --- | --- |
| [docs/client/01-packages-and-sdk.md](docs/client/01-packages-and-sdk.md) | `.proto` 生成流程、传输层超时与错误处理、API 封装默认参数、视图归一与 Web 端 RPC 覆盖差异 |
| [docs/client/02-web-state.md](docs/client/02-web-state.md) | TanStack Query 键工厂、分页终止条件、非乐观缓存补丁、Zustand Cookie 会话、开发令牌、自动签到与草稿 |
| [docs/client/03-ui-and-pwa.md](docs/client/03-ui-and-pwa.md) | 响应式布局、Tailwind 4 语义主题、页面路由表、Workbox 预缓存与写操作防中断更新、子路径部署涉及的路径 |
| [docs/client/04-links-and-rsa.md](docs/client/04-links-and-rsa.md) | 站内域名与路由白名单、Markdown 渲染与 `#123` 门户解析、内置 `jsencrypt`（PKCS#1 v1.5）工具与正文密文识别 |

## 本地开发

```bash
npm install
npm run dev --workspace=@treehole/web
```

开发服务器默认通过 [apps/web/src/config.ts](apps/web/src/config.ts) 中的 `TREEHOLE_HOST` 访问官方代理，使用交大邮箱前缀 + 邮件验证码登录（也支持直接粘贴已有令牌）。

- **跳过本地登录页**：可参考 [.env.example](.env.example) 在根目录创建 `.env` 并配置 `TREEHOLE_TOKEN`。`vite serve` 会将其注入为 `__TREEHOLE_DEV_TOKEN__`，生产构建将该常量设为空字符串。
- **修改 `.proto` 后重新生成代码**：生成产物已提交至仓库，修改 `packages/proto/proto/treehole.proto` 后需执行：
  ```bash
  npm run generate --workspace=@treehole/proto
  ```

### 测试与联调探针

```bash
npm test              # 各 workspace 的 Vitest 单元测试
npm run typecheck     # TypeScript 类型检查
npm run lint          # ESLint 检查
npm run format:check  # 代码格式检查
```

`tools/probe` 的 `session status` 只检查环境变量。`ping`、`core smoke` 和 `personal smoke` 请求线上代理，后两者读取 `TREEHOLE_TOKEN`。`auth request-code` 会请求发送邮件，`interaction smoke` 会尝试修改赞踩、收藏与活跃身份。

```bash
npm run probe -- ping
npm run probe -- auth request-code --login-source web
npm run probe -- session status
# 以下命令使用已导出的 TREEHOLE_TOKEN
npm run probe -- core smoke
npm run probe -- personal smoke
npm run probe -- interaction smoke
```

## 自部署指南

本项目为纯静态前端，构建产物位于 `apps/web/dist`，可部署到 Cloudflare Pages、Vercel、Netlify 或自建 Nginx 等任意静态站点服务：

```bash
npm run build
npm run preview --workspace=@treehole/web  # 本地预览构建产物
```

部署需满足以下条件：

1. **根路径部署**：默认按站点根路径 `/` 生成静态资源与 PWA manifest。如需部署到子路径，需同步修改 Vite `base`、路由基路径、manifest 与图标路径，详见 [docs/client/03-ui-and-pwa.md](docs/client/03-ui-and-pwa.md)。
2. **SPA 路由回退**：服务端需将未知路径回退至 `index.html`（与 Workbox `navigateFallback` 一致），否则刷新主题详情等深层路由会返回 404。
3. **关键文件禁强缓存**：建议为 `index.html`、`sw.js`、`manifest.webmanifest` 配置 `Cache-Control: no-cache`，避免已安装的 PWA 卡在旧版缓存清单。
4. **HTTPS**：Service Worker 与 PWA 安装依赖 HTTPS 环境。

## 逆向参考来源

本项目为社区第三方实现，与原开发者无隶属关系，所有线上接口行为以当前服务端为准。逆向分析与协议核对参考了以下上游资源：

- 原站主页：https://treehole.space/
- 原网页版：https://web.treehole.space/
- Android APK 2.0.19（77）：[com.dongyueweb.treehole_2.0.19_77_kvntfy.apk](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/com.dongyueweb.treehole_2.0.19_77_kvntfy.apk)
- Android 版本元数据：[version.json](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/version.json)
