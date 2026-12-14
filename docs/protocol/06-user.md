# 用户与身份

## 用户资料

`GetProfile(EmptyRequest) → User`：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 创建 / 更新时间 |
| 2 | `account` | 账号 |
| 3 | `identities` | 身份列表 |
| 4 | `status` | 用户状态 |
| 5 | `role` | 角色 |
| 6 | `setting` | 设置 |
| 7 | `fish` | 鱼干 |
| 8 | `stat` | 统计 |

个人页展示注册时间、账号状态、角色、鱼干余额、获赞数、获赞赏数等；身份列表按创建时间倒序排列。

`UserFish.fish_count` 与 `FishResponse.fish_count` 是 `double`，视图层保留数值，不做整数截断。

## 身份

### 列出与切换

身份来自 `User.identities`。每个身份包含 `id`、`code`、`status`、`type` 等字段。

`SetActiveIdentity(IDRequest { id }) → User` 切换当前身份，响应是更新后的完整用户对象。客户端用响应整体替换资料缓存，并失效：

- 身份额度；
- 信息流与个人主题；
- 主题回复；
- 我的回帖；
- 主题身份候选。

原因是发帖身份变化会影响列表中展示的身份名与可写状态。

切换前检查：

- 必须存在有效身份 ID，且不能是当前身份；
- 状态必须是 `IDENTITYSTATUSNORMAL`。

### 创建

`GetCreateIdentityQuota(EmptyRequest) → QuotaResponse`：

| 字段 | 说明 |
| --- | --- |
| `monthly_remain` | 本月剩余额度 |
| `remain` | 总剩余额度 |

`CreateIdentity(EmptyRequest) → User` 创建一个新身份，响应同样是完整用户对象。成功后替换资料、失效额度与相关列表。

界面在额度不足时禁用创建按钮；额度以服务端返回为准，不在客户端自行扣减。

### 停用

`DisableIdentity(IDRequest { id }) → User` 停用一个身份，客户端只传身份 ID，成功后整体替换资料缓存。

停用前检查：身份 ID 有效、不是当前活跃身份、类型不是特殊身份、状态为 `IDENTITYSTATUSNORMAL`。协议没有对应的启用 RPC，Web 也不提供恢复已停用身份的入口；被停用的身份只能继续保留在列表中。

## 签到

`CheckIn(EmptyRequest) → FishResponse`：

```text
FishResponse { double fish_count = 1; }
```

客户端在签到后通过 `GetProfile` 读取当前余额，供「我的」页面和右下角的签到提示使用。提示可手动关闭，5 秒后自动消失。

侧栏和「我的」共享签到状态。客户端暂将 HTTP 200 下的 gRPC 状态码 2、6、9 视为重复签到，实际重复签到响应尚未确认。签到成功或判定重复时记录当天日期，并禁用两个入口。网络错误、超时等其他失败不写入日期，用户可手动重试。

## 设置

`UpdateSetting(Setting) → Setting`。`Setting` 字段：

| 字段号 | 字段 | 说明 |
| ---: | --- | --- |
| 1 | `model` | 服务端字段，不回写 |
| 2 | `user_id` | 服务端字段，不回写 |
| 3 | `filtered_words` | JSON 字符串数组 |
| 4 | `filtered_tag_ids` | JSON 字符串数组 |
| 5 | `inactive_read` | 是否弱化已读 |
| 6 | `hide_bad_posts` | 是否隐藏低质量回帖 |
| 7 | `hide_bad_threads` | 是否隐藏低质量主题 |
| 8 | `enable_push_notifications` | 推送开关 |
| 9 | `enable_utilities` | 工具开关 |
| 10 | `filtered_category_ids` | JSON 字符串数组 |

Web 的设置页只操作 3–7 与 10 号字段中实际展示的部分：

- 过滤词最多 10 个，重复词忽略；
- 过滤板块与标签使用严格 JSON 整数数组，保留字符串形式以避免大整数精度问题；
- 自定义时间线的板块 / 标签会强制关闭 `hide_in_timeline`，且该开关在界面上禁用；
- 保存时只把发生变化的字段合并到一份新拉取的资料上，再提交完整的 `Setting`；因为 `UpdateSetting` 是整对象替换，直接提交局部对象会把未修改字段写成默认值。

保存成功后用响应补丁资料，再刷新资料与信息流。设置页提供手动重新拉取。

`enable_push_notifications` 与 `enable_utilities` 在当前 Web 界面没有对应开关，读取时保留原值，保存时不被覆盖。

## 处罚与统计

proto 定义了：

- `GetPunishments(EmptyRequest) → PunishmentsResponse`
- `GetUserStats(EmptyRequest) → UserStatsResponse`

当前 Web 均未调用。个人页的统计直接使用 `User.stat` 与 `User.fish`，不请求独立统计接口。`GetSiteConfig` 同样已封装但未使用。

## 与上游 App 的差异

上游个人页会展示处罚记录与更细的统计，因此调用 `GetPunishments`、`GetUserStats`；Web 未提供这些入口。上游在保存设置时可能整对象覆盖，Web 采用“最新资料 + 变更字段”的合并方式，理由见 [05-write.md](05-write.md)。
