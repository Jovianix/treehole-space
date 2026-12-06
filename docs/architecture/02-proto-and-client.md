# proto 与客户端封装

## 包结构

- `packages/proto/proto/treehole.proto`：唯一的接口定义，包含 `service TreeHole`、全部消息与枚举。
- `packages/proto/src/generated/treehole.js` / `.d.ts`：由 pbjs、pbts 生成的静态模块，导出 `model` 命名空间。
- `packages/treehole-api/src/client.ts`：`TreeHoleClient`，把每个 RPC 包装成有类型的异步方法。
- `packages/treehole-api/src/normalizers.ts`：把 Protobuf 消息转换为 Web 使用的视图类型。

生成命令：

```bash
npm run generate --workspace=@treehole/proto
```

脚本 `packages/proto/scripts/generate.mjs` 在仓库根 `node_modules/.bin` 下解析 `pbjs` 与 `pbts`，以 `static-module`、`es6` 模式输出 JavaScript，再由 `pbts` 生成声明文件。生成物已提交；`packages/proto` 的 `build` 脚本本身也是执行生成。

## 包装类型

上游为避免 proto3 标量默认值无法区分“未设置”，对许多字段使用消息包装：

| 类型 | 字段 | 语义 |
| --- | --- | --- |
| `BoolValue` | 1 `value` | 布尔值 |
| `UInt64Value` | 1 `value` | 无符号 64 位整数 |
| `StringValue` | 1 `value` | 字符串 |
| `Int32Value` | 1 `value` | 32 位整数 |
| `Timestamp` | 1 `seconds`、2 `nanos` | 时间点 |
| `Any` | 1 `type_url`、2 `value` | 通用载荷 |

因此客户端在读取可空字段时先看包装消息是否存在，再取 `value`；写入时也只对显式传入的字段构造包装，未传则保持消息缺失。`normalizers.ts` 中的 `entityId()` 把缺失或值为 `0` 的 ID 统一转成空字符串，视图层因此不需要区分 `undefined` 与 `0`。

## 整数精度

Protobuf 的 `int64` / `uint64` 在 JavaScript 中不能安全地用 `number` 表示。客户端接受 `number | string | bigint | Long`：

- `number` 必须是安全整数；无符号字段还要求非负。
- `string` 必须是纯十进制整数文本。
- 统一转换为 `Long` 后写入消息，范围按有符号 / 无符号 64 位校验，越界抛 `RangeError`。

视图层的 ID 一律输出字符串，时间字段同样输出字符串或 ISO 文本，避免在 UI 中丢精度。

## 客户端方法

`TreeHoleClient` 构造参数为 transport 与可选的默认令牌。每次调用先编码请求，再交给 `transport.unary()`，最后解码响应，返回：

```ts
interface RpcResult<T> {
  response: T;
  transport: UnaryResult; // 含 httpStatus、grpcStatus、trailers
}
```

保留 `transport` 是为了让调用方在需要时读取状态码与 trailer；业务代码通常只用 `response`。

客户端对部分参数设了默认值，这些默认值属于客户端约定，不是 proto 默认值：

| 方法 | 默认行为 |
| --- | --- |
| `getLatestThreads` | `sort = SORTDESC` |
| `getHottestThreads` | `sort = SORTPOPULAR` |
| `getUserThreads` / `getUserFavThreads` | `sort = SORTDESC` |
| `getAllTags` | `all = true`；发帖页显式传 `all: false` |
| `getThreadPostsEx` | `sort = SORTASC`，`direction` 不传时由服务端按默认值处理 |
| `putReport` | 主题举报省略 `target`（proto 默认 `THREAD = 0`） |
| `putNotificationRead` | 强制 `hasRead = true`，不接受调用方传入 |
| `putSubscribe` | 布尔参数为 `false` 时仍编码包装消息 `{}`，以表达“显式关闭” |

`updateSetting` 只复制 `Setting` 的 3–10 号字段（显示与过滤相关设置），不会回写 `model`、`user_id` 等服务端字段。

## 账号与验证码规范化

`normalizeSjtuAccount()`：去除首尾空白，接受 `x@sjtu.edu.cn`（域名大小写不敏感）或纯前缀 `x`；结果不能为空、不能含 `@` 或空白。

`normalizeVerificationCode()`：去除首尾空白，必须正好六位数字。

两处校验都在发请求前完成，失败直接抛 `Error`，不会产生网络调用。

## 错误传播

传输层抛出的 `GrpcWebError` 不包装、不改写，直接传到调用方。Web 层通过 `code` 与 `grpcMessage` 判断具体业务错误，例如主题不存在对应 `code === 2` 且消息为“帖子不存在”。`RpcResult.transport` 在成功路径上同样可用，便于探针输出完整的 HTTP / gRPC 状态。
