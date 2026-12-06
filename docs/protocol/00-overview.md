# 协议总览

## 服务

```proto
service TreeHole {
  // 43 个一元 RPC
}
```

所有调用走同一条路径：

```text
POST https://proxy.treehole.qaq.ac.cn/model.TreeHole/<Method>
```

Web 端使用二进制 gRPC-Web（`application/grpc-web+proto`），详见 [../architecture/01-transport.md](../architecture/01-transport.md)。服务名固定为 `model.TreeHole`，方法名与 `.proto` 中的 `rpc` 名称一致。

## 消息约定

- 请求与响应都是单个 Protobuf 消息，没有流式接口。
- 可空标量使用包装消息（`BoolValue` 等），字段存在即表示“已设置”，与 proto3 默认值区分。
- 时间使用 `Timestamp { seconds, nanos }`，或直接使用 `int64` 微秒时间戳；两者在仓库中并存，读取时按字段类型分别处理。
- ID 在传输层是 `uint64` / `int64`，在视图层统一为十进制字符串。
- 枚举值使用 proto 中的全大写名称，生成模块中以 `model.<Enum>.<NAME>` 访问。

常用枚举：

| 枚举 | 值 |
| --- | --- |
| `Sort` | `SORTASC = 0`、`SORTDESC = 1`、`SORTPOPULAR = 2` |
| `LoadDirection` | `DOWN = 0`、`UP = 1` |
| `RateType` | `HATE = -1`、`NORMAL = 0`、`LIKE = 1` |
| `ThreadStatus` | `NORMAL = 0`、`HIDE = 1`、`COLLAPSED = 2` |
| `PostStatus` | `NORMAL = 0`、`COLLAPSED = 1`、`KILLED = 2`、`HIDE = 3` |
| `ReportTarget` | `THREAD = 0`、`POST = 1` |
| `ReportType` | `NORMAL = 0`、`POLITICS = 1`、`PORN = 2`、`CONTACT = 3`、`ABUSE = 4`、`KY = 5` |
| `NotificationType` | `THREADREPLIED = 0`、`POSTREPLIED = 1`、`SYSTEM = 2` |
| `IdentityStatus` | `IDENTITYSTATUSNORMAL = 0`、`IDENTITYSTATUSDELETED = 1`、`IDENTITYSTATUSBANNED = 2` |
| `IdentityType` | `IDENTITYTYPENORMAL = 0`、`IDENTITYTYPEADMIN = 1` |

## 时间字段

视图层对时间做两类归一：

- `last_reply_at` 等 `int64` 字段按微秒解释，除以 `1_000_000` 得到毫秒。
- `Timestamp` 包装按 `seconds * 1000 + nanos / 1e6` 转成 ISO 字符串。

`normalizers.ts` 中还有一处数量级启发式：数值 ≥ 1e17 视为纳秒、≥ 1e14 视为微秒、≥ 1e11 视为毫秒，否则视为秒。它用于来源不一致且字段没有明确单位的时间值，正常路径优先使用字段定义。

## 错误

服务端错误通过 `grpc-status` 与 `grpc-message` 返回。Web 端把非 0 状态包装为 `GrpcWebError`，并保留 HTTP 状态与 trailer。已知的精确匹配只有主题不存在：

```text
code === 2 且 grpc-message 解码后为“帖子不存在”
```

其他错误只展示服务端消息，不做语义推断。

## 与上游 App 的差异

上游 Android App 的部分实现使用 gRPC-Web 文本模式（Base64 编码帧），Web 端固定使用二进制模式。两者请求头与状态处理一致，差异只在帧载荷编码。

上游还定义了 `GetUserParticipateThreads` 等方法，当前 `.proto` 未收录；`GetThreadPosts` 在 proto 中存在但客户端未封装。完整覆盖情况见 [01-rpc-coverage.md](01-rpc-coverage.md)。
