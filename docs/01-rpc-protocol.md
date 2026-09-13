# App 通信通用协议

本文记录 Android App 2.0.19（versionCode 77）调用 TreeHole 服务时的通用通信约定，包括请求地址、认证 metadata、gRPC-Web 封装、响应状态和 Protobuf 编码。客户端配置与序列化规则来自静态分析，报文示例来自已观察到的请求；具体业务字段和页面流程由各模块文档说明。

## 协议概览

App 使用 gRPC-Web 调用 `model.TreeHole` 服务。已恢复的方法描述均为 unary RPC，即一次调用发送一个请求消息，成功时取得一个响应消息。响应消息之后还可能包含状态 trailer，不能把多个传输帧理解为多个业务响应。

| 项目 | App 使用的约定 |
| --- | --- |
| 默认服务地址 | `https://proxy.treehole.qaq.ac.cn` |
| HTTP 方法 | `POST` |
| RPC 路径 | `/model.TreeHole/<MethodName>`，方法名区分大小写 |
| 调用形式 | unary gRPC-Web |
| 请求消息 | 按对应 RPC 的 Protobuf 请求类型序列化 |
| 客户端传输模式 | 固定设置为 `text`，将 gRPC-Web 二进制帧进行 Base64 编码 |
| 请求 Content-Type | `application/grpc-web-text` |
| 已观察到的响应 Content-Type | `application/grpc-web-text+proto` |

例如，`Ping` 的完整请求地址为 `https://proxy.treehole.qaq.ac.cn/model.TreeHole/Ping`。服务根路径的普通 GET 响应不能用于判断这个 RPC 是否可用。

底层通信库还包含 `application/grpc-web+proto` 二进制模式分支，但该 App 的服务客户端选择的是文本模式。`text` 表示对帧做 Base64 编码，内部消息仍为 Protobuf。已有 `Ping` 连接使用 HTTP/2；HTTP 版本不改变这里的 gRPC-Web 消息格式。gRPC-Web 本身不依赖 HTTP/2 专有帧机制。[gRPC-Web 协议说明](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-WEB.md)

## 请求头与认证

### 通用请求头

App 的通信库设置以下请求头。表中大小写用于展示，实际 HTTP 请求中的字段名可能为小写。

| Header | 值 | 用途 |
| --- | --- | --- |
| `Content-Type` | `application/grpc-web-text` | 声明请求体为 Base64 编码的 gRPC-Web 帧 |
| `Accept` | `application/grpc-web-text` | 请求文本模式响应 |
| `X-Grpc-Web` | `1` | gRPC-Web 客户端标记 |
| `X-User-Agent` | `grpc-web-javascript/0.1` | gRPC-Web 库标识 |
| `authorization` | 登录返回的原始 token | 登录态调用的认证信息 |

未带 `+proto` 后缀的请求在此 App 中仍使用 Protobuf 序列化。实际 `Ping` 请求另有底层 HTTP 库产生的 `User-Agent: okhttp/4.9.2`；这是观察到的客户端标识，尚无证据表明服务端要求固定使用这一版本字符串。

### Token 的传递

App 设置 token 后，通过 interceptor 将其写入每次请求的 metadata；metadata 最终成为 HTTP 请求头。写入形式为：

```http
authorization: <原始 token>
```

原客户端不添加 `Bearer ` 前缀，也不将 token 放入业务 Protobuf 字段。页面调用时传入空 metadata 对象，仍会经过 interceptor 补入认证信息，因此不能从空对象推断请求匿名。token 的获取和登录状态管理见[登录认证模块](02-authentication.md)。

已观察到 `Ping` 不带认证也能成功。相同匿名条件下，`GetSiteConfig`、`GetAllCategories`、`GetBrowsableTags` 返回 HTTP 200，但 gRPC 状态为 `3`，消息为 `missing metadata`。这些结果只确认相应方法的已观察行为，不能推导全部接口的匿名访问权限。

## gRPC-Web 消息封装

### 二进制帧

每个帧由固定 5 字节头部和指定长度的 payload 构成。请求先生成 Protobuf payload，再封装帧，最后按 App 的文本模式进行 Base64 编码。

| 字节偏移 | 长度 | 内容 |
| --- | ---: | --- |
| 0 | 1 字节 | flags，区分数据与 trailer，并标识压缩状态 |
| 1–4 | 4 字节 | payload 长度，无符号大端整数 |
| 5 起 | 由长度字段指定 | Protobuf 数据或 trailer 文本 |

已有样本使用 `0x00` 表示未压缩的数据帧，`0x80` 表示未压缩的 trailer 帧。trailer 的 payload 为状态键值文本，应单独解析；它不是 Protobuf 消息。flags 的最高位（`0x80`）区分数据与 trailer，最低位（`0x01`）标记消息压缩；压缩标记为 1 的样本尚未覆盖。[gRPC-Web 帧定义](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-WEB.md#protocol-differences-vs-grpc-over-http2)

一个空 Protobuf 消息的数据帧如下，其中长度为 0，但帧本身占 5 字节：

```text
00 00 00 00 00
```

这也是 `EmptyRequest` 的请求封装。将 HTTP body 留空、发送 `{}`，或只发送裸 Protobuf，都与该报文不同。

### 文本模式与分段 Base64

文本模式在二进制帧外增加 Base64 编码。上面的空消息帧对应 ASCII 文本 `AAAAAAA=`。响应可能由多个分别编码、各自带 padding 的片段拼接而成；一次 Base64 解码若在首个 padding 处结束，就会遗漏后续内容。

处理响应时，应先连续解码所有 Base64 片段，再根据 5 字节帧头拆分数据和 trailer。Base64 片段边界、HTTP 数据块边界与 gRPC-Web 帧边界不能假定总是重合。[文本流编码规则](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-WEB.md#protocol-differences-vs-grpc-over-http2)

### Ping 的完整封装示例

下面摘录一次匿名 `Ping` 的请求，省略连接相关头：

```http
POST /model.TreeHole/Ping
Content-Type: application/grpc-web-text
Accept: application/grpc-web-text
X-Grpc-Web: 1
X-User-Agent: grpc-web-javascript/0.1

AAAAAAA=
```

响应 HTTP 状态为 200，`Content-Type` 为 `application/grpc-web-text+proto`，body 原文为：

```text
AAAAAAA=gAAAAB5ncnBjLXN0YXR1czowDQpncnBjLW1lc3NhZ2U6DQo=
```

该响应的两段 Base64 分别解码为以下帧：

| 顺序 | 帧头 | payload | 含义 |
| --- | --- | --- | --- |
| 1 | `00 00 00 00 00` | 0 字节 | 空的 `EmptyRequest` 响应消息 |
| 2 | `80 00 00 00 1e` | 30 字节 | gRPC 状态 trailer |

第二帧的 payload 如下，示例中的 `\r\n` 表示实际的 CRLF 字节：

```text
grpc-status:0\r\ngrpc-message:\r\n
```

该响应没有在 HTTP 响应头中给出 gRPC 状态；成功状态位于 body 内的第二帧。因此只保留首段 Base64，虽然能得到空响应消息，却会丢失判断调用成功所需的状态。

## 响应状态与错误

### 状态的承载位置

App 已有观察覆盖两种状态形式：正常响应通过 body 中的 trailer 报告状态；部分立即失败的请求将状态放在 HTTP 响应头中，body 为空。客户端通信实现同时处理这两个位置。

| 已观察场景 | HTTP 状态 | gRPC 状态位置与内容 | 响应消息 |
| --- | --- | --- | --- |
| 匿名 `Ping` 成功 | 200 | body trailer：`grpc-status:0` | 空消息 |
| 一次签到成功 | 200 | body trailer：`grpc-status:0` | `FishResponse` |
| 重复签到 | 200 | 响应头：`grpc-status:2`；消息解码后为“今天已经签过到了” | body 为空，没有 `FishResponse` |
| 查询本人刚删除的主题 | 200 | 响应头：`grpc-status:2`；消息解码后为“帖子不存在” | body 为空，没有 Thread 或 body trailer |

`grpc-status` 为 `0` 表示 RPC 成功，非零表示错误。不能把错误响应缺少业务消息解释为“返回了所有字段均为默认值的成功对象”，例如把重复签到解释为成功获得 0 奖励。

`grpc-message` 是状态说明，可能使用 UTF-8 百分号编码。用于展示时应按该编码解码；它不采用表单的 `+` 转空格规则。此状态编码与 gRPC 通用约定一致。[gRPC 响应状态定义](https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-HTTP2.md#responses)

### 成功判定

一次调用的处理顺序是：取得 HTTP 响应，按 Content-Type 恢复帧，读取 gRPC 状态，再按该方法声明的响应类型解释数据消息。数据消息可先被接收，但业务成功应在取得最终状态后确认。

HTTP 错误、连接失败、帧不完整、无法解码或缺少有效终态，都不能仅凭 HTTP 200 或局部 payload 当作业务成功。对于成功返回空消息的方法，空数据帧是合法消息；它与没有任何消息的失败响应不同。各业务错误的含义和界面反馈由相应模块说明。

## Protobuf 通用编码

### 字段编号、类型与消息边界

数据帧的 payload 由该 RPC 对应的 Protobuf 消息组成。客户端方法描述指定请求和响应类型，报文本身不携带 JavaScript 属性名或字段名。字段标记按 `(field_number << 3) | wire_type` 编码；字段号相同也必须结合消息类型解释。

| wire type | 常见字段类型 | payload 编码 |
| ---: | --- | --- |
| 0 | `int32`、`int64`、`uint32`、`uint64`、`bool`、枚举 | varint |
| 1 | `double`、`fixed64` | 8 字节，小端 |
| 2 | `string`、`bytes`、嵌套消息、packed repeated | varint 长度前缀及内容 |

字符串内容使用 UTF-8。Protobuf 内部的长度前缀为 varint，与外层 gRPC-Web 的 4 字节大端长度不同。解析器需要按字段号读取，不能依赖字段固定顺序；App 的生成类会跳过不认识的字段。[Protobuf 编码说明](https://protobuf.dev/programming-guides/encoding/)

文档中的对象表示只用于说明字段和值。例如 `Thread{model:{id}}` 表示嵌套消息结构，不是可以直接提交的 JSON 请求。

### 64 位整数与枚举

App 的时间游标字段存在以 JavaScript string 读写 `int64` 的实现。例如 `ThreadsQueryRequest.last` 使用 `readInt64String` / `writeInt64String`，在线路上仍是 varint 整数，不能因为客户端值为字符串而改用 Protobuf `string` 编码。

ID 和游标应使用能保留 64 位整数精度的表示。部分原客户端 ID 使用 JavaScript number，不代表协议值域限制在 number 的安全整数范围内。时间戳、偏移量和楼层的含义由业务字段决定，不能仅根据 `last` 这个名称统一换算。

枚举发送其整数值。App 的 `RateType` 包含 `-1`，因此不能把所有枚举当作无符号数，也不能用 `sint32` 的 ZigZag 编码替换枚举编码。[有符号整数编码](https://protobuf.dev/programming-guides/encoding/#signed-ints)

### 默认值与字段存在性

对于不单独记录存在性的普通标量，生成类会省略默认值，例如整数 0、false 和空字符串。空 repeated 列表也不输出对应字段。仅从解码对象里看到默认值，不能判断发送方是否显式设置过该值。

嵌套消息则保留“存在或缺失”的区别。App 广泛使用 `google.protobuf.BoolValue`、`UInt64Value`、`Int32Value` 和 `StringValue` 等 wrapper；它们都是内部 field 1 为 `value` 的消息，不能直接替换为外层同字段号的标量。[字段存在性说明](https://protobuf.dev/programming-guides/field_presence/)

以 `Setting` 的 field 5 `BoolValue inactive_read` 为例，下列是该字段在 Protobuf payload 中的编码，不含 gRPC-Web 帧头：

| 取值 | 字段编码 | 解释 |
| --- | --- | --- |
| wrapper 缺失 | 不输出 field 5 | 没有这个嵌套消息 |
| wrapper 存在，value 为 false | `2a 00` | 外层 field 5 存在，内部 false 默认值被省略 |
| wrapper 存在，value 为 true | `2a 02 08 01` | 内部 field 1 为 true |

已有设置请求及读回结果能够区分缺失与 false。是否保留、清空或覆盖某项配置属于接口语义，不能从 Protobuf 的默认值规则推导出“遗漏字段就保持不变”。

### 列表与内嵌 JSON

App 同时使用 repeated 标量、repeated 消息和 string 内嵌 JSON，三者的编码不同。例如 `ThreadsQueryRequest.tag_ids` 以 packed repeated uint64 写入，生成类读取时兼容 packed 和逐项形式；主题的 `tags` 则是 repeated `Tag` 消息。

`Setting.filtered_words`、`filtered_tag_ids`、`filtered_category_ids` 是 Protobuf string，字符串内容才是 JSON 数组。例如清空列表发送字符串 `"[]"`，不能改成 Protobuf repeated 字段，也不能省略 JSON 这一层。具体更新规则见[用户模块](06-user.md)。

## 通用消息结构

实体的公共元数据使用 `Model`。主键通常位于实体内的 `model.id`，不是实体自身的 field 1 标量。

| Model 字段号 | 字段 | 类型 |
| ---: | --- | --- |
| 1 | `id` | `uint64` |
| 2 | `created_at` | `google.protobuf.Timestamp` |
| 3 | `updated_at` | `google.protobuf.Timestamp` |
| 4 | `deleted_at` | `google.protobuf.Timestamp` |

`deleted_at` 这一字段的存在不单独证明删除接口的服务端实现方式。实体是否需要携带 `model`、是否允许只传 ID，由各接口的请求构造与实际行为决定。

| 公共类型 | 消息结构与使用方式 |
| --- | --- |
| `EmptyRequest` | 无业务字段；既可用作空请求，也被部分方法用作空响应 |
| `google.protobuf.Timestamp` | field 1 `int64 seconds`、field 2 `int32 nanos`，表示 UTC Epoch 秒数及纳秒部分 |
| `google.protobuf.Any` | field 1 `string type_url`、field 2 `bytes value`；内嵌内容需根据实际类型再解码 |

这些类型仍按 Protobuf 二进制消息传输；`Timestamp` 的 JSON 时间字符串和 `Any` 的 JSON 展开形式不适用于这里的线路编码。[Protobuf 公共类型定义](https://protobuf.dev/reference/protobuf/google.protobuf/)

## 适用边界

文本传输配置、原始 token header、方法与消息类型绑定已由 App 静态实现确认；空消息、分段 Base64、body trailer 和响应头错误均有实际报文记录。本文内嵌的 `Ping` 示例仅用于说明传输与状态格式，不代表其他方法允许匿名访问。

已有样本未覆盖消息级压缩、二进制请求模式的服务端接受情况，以及各业务接口的超时、自动重试或幂等规则。通信库含有某项能力，不等于 App 的业务调用已经启用；这些行为不能作为已确认的通用服务约定。
