# 基础包与 SDK 封装

本文档说明仓库中 `packages/*` 四个解耦包的实现职责、代码生成流程、错误处理、视图模型归一与 RPC 覆盖范围。`apps/web` 与 `tools/probe` 共用协议、传输与 API 包；底层的 gRPC-Web 线协议与完整 RPC 字段定义见 [../protocol/01-transport-and-conventions.md](../protocol/01-transport-and-conventions.md) 和 [../protocol/02-rpc-inventory.md](../protocol/02-rpc-inventory.md)。

## 一、Workspace 分层

| 目录 | 包名 | 核心职责 |
| --- | --- | --- |
| `packages/proto` | `@treehole/proto` | 维护唯一 `.proto` 定义及 `pbjs`/`pbts` 生成的静态编解码模块 |
| `packages/transport` | `@treehole/transport` | 零运行时依赖的 gRPC-Web 一元传输层，跨浏览器与 Node 复用 |
| `packages/treehole-api` | `@treehole/api` | `TreeHoleClient` 类型化 RPC 封装、64 位整数校验与 `normalizers.ts` 视图归一 |
| `packages/auth` | `@treehole/auth` | 为命令行探针读取、检查 `TREEHOLE_TOKEN` |

`@treehole/probe` 直接依赖四个包。`@treehole/web` 和 `@treehole/api` 均不依赖 `@treehole/auth`。API 的 [index.ts](../../packages/treehole-api/src/index.ts) 只重导出 `client.ts` 和 `normalizers.ts`。

## 二、Proto 代码生成（`packages/proto`）

- **源文件**：`packages/proto/proto/treehole.proto`，包含 `service TreeHole` 及全部消息与枚举定义。
- **生成产物**：`packages/proto/src/generated/treehole.js` 与 `.d.ts`，导出 `model` 命名空间。产物已提交至 Git 仓库，克隆后无需先生成即可直接运行。
- **生成机制**：脚本 `packages/proto/scripts/generate.mjs` 解析仓库根 `node_modules/.bin` 下的 `pbjs` 与 `pbts`，以 `static-module`、`es6` 模式输出代码；该包的 `build` 脚本本身即执行生成。

修改 `.proto` 后重新生成：

```bash
npm run generate --workspace=@treehole/proto
```

## 三、传输层封装（`packages/transport`）

`@treehole/transport` 手写实现 gRPC-Web 二进制一元调用，未引入官方 `grpc-web` 运行时，网络层通过可注入的 `fetch` 实现浏览器与 Node 同构。

### 初始化与请求约束

- `GrpcWebTransport` 构造时对 `host` 执行 `trim()` 并去除末尾斜杠。
- 调用方法名缺省自动补前导 `/`，且强制校验必须以 `/model.TreeHole/` 开头，非法路径在发请求前直接抛错。
- 支持通过单次调用的 `options.metadata` 追加或覆盖任意请求头。

### 超时、取消与错误类型

- **超时控制**：默认超时 `15_000 ms`，可通过构造参数 `defaultTimeoutMs` 或单次调用参数 `timeoutMs` 覆盖。内部超时与外部传入的 `AbortSignal` 统一汇聚到内部 `AbortController`。
- **错误分级**：
  - `GrpcWebProtocolError`：帧/协议解析异常，覆盖请求体超 `uint32` 长度上限、响应遇到压缩帧（标志位 `0x01`）、帧头或载荷不完整、`grpc-status` 非纯数字或非安全整数等情况。
  - `GrpcWebError`：HTTP 非 2xx、gRPC 状态非零或缺失时抛出，按响应携带 `code`、`grpcMessage`、`httpStatus` 和 `trailers`。网络异常的 `httpStatus` 为 `0`，`AbortError` 统一提示超时或取消。
- **实现边界**：仅覆盖本项目所需的一元调用与文本 trailer，刻意不实现流式 RPC、压缩帧解压和自定义二进制 metadata。

## 四、API 客户端与视图归一（`packages/treehole-api`）

### 1. `TreeHoleClient` 与返回结构

[TreeHoleClient](../../packages/treehole-api/src/client.ts) 构造时接收 `transport` 与可选的会话令牌。`call()` 不区分方法，单次调用的 `token` 优先于实例默认值。传输层仅在令牌非空时添加 `authorization`，随后合并 `metadata`。每次调用先编码请求，交 `transport.unary()` 执行，再解码响应并返回统一结构：

```ts
interface RpcResult<T> {
  readonly response: T;
  readonly transport: UnaryResult; // 含 httpStatus、grpcStatus、trailers
}
```

业务代码通常只消费 `response`，保留 `transport` 是为了方便探针等调用方读取完整状态与 trailer。传输层抛出的 `GrpcWebError` 不做二次包装，原样透传给上层（如 Web 层通过 `code === 2` 且 `grpcMessage === '帖子不存在'` 识别主题不存在）。

### 2. 64 位整数与包装类型编码

- **整数入参校验**：使用 `Int64Input` 的 ID 和游标等参数接受 `number | string | bigint | Long`：
  - `number` 须为安全整数，无符号字段额外要求非负；
  - `string` 去掉首尾空白后须为十进制整数文本，无符号字段不接受负号；
  - 合法的 `number` 原样返回，其他输入经 `BigInt` 检查有符号或无符号 64 位范围后转为 `Long`，越界抛 `RangeError`。
- **包装类型写入**：仅对调用方显式传入的字段构造包装消息（`BoolValue`、`UInt64Value` 等），未传则保持字段缺失。

### 3. 客户端默认参数约定

以下列出 `TreeHoleClient` 的默认值和编码方式。

| 客户端方法 | 默认行为与封装细节 |
| --- | --- |
| `requestEmailCode` / `loginWithEmailCode` | 两者默认 `source = LOGINSOURCEWEB`，仅登录请求编码 `webSource`，默认 `WEBSOURCEPRODSERVER`。可用 `EmailLoginOptions` 覆盖 |
| `getLatestThreads` / `getUserThreads` / `getUserFavThreads` | `sort = SORTDESC` |
| `getHottestThreads` | `sort = SORTPOPULAR` |
| `getAllTags` | `all = true`（发帖页调用时显式传 `all: false`） |
| `getThreadPostsEx` | 默认显式编码 `sort = SORTASC` 和 `direction = LOADDIRECTIONDOWN` |
| `searchThreads` | 接受字符串或查询对象，关键词去除首尾空白后不能为空，按需编码 `pageSize`、`offset` |
| `putReport` | 主题举报省略 `target`（依赖 proto 默认 `REPORTTARGETTHREAD = 0`） |
| `putNotificationRead` | 编码时强制将 `hasRead` 置为 `true`，不要求调用方先改原对象 |
| `putSubscribe` | 布尔值为 `false` 时仍编码空包装消息 `{}`，以向服务端表达显式关闭 |
| `updateSetting` | 仅复制 `Setting` 的 3–10 号字段，主动剥离 `model`、`user_id` 等服务端字段 |

### 4. 视图模型归一（`normalizers.ts`）

`normalizers.ts` 将原始 Protobuf 响应转换为供前端直接消费的视图类型，核心规则如下：

- **ID 与计数**：`int64ToString()` 将缺失值转为 `"0"`。仅主题 ID、回帖 ID 和回帖所属主题 ID 通过 `entityId()` 将零值进一步转为空字符串。
- **时间与游标**：[normalizers.ts](../../packages/treehole-api/src/normalizers.ts) 用 `seconds * 1_000 + Math.trunc(nanos / 1_000_000)` 将 `Timestamp` 转为整毫秒再输出 ISO 字符串。`lastReplyAt` 和 `lastUpdateAt` 均保留原始十进制字符串作为分页游标。
  - `normalizeNotification()` 另生成 `updatedAt`。`notificationUpdatedAt()` 按纳秒执行 `BigInt(String(value)) / 1_000_000n` 后转为毫秒数。[现有测试](../../packages/treehole-api/src/normalizers.test.ts) 用 `1700000000000000000` 验证此路径。
  - [ThreadListCard](../../apps/web/src/features/forum/forum-components.tsx) 展示最后活动时间时才调用 `epochTimeToIso()`。按绝对值从大到小判断，`>= 1e17` 按纳秒除以 `1_000_000`，`>= 1e14` 按微秒除以 `1_000`，`>= 1e11` 按毫秒原样使用，其余按秒乘 `1_000`。缺失、零或转换失败用 `createdAt`。`.proto` 未给这两个 `int64` 指定单位。
- **实体展示字段**：
  - `Thread` 视图层以 `identity?.code || identityCode` 作为展示身份名，`lastReplyAt` 保留十进制字符串，`status` 保留原始枚举交由 UI 映射。
  - `UserFish.fish_count` 与 `FishResponse.fish_count` 保持 `double` 数值，不做整数截断。
  - `normalizePost()` 从 `post.threadId` 和可选的 `post.thread?.title` 提取主题 ID 与标题，供个人回帖页直接跳转到原楼层。

## 五、邮箱校验与命令行令牌

`@treehole/auth` 的 [env-token.ts](../../packages/auth/src/env-token.ts) 导出 `TREEHOLE_TOKEN_ENV`、`readTreeHoleToken()` 与 `requireTreeHoleToken()`。`readTreeHoleToken()` 读取令牌并去除首尾空白，缺失或全空白时返回 `undefined`，`requireTreeHoleToken()` 在这种情况下抛错。

`@treehole/api` 在 `client.ts` 中定义并导出以下函数，发请求前完成输入规范化，校验不通过直接抛出 `Error`，不产生网络请求：

- **`normalizeSjtuAccount()`**：去除首尾空白，接受完整交大邮箱 `x@sjtu.edu.cn`（域名大小写不敏感）或纯前缀 `x`；规范化后结果不能为空，且不能包含 `@` 或空白字符。
- **`normalizeVerificationCode()`**：去除首尾空白，严格校验为 6 位数字。

## 六、RPC 覆盖差异与扩展维护

### 覆盖现状（43 / 42 / 36）

`treehole.proto` 共定义 **43** 个 RPC，`TreeHoleClient` 封装了其中 **42** 个，按 `apps/web/src` 非测试文件中的实际 SDK 调用去重，Web 接入 **36** 个。

**命名规则**：客户端方法名默认采用对应 RPC 名称的小驼峰形式（如 `GetProfile` → `getProfile`），仅认证接口采用语义化命名：
- `GetOAuthConfig` → `requestEmailCode`
- `OAuthLogin` → `loginWithEmailCode`

**Web 端未接入的 7 个 RPC**：

| RPC | 封装状态 | 当前调用情况 |
| --- | --- | --- |
| `GetThreadPosts` | proto 有，客户端未封装 | 分页已统一使用支持双向楼层游标的 `GetThreadPostsEx`，未调用旧接口 |
| `GetPost` | 已封装（`getPost`） | 引用回复取已加载回帖的 ID 与楼层 |
| `GetThreadUserIdentities` | 已封装（`getThreadUserIdentities`） | 编辑器读取 `GetProfile` 的身份列表 |
| `Ping` | 已封装（`ping`） | 仅用于命令行探针 `tools/probe` 的连通性检查 |
| `GetSiteConfig` | 已封装（`getSiteConfig`） | 当前 Web 界面不依赖服务端站点级配置 |
| `GetPunishments` | 已封装（`getPunishments`） | 个人中心未提供处罚记录入口 |
| `GetUserStats` | 已封装（`getUserStats`） | 个人中心统计直接读取 `User.stat` 与 `User.fish`，无需额外请求 |

### 新增或扩展 RPC 的改动顺序

新增 RPC 时按以下顺序同步修改，已有定义或封装可跳过对应步骤：

1. 在 `packages/proto/proto/treehole.proto` 中补充消息与 `rpc` 定义；
2. 运行 `npm run generate --workspace=@treehole/proto` 更新静态模块；
3. 在 `packages/treehole-api/src/client.ts` 的 `TreeHoleClient` 中补充方法，明确默认参数与 64 位整数转换；
4. 若供 Web 使用，在 `normalizers.ts` 中补充视图类型并在前端 `forum-keys.ts` 中定义查询键；
5. 同步更新 [../protocol/02-rpc-inventory.md](../protocol/02-rpc-inventory.md) 与本文档的覆盖计数。
