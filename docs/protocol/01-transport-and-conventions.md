# 传输层与消息约定

本文档记录亦可赛艇（Treehole）线上 gRPC-Web 服务端的传输协议、帧格式、错误处理与 Protobuf 通用数据约定，不绑定特定客户端实现。

本组文档基于源码与既有抓包整理，未逐项在线实测服务端的边界行为，未经证实的服务端校验均按客户端当前约定记述。

## 一、逆向基线与服务入口

- **逆向基准**：基于官方 Android APK `2.0.19`（versionCode `77`）与原网页版接口行为逆向整理，接口定义收敛在 [treehole.proto](../../packages/proto/proto/treehole.proto)。
- **服务形态**：单一服务 `model.TreeHole`，仓库当前收录 **43 个一元（Unary）RPC**，无流式（Streaming）接口。完整方法清单与收录范围见 [02-rpc-inventory.md](02-rpc-inventory.md)。
- **线上入口**：所有 RPC 均通过同一代理地址以 HTTP `POST` 调用：

```text
POST https://proxy.treehole.qaq.ac.cn/model.TreeHole/<Method>
```

其中 `<Method>` 与 `.proto` 中的 `rpc` 名称严格一致（区分大小写）。

## 二、gRPC-Web 传输约定

仓库使用二进制 gRPC-Web（`application/grpc-web+proto`）。以下约定以该模式为准。

### 请求头

| Header | 取值 | 说明 |
| --- | --- | --- |
| `accept` | `application/grpc-web+proto` | 声明接收二进制 gRPC-Web 响应 |
| `content-type` | `application/grpc-web+proto` | 声明请求体为二进制 gRPC-Web 帧 |
| `x-grpc-web` | `1` | gRPC-Web 协议标识 |
| `x-user-agent` | `grpc-web-javascript/0.1` | 客户端标识 |
| `authorization` | `<token>` | 原始会话令牌字符串；未登录请求省略该头 |

`authorization` 按原文传递令牌，不添加 `Bearer ` 前缀。各方法的发送约定见 [RPC 清单](02-rpc-inventory.md)。

### 二进制分帧格式

每帧依次为 1 字节 `Flags`、4 字节 `Length` 和 `Length` 字节载荷。`EmptyRequest` 编码为空，仍发送 5 字节帧头。

- **Length**：4 字节大端序无符号整数（`uint32`），表示后续 `Payload` 的字节数。
- **请求体**：固定为单个未压缩数据帧，标志位为 `0x00`，载荷为 Protobuf 编码后的请求消息字节流。
- **响应体**：按序包含零或多个数据帧及 trailer 帧，解析规则如下：
  - `Flags & 0x80` 非零：**Trailer 帧**。载荷为文本格式，按行拆分，每行以首个 `:` 分为 `name: value`（键名大小写不敏感，忽略空行及无冒号行）。
  - `Flags & 0x80` 为零：**数据帧**。若响应拆分为多个数据帧，需按顺序拼接载荷后再执行 Protobuf 解码。
  - `Flags & 0x01` 非零表示压缩。当前二进制解析规则拒绝压缩帧。

## 三、状态码与错误处理

服务端通过 `grpc-status`（十进制整数）和 `grpc-message`（URL 编码文本）表达业务与协议结果：

1. **读取优先级**：优先从响应体中的 Trailer 帧读取 `grpc-status` 与 `grpc-message`；若 Trailer 缺失对应字段，再回退到 HTTP 响应头补齐。
2. **非 2xx 响应**：媒体类型为 `application/grpc-web+proto` 或 `application/grpc-web` 时仍解析帧。其他类型仅从 HTTP 头提取状态，缺少 `grpc-status` 时按 HTTP 错误处理。
3. **消息解码**：`grpc-message` 按百分号编码解码一次，解码失败时保留原文。
4. **成功条件**：必须同时满足 **HTTP 状态码为 `2xx`** 且 **`grpc-status === 0`**。

### 业务错误匹配

以下组合用于识别主题不存在，未覆盖其他错误响应。

| 场景 | `grpc-status` | 解码后 `grpc-message` |
| --- | ---: | --- |
| 主题不存在 | `2`（UNKNOWN） | `帖子不存在` |

## 四、Protobuf 数据类型约定

### 包装类型（可空标量与通用载荷）

以下消息均在 `model` 包内定义。标量包装消息与同名的 Protobuf 标准包装类型具有相同的线格式。

| 包装类型 | 内部字段 | 语义 |
| --- | --- | --- |
| `BoolValue` | `1: value` | 可空布尔值 |
| `UInt64Value` | `1: value` | 可空无符号 64 位整数 |
| `StringValue` | `1: value` | 可空字符串 |
| `Int32Value` | `1: value` | 可空 32 位整数 |
| `Timestamp` | `1: seconds`, `2: nanos` | 标准时间点 |
| `Any` | `1: type_url`, `2: value` | 多态载荷（如通知来源） |

- **读取规则**：先判断包装消息字段是否存在，再读取其 `value`。
- **写入规则**：包装消息缺失和包装消息存在但内部取默认值可区分。例如 `PutSubscribe` 用空的 `BoolValue` 消息 `{}` 表示显式关闭，内部 `value` 默认为 `false`。

### 64 位整数精度

实体 ID、计数与分页游标大量使用 `uint64` / `int64`。超出双精度浮点数的安全整数范围时，需以 64 位整数或十进制字符串无损保存。

### 时间表示

`Model` 的 `created_at`、`updated_at`、`deleted_at` 为 `Timestamp`，换算整毫秒为 `seconds * 1000 + trunc(nanos / 1_000_000)`。

`Thread.last_reply_at`（17）与 `Notification.last_update_at`（11）均为 `int64`，协议定义未标注单位。最新主题与通知分页分别将对应原值作为下一页 `last`，不经时间换算。通知时间按纳秒解释，整除 `1_000_000` 得毫秒。主题时间按数值量级区分秒、毫秒、微秒和纳秒，其中微秒转毫秒除以 `1_000`。

## 五、核心枚举总表

登录渠道相关枚举（`OAuthLoginChannel`、`LoginSource`、`WebSource`）详见 [03-auth-and-user.md](03-auth-and-user.md)，其余业务通用枚举如下：

| 枚举名 | 成员与数值 |
| --- | --- |
| `Sort` | `SORTASC = 0`、`SORTDESC = 1`、`SORTPOPULAR = 2` |
| `LoadDirection` | `LOADDIRECTIONDOWN = 0`、`LOADDIRECTIONUP = 1` |
| `RateType` | `RATETYPENORMAL = 0`、`RATETYPEHATE = -1`、`RATETYPELIKE = 1` |
| `ThreadStatus` | `THREADSTATUSNORMAL = 0`、`THREADSTATUSHIDE = 1`、`THREADSTATUSCOLLAPSED = 2` |
| `PostStatus` | `POSTSTATUSNORMAL = 0`、`POSTSTATUSCOLLAPSED = 1`、`POSTSTATUSKILLED = 2`、`POSTSTATUSHIDE = 3` |
| `ReportTarget` | `REPORTTARGETTHREAD = 0`、`REPORTTARGETPOST = 1` |
| `ReportType` | `REPORTTYPENORMAL = 0`、`REPORTTYPEPOLITICS = 1`、`REPORTTYPEPORN = 2`、`REPORTTYPECONTACT = 3`、`REPORTTYPEABUSE = 4`、`REPORTTYPEKY = 5` |
| `IdentityStatus` | `IDENTITYSTATUSNORMAL = 0`、`IDENTITYSTATUSDELETED = 1`、`IDENTITYSTATUSBANNED = 2` |
| `IdentityType` | `IDENTITYTYPENORMAL = 0`、`IDENTITYTYPEADMIN = 1` |
| `UserStatus` | `USERSTATUSNORMAL = 0`、`USERSTATUSREADONLY = 1`、`USERSTATUSBANNED = 2` |
| `UserRole` | `USERROLENORMAL = 0`、`USERROLEADMIN = 1`、`USERROLESUPERADMIN = 2` |
| `NotificationType` | `THREADREPLIED = 0`、`POSTREPLIED = 1`、`SYSTEM = 2` |
