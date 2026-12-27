# 认证、用户与通知协议

本文按 [treehole.proto](../../packages/proto/proto/treehole.proto) 记录消息结构和请求约定。鉴权头的发送方式见 [RPC 清单](02-rpc-inventory.md)。

## 一、登录与认证

邮箱验证码流程先用 `GetOAuthConfig` 请求验证码，再用 `OAuthLogin` 换取令牌。两次请求均省略 `authorization`，`account` 传交大邮箱前缀，`channel` 取 `LOGINWITHSJTUMAIL`。

| 枚举 | 成员与数值 |
| --- | --- |
| `OAuthLoginChannel` | `LOGINWITHJACCOUNT = 0`、`LOGINWITHSJTUMAIL = 1` |
| `LoginSource` | `LOGINSOURCEIOS = 0`、`LOGINSOURCEANDROID = 1`、`LOGINSOURCEWEB = 2` |
| `WebSource` | `WEBSOURCELOCALHOST = 0`、`WEBSOURCEDEVSERVER = 1`、`WEBSOURCEPRODSERVER = 2` |

### 1. 请求邮件验证码

`GetOAuthConfig(OAuthConfigRequest) → OAuthConfigResponse`

| 字段号 | OAuthConfigRequest | OAuthConfigResponse |
| ---: | --- | --- |
| 1 | `OAuthLoginChannel channel` | `string authorize_url` |
| 2 | `LoginSource source` | `string client_id` |
| 3 | `string account` | `repeated string scopes` |

### 2. 验证码登录

`OAuthLogin(OAuthLoginRequest) → OAuthLoginResponse`

| 字段号 | OAuthLoginRequest | 邮箱登录取值 |
| ---: | --- | --- |
| 1 | `string code` | 6 位数字验证码 |
| 2 | `OAuthLoginChannel channel` | `LOGINWITHSJTUMAIL` |
| 3 | `LoginSource source` | Web 请求取 `LOGINSOURCEWEB` |
| 4 | `WebSource web_source` | Web 请求默认取 `WEBSOURCEPRODSERVER` |
| 5 | `string account` | 与验证码请求相同的邮箱前缀 |

### 3. 令牌使用

`OAuthLoginResponse` 仅有 `string token = 1`。后续请求以 `authorization: <token>` 传递原始非空令牌，不加 `Bearer ` 前缀。当前定义没有续期 RPC。

## 二、用户资料与扩展查询

### 1. 获取当前用户资料：`GetProfile`

`GetProfile(EmptyRequest) → User`

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 实体元信息（含注册/更新时间） |
| 2 | `account` | 账号标识 |
| 3 | `identities` | 返回的身份列表 |
| 4 | `status` | 用户账号状态 |
| 5 | `role` | 用户角色 |
| 6 | `setting` | 用户偏好与屏蔽设置（`Setting`） |
| 7 | `fish` | 鱼干信息（`UserFish`） |
| 8 | `stat` | 基础统计信息（获赞数、获赞赏数等） |

**精度注意**：`UserFish.fish_count` 与签到返回的 `FishResponse.fish_count` 均为 `double` 类型，可能存在小数，读取与展示时不应做整数截断。

### 2. 处罚记录与详细统计（已收录接口）

`.proto` 还定义了两个只读用户接口。

- `GetPunishments(EmptyRequest) → PunishmentsResponse`：查询账号处罚记录。
- `GetUserStats(EmptyRequest) → UserStatsResponse`：查询比 `User.stat` 更细粒度的用户统计。

## 三、匿名身份管理

`User.identities` 为 `repeated Identity`。`Identity` 包含 `1 model`（ID 在 `model.id`）、`2 user_id`、`3 code`、`4 status`、`5 type`、`6 is_active`、`7 remark`、`8 is_special`。切换、创建、停用均返回 `User`。

### 1. 切换当前身份：`SetActiveIdentity`

- **签名**：`SetActiveIdentity(IDRequest) → User`
- 请求在 `IDRequest.id`（`uint64`，字段 1）中指定目标身份。

### 2. 查询创建额度：`GetCreateIdentityQuota`

- **签名**：`GetCreateIdentityQuota(EmptyRequest) → QuotaResponse`

| 字段 | 说明 |
| --- | --- |
| `monthly_remain` | 本月剩余可创建身份数 |
| `remain` | 账号总剩余可创建身份数 |

### 3. 创建新身份：`CreateIdentity`

- **签名**：`CreateIdentity(EmptyRequest) → User`
- 创建前按 `monthly_remain` 与 `remain` 判断额度，两者均为 `uint64`。

### 4. 停用身份：`DisableIdentity`

- **签名**：`DisableIdentity(Identity) → User`
- 请求只填 `Identity.model.id`。`is_special` 与 `type` 为独立字段。当前 RPC 清单没有重新启用接口。停用能否恢复、身份是否仍列在 `User.identities` 中及服务端的资格校验规则均未确认。

## 四、每日签到

- **签名**：`CheckIn(EmptyRequest) → FishResponse`

```proto
message FishResponse {
  double fish_count = 1;
}
```

客户端按 UTC+8 自然日处理签到。`FishResponse.fish_count` 按本次奖励解读，余额另取 `GetProfile` 的 `User.fish.fish_count`。HTTP 200 且 `grpc-status` 为 `2`、`6` 或 `9` 时按重复签到处理，不匹配特定 `grpc-message`。

## 五、用户设置

- **签名**：`UpdateSetting(Setting) → Setting`

`Setting` 消息字段定义：

| 字段号 | 字段 | 类型 / 格式说明 |
| ---: | --- | --- |
| 1 | `model` | `Model`，提交时省略 |
| 2 | `user_id` | `uint64`，提交时省略 |
| 3 | `filtered_words` | `string`，JSON 字符串数组，如 `["剧透","广告"]` |
| 4 | `filtered_tag_ids` | `string`，JSON 非负整数数组，如 `[1,2]` |
| 5 | `inactive_read` | `BoolValue`，已读主题标记偏好 |
| 6 | `hide_bad_posts` | `BoolValue`，过滤低评分回帖 |
| 7 | `hide_bad_threads` | `BoolValue`，过滤低评分主题 |
| 8 | `enable_push_notifications` | `BoolValue`，推送通知 |
| 9 | `enable_utilities` | `BoolValue`，是否启用工具 |
| 10 | `filtered_category_ids` | `string`，JSON 非负整数数组，如 `[3,4]` |

### 提交约定

按整对象替换准备请求，将变更合入最新 `User.setting`，只取字段 3–10 编码，保留未改动的值。两个 ID 列表的数字不加引号，`["1","2"]` 不符合当前读写格式。屏蔽词 10 个的上限来自客户端校验，`.proto` 未定义数量限制。

## 六、通知与主题订阅

当前定义通过一元 RPC 读取未读数和通知列表。

### 1. 未读计数：`GetUnreadNotificationCount`

- **签名**：`GetUnreadNotificationCount(EmptyRequest) → CountReply`

```proto
message CountReply {
  uint64 count = 1;
}
```

> 一条 `Notification` 可能聚合了多个回复事件（见下方 `count` 字段），将单条通知标为已读后，未读总数减少量未必为 1，应始终以本接口返回值为准。

### 2. 通知列表：`GetAllNotifications`

- **签名**：`GetAllNotifications(NotificationQueryRequest) → NotificationResponse`

请求 `NotificationQueryRequest`：

| 字段号 | 字段 | 类型 | 说明 |
| ---: | --- | --- | --- |
| 1 | `last` | `int64` | 分页游标；首页传 `0`（或不传），后续传上一页最后一条的 `last_update_at` |
| 2 | `page_size` | `uint64` | 每页条数 |
| 3 | `only_unread` | `bool` | 是否仅返回未读通知 |
| 4 | `type` | `NotificationType` | 请求可省略，枚举默认值为 `THREADREPLIED` |

响应 `NotificationResponse` 仅包含 `repeated Notification notifications = 1`，不返回总数与下一页令牌。

`Notification` 消息字段：

| 字段号 | 字段 | 类型 / 说明 |
| ---: | --- | --- |
| 1 | `model` | 实体元信息 |
| 2 | `user_id` | 接收者用户 ID |
| 3 | `type` | `THREADREPLIED` / `POSTREPLIED` / `SYSTEM` |
| 4 | `source_id` | 来源实体 ID，`UInt64Value` |
| 5 | `source` | `Any`，按下表解析 |
| 6 | `message` | 通知文本 |
| 7 | `count` | 聚合事件数量 |
| 8 | `has_read` | 是否已读 |
| 9 | `user` | 关联用户 `User` |
| 10 | `target_id` | `UInt64Value`，在 `POSTREPLIED` 中按目标楼层解释（`0` 或缺失表示无具体楼层定位） |
| 11 | `last_update_at` | 最后更新时间，`int64` 整数时间戳，兼作下一页 `last` 游标 |

`Any.type_url` 按 `/` 分割取末段，无分隔符时取整个字符串，不限定前缀。通知类型和消息名同时匹配时，按下表解码 `Any.value`。缺少载荷、类型不符或解码失败均归为未知来源。

| `Notification.type` | `type_url` 末段 | `value` 解码类型 |
| --- | --- | --- |
| `THREADREPLIED` | `model.Thread` | `Thread` |
| `POSTREPLIED` | `model.Post` | `Post` |
| `SYSTEM` | `model.SystemMessage` | `SystemMessage`，含 `title`、`body`、`from_thread`、`from_post` |

### 3. 标记已读：`PutNotificationRead` / `PutAllNotificationRead`

- **单条已读**：`PutNotificationRead(Notification) → EmptyRequest`。以原 `Notification` 为基础，将 `has_read` 置为 `true`。
- **全部已读**：`PutAllNotificationRead(EmptyRequest) → EmptyRequest`。

### 4. 主题订阅：`GetSubscribe` / `PutSubscribe`

- **读取订阅**：`GetSubscribe(Subscribe) → Subscribe`（请求只填 `thread_id`）。
- **保存订阅**：`PutSubscribe(Subscribe) → Subscribe`（请求填写 `thread_id`、`subscribe_mention`、`subscribe_post`）。

`Subscribe` 消息字段：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 实体元信息 |
| 2 | `user_id` | 用户 ID |
| 3 | `subscribe_mention` | 我的回帖被回复时通知，`BoolValue` |
| 4 | `subscribe_post` | 主题有新跟帖时通知，`BoolValue` |
| 5 | `thread_id` | 主题 ID |
| 6 | `user` | 用户详情 |
| 7 | `thread` | 主题详情 |

**显式关闭规则**：两个订阅字段均为 `BoolValue`。开启编码为 `{ value: true }`，关闭编码为 `{}`，缺失包装消息表示未提供值。省略字段是否保留原值未确认。
