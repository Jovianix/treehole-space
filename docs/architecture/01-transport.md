# 传输层

`@treehole/transport` 实现 gRPC-Web 一元调用，不依赖官方 grpc-web 运行时。浏览器与 Node 共用同一份代码，网络请求通过可注入的 `fetch` 完成。

## 请求

```text
POST {host}/model.TreeHole/{Method}
```

`GrpcWebTransport` 构造时对 `host` 做 `trim()` 并去掉结尾斜杠；方法名缺省补 `/`，且必须以 `/model.TreeHole/` 开头，否则直接抛错。这样可以把错误的方法路径挡在发请求之前。

请求头固定为：

| 头 | 值 |
| --- | --- |
| `accept` | `application/grpc-web+proto` |
| `content-type` | `application/grpc-web+proto` |
| `x-grpc-web` | `1` |
| `x-user-agent` | `grpc-web-javascript/0.1` |
| `authorization` | 会话令牌原文，未登录时省略 |

`authorization` 不带 `Bearer ` 前缀，服务端按原始令牌读取。`options.metadata` 可追加或覆盖任意头。

请求体是单个数据帧：1 字节标志位 `0x00`，随后 4 字节大端无符号长度，再跟 Protobuf 编码后的消息。长度按字节数写入，超过 `uint32` 上限时抛 `GrpcWebProtocolError`。

## 响应解析

响应体按帧循环解析。每帧同样是 5 字节头：

- 标志位 `0x80` 表示 trailer 帧，其余位按数据帧处理。
- 标志位 `0x01` 表示压缩，当前实现不支持压缩帧，遇到即抛 `GrpcWebProtocolError`。
- 头或载荷不完整时同样抛协议错误。

所有数据帧的载荷按顺序拼接后交给 Protobuf 解码。trailer 帧的载荷按文本解析，每行以第一个 `:` 分隔为 `name: value`，名称转小写；空行与没有冒号的行被忽略。

`grpc-status` 与 `grpc-message` 的取值顺序是：先取 trailer 块，缺失时再用 HTTP 响应头补齐。trailer 优先，避免代理改写响应头造成状态不一致。

`grpc-message` 做一次 `decodeURIComponent`，解码失败则保留原字符串。`grpc-status` 必须是纯数字且为安全整数，否则抛 `GrpcWebProtocolError`。

成功条件是 HTTP 状态为 2xx 且 `grpc-status` 为 `0`；任一不满足都抛 `GrpcWebError`。错误对象携带 `code`（gRPC 状态码）、`grpcMessage`、`httpStatus` 与 `trailers`，Web 层据此区分业务错误。

有一处特殊分支：HTTP 非 2xx 且 content-type 不是 gRPC-Web 时，如果响应头已经带 `grpc-status`，仍按空响应体走正常解析，以兼容用非 200 状态承载 gRPC 错误的代理。

## 超时与取消

默认超时 15 秒，可由构造参数 `defaultTimeoutMs` 或单次调用的 `timeoutMs` 覆盖。超时与外部 `AbortSignal` 都汇总到内部 `AbortController`；触发后抛 `GrpcWebError`，`httpStatus` 为 `0`，用于和真实 HTTP 状态区分。

网络层异常（DNS、CORS、断网）同样包装为 `httpStatus: 0` 的 `GrpcWebError`，消息保留原始错误文本。

## 与官方运行时的差异

实现只覆盖一元调用，不支持流式 RPC、压缩帧与自定义二进制 metadata。官方 grpc-web 客户端会处理的能力中，本仓库只需要一元请求与文本 trailer，因此没有引入完整运行时。
