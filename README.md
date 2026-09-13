# 亦可赛艇 Web

基于原 App 协议分析实现的非官方 Treehole Web 客户端，使用 React、TypeScript 和 gRPC-Web。项目包含浏览器界面、类型化 API、协议定义及接口探测工具，通过现有代理访问原服务，不包含服务端实现。

## 原 App

亦可赛艇（Treehole）是面向上海交通大学社区的树洞应用，[原站](https://treehole.space/)将其介绍为“又一个交大树洞”。社区以主题和回复组织讨论，用户通过匿名身份发言。[原站使用指南](https://treehole.space/guide)说明，匿名身份用于前台展示，后台仍关联登录账号。

### 访问与下载

- [原站介绍与下载页](https://treehole.space/)
- [原网页版](https://web.treehole.space/)
- [Android APK：2.0.19（77）](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/com.dongyueweb.treehole_2.0.19_77_kvntfy.apk)

APK 直链取自原 App 使用的[公开更新信息](https://s3.jcloud.sjtu.edu.cn/9fd44bb76f604e8597acfcceada7cb83-tongqu/treehole/android/version.json)。截至 2026-09-13，该更新信息列出的 Android 版本为 `2.0.19`，构建号为 `77`；后续版本以更新信息为准。

### Android 基础信息

以下为原 Android `2.0.19（77）` 安装包的信息：

| 项目            | 内容                                       |
| --------------- | ------------------------------------------ |
| 应用名称        | 亦可赛艇；Expo 配置中的名称为 `Treehole`   |
| 包名            | `com.dongyueweb.treehole`                  |
| 应用版本        | `2.0.19`，versionCode `77`                 |
| 安装包大小      | 36,375,448 字节，约 34.7 MiB               |
| Android 要求    | minSdk `21`（Android 5.0），targetSdk `30` |
| 客户端框架      | React Native / Expo，Expo SDK `44.0.0`     |
| JavaScript 引擎 | Hermes，内置字节码格式版本为 `84`          |

## 功能

- 浏览时间线、热门主题、板块、标签和搜索结果，查看主题详情与引用回复。
- 创建主题、发送普通回复和引用回复，预览 Markdown 内容。
- 点赞、点踩、收藏、感谢，以及删除和举报内容。
- 查看通知与来源、跳转目标楼层、标记已读，保存主题订阅设置。
- 查看个人主题、回复和收藏，管理身份、个人设置与签到。
- 支持桌面和移动端布局，以及浅色、深色和跟随系统的主题模式。

## 本地运行

推荐使用 Node.js 24 和 npm。以下命令均在仓库根目录执行：

```bash
npm ci
npm run dev --workspace=@treehole/web
```

### 开发令牌

本地开发可以在根目录创建 `.env`，参考 [.env.example](.env.example) 填写自己的会话令牌：

```dotenv
TREEHOLE_TOKEN=your-session-token
```

配置后重新启动开发服务器。开发令牌优先于浏览器保存的会话；不需要自动登录时，移除该配置并重启。令牌会提供给开发页面使用，不应提交到版本库，也不应将带有个人令牌的开发服务器开放给他人。

生产构建不会注入 `TREEHOLE_TOKEN`，用户需要在页面登录。命令行探测工具从 shell 环境读取此变量，不会自动加载根目录 `.env`。

## 构建与预览

```bash
npm run build --workspace=@treehole/web
npm run preview --workspace=@treehole/web
```

Web 构建产物位于 `apps/web/dist/`。当前配置按站点根路径部署，静态托管服务需要将 `/thread/:id` 等前端路由回退到 `index.html`，以支持直接访问和刷新页面。`preview` 用于本地检查构建产物。
