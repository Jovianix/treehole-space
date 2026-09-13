# 登录认证模块

本文记录 Android App 2.0.19（versionCode 77）的邮箱验证码认证，包括页面输入、请求字段、token 获取和登录状态管理。邮箱验证码登录已有完整的成功请求记录；输入限制、异常处理、登录态恢复和退出逻辑由 App 静态实现补充。

目前有邮箱验证码和 jAccount OAuth 两类登录流程。App 只实现邮箱验证码登录；网页端的 jAccount 静态流程与登录入口受阻的观察见[网页端补充与 App 差异](ex-web.md)。两类流程共用带有 `OAuth` 名称的消息和 RPC，方法名称本身不代表邮箱登录需要浏览器授权跳转。

## 流程与接口

邮箱认证分为两步：先提交邮箱账号申请验证码，再提交同一账号与邮件中的验证码换取 token。获得 token 后，App 还会读取个人信息和基础业务配置，完成后才将界面状态设为已登录。

| 阶段 | RPC | 请求类型 | 响应类型 | 本流程中的作用 |
| --- | --- | --- | --- | --- |
| 申请验证码 | `GetOAuthConfig` | `OAuthConfigRequest` | `OAuthConfigResponse` | 提交邮箱账号，成功后进入验证码输入页 |
| 提交验证码 | `OAuthLogin` | `OAuthLoginRequest` | `OAuthLoginResponse` | 提交账号与验证码，取得 token |
| 获取个人信息 | `GetProfile` | `EmptyRequest` | `User` | 使用新 token 取得当前用户资料 |

这些方法均通过 `POST /model.TreeHole/<MethodName>` 调用。请求头、gRPC-Web 帧、Base64 和 Protobuf 编码规则见[App 通信通用协议](01-rpc-protocol.md)。下文示例展示解码后的逻辑字段，不是直接发送的 JSON 或 HTTP body。

成功样本中，`GetOAuthConfig` 和 `OAuthLogin` 均未携带 `authorization`，两次 RPC 的最终 `grpc-status` 均为 `0`。后续 `GetProfile` 携带登录返回的 token，并成功取得用户资料。

## 邮箱输入与验证码申请

### 邮箱账号的含义

页面在“电子邮箱”输入框右侧固定展示 `@sjtu.edu.cn`，用户输入的是邮箱前缀。App 将输入框的字符串直接放入 `account`，不会在构造请求时拼接域名；成功样本中的两次认证请求也都只包含同一个邮箱前缀。

例如，界面表达的地址为 `example@sjtu.edu.cn` 时，发送的 `account` 为 `"example"`。这里的账号仅为示例。

页面只检查账号字符串是否非空，未实现格式校验、首尾空白清理或大小写转换。完整邮箱地址、含空格账号等输入是否被服务端接受，尚未验证；界面的输入约定是邮箱前缀。

### GetOAuthConfig 请求

点击箭头按钮后，App 设置加载状态并发送 `OAuthConfigRequest`。加载期间按钮禁用。

| 字段号 | 字段 | Protobuf 类型 | 邮箱流程的赋值 |
| ---: | --- | --- | --- |
| 1 | `channel` | `OAuthLoginChannel` 枚举 | `1`，即 `LOGINWITHSJTUMAIL` |
| 2 | `source` | `LoginSource` 枚举 | 未设置，实际请求中没有该字段 |
| 3 | `account` | `string` | 邮箱前缀，直接取输入框内容 |

请求的逻辑内容如下：

```text
OAuthConfigRequest {
  channel: 1
  account: "example"
}
```

`OAuthLoginChannel` 的另一个已定义值为 `LOGINWITHJACCOUNT = 0`。邮箱流程明确设置为 `1`，不能省略这个字段并使用默认渠道。

### 响应与页面跳转

`OAuthConfigResponse` 的字段如下：

| 字段号 | 字段 | Protobuf 类型 | 邮箱登录成功样本 |
| ---: | --- | --- | --- |
| 1 | `authorize_url` | `string` | 未出现，解码默认值为空字符串 |
| 2 | `client_id` | `string` | 未出现，解码默认值为空字符串 |
| 3 | `scopes` | `repeated string` | 一项：`"basic"` |

成功响应的消息内容为：

```text
OAuthConfigResponse {
  scopes: ["basic"]
}
```

App 不读取该响应的 URL、client ID 或 scope；只要 RPC 成功，就将页面切换到验证码输入阶段。因此这里的 `GetOAuthConfig` 是邮箱验证码申请流程的入口，没有后续授权网页跳转。该响应也没有提供验证码有效期、重发间隔或独立的验证码申请 ID。

## 验证码输入与提交

### 输入与提交条件

验证码输入框使用数字键盘，最大长度为 6。输入达到 6 个字符时，App 只收起键盘，仍需点击箭头按钮提交。

验证码按字符串保存和传输，应保留可能存在的前导零。页面没有额外的纯数字校验；提交按钮仍以“账号非空且未处于加载状态”为启用条件，没有检查验证码是否为空或恰好为 6 位。这是客户端的实际行为，不能据此推导服务端接受非 6 位验证码。成功样本提交的是 6 位验证码。

### OAuthLogin 请求

| 字段号 | 字段 | Protobuf 类型 | 邮箱流程的赋值 |
| ---: | --- | --- | --- |
| 1 | `code` | `string` | 验证码输入框内容 |
| 2 | `channel` | `OAuthLoginChannel` 枚举 | `1`，即 `LOGINWITHSJTUMAIL` |
| 3 | `source` | `LoginSource` 枚举 | 未设置，实际请求中没有该字段 |
| 4 | `web_source` | `WebSource` 枚举 | 未设置，实际请求中没有该字段 |
| 5 | `account` | `string` | 申请验证码时的邮箱前缀 |

下面用占位符表示实际账号和验证码：

```text
OAuthLoginRequest {
  code: "<邮件验证码>"
  channel: 1
  account: "<邮箱前缀>"
}
```

这一步不回传上一响应中的 `scopes`，也不使用 `authorize_url` 或 `client_id`。两步请求通过 `account` 和渠道关联，客户端未携带额外的申请 ID。

两次请求都没有设置 `source`，这一点由请求构造和实际报文共同确认。虽然 `LoginSource` 定义了 `LOGINSOURCEIOS = 0`、`LOGINSOURCEANDROID = 1`、`LOGINSOURCEWEB = 2`，当前 Android 邮箱登录仍省略该字段。解码后看到默认值 `0` 仅反映标量默认值，不能据此判断请求来自 iOS；按已观察行为复现时无需额外补入 `source = 1`。

### Token 响应

`OAuthLoginResponse` 已恢复的消息定义只有一个字段：

| 字段号 | 字段 | Protobuf 类型 | 含义 |
| ---: | --- | --- | --- |
| 1 | `token` | `string` | 后续 RPC 使用的认证 token |

成功样本返回了非空 token。后续 `GetProfile` 的 `authorization` 值与该 token 完全一致，没有添加 `Bearer ` 前缀：

```http
authorization: <OAuthLoginResponse.token>
```

响应没有单独的用户对象、有效期或 refresh token 字段。当前分析未确认 token 的有效时长和刷新机制。

## 登录成功后的状态建立

取得 token 后，App 仍需完成个人信息和业务数据初始化，才会切换到已登录界面。具体顺序如下：

1. 将 token 写入本地凭据存储。
2. 将 token 设置到 RPC 客户端，由 interceptor 添加认证 metadata。
3. 调用 `GetProfile(EmptyRequest)`，获取个人信息。
4. 将个人信息和 token 写入内存中的认证状态。
5. 依次读取板块、可浏览标签、标签列表和站点配置，并更新对应状态。
6. 将 `isLogin` 设为 `true`，进入登录后的界面。

第 5 步的具体调用如下，成功登录样本确认了相同的请求顺序，四次 RPC 均返回 `grpc-status: 0`。

| 顺序 | RPC | 请求 | 初始化内容 |
| ---: | --- | --- | --- |
| 1 | `GetAllCategories` | `EmptyRequest` | 板块列表 |
| 2 | `GetBrowsableTags` | `EmptyRequest` | 当前用户可浏览的标签 |
| 3 | `GetAllTags` | 默认的 `TagsRequest`，未设置 `all` | 标签列表 |
| 4 | `GetSiteConfig` | `EmptyRequest` | 站点配置 |

这些初始化调用均使用新取得的 token。个人资料、标签及配置的具体业务字段由[用户模块](06-user.md)和[Feed 页面模块](03-feed.md)说明。

邮箱登录成功回调没有调用 `CheckIn`，本次成功登录请求序列中也没有签到。App 启动时恢复已有登录态会走另一条初始化路径，其中包含签到，不能将该行为直接归入每次验证码登录。

## Token 持久化、恢复与退出

### 持久化与启动恢复

App 使用 Keychain 的通用凭据接口保存 token：服务标识为 `treehole_token`，用户名固定为 `jwt`，密码字段保存 token。这里的 `jwt` 是存储记录的标签；后续请求直接使用保存的 token 字符串。

启动时若读取到已保存的凭据，App 先将其中的 token 设置到 RPC 客户端，再调用 `GetProfile`。成功取得资料后设置包含用户信息、token 和已登录标志的内存状态，随后读取 `GetBrowsableTags` 并完成启动界面的就绪处理。

接下来的初始化继续读取 `GetAllCategories`、`GetAllTags` 和 `GetSiteConfig`，然后发起 `CheckIn`。该恢复路径不重新申请邮件验证码，也不调用 `OAuthLogin` 换取新 token。签到的具体行为归入[用户模块](06-user.md)。

上述恢复顺序来自静态实现。本次邮箱登录成功样本没有覆盖重启恢复、token 过期或恢复失败时的页面表现；尚不能认定恢复失败会自动清除凭据并完整退回登录页。

### 主动退出

用户确认“退出登录”后，App 先删除 `treehole_token` 凭据，再将已登录标志设为 `false`，并清除内存中的个人信息和 token。该处理没有调用退出或撤销 token 的 RPC，因此不能据此认为服务器上的 token 已失效。

退出回调也没有显式重设 RPC 客户端的 token interceptor；内存认证状态的清空操作本身只修改状态数据。退出后的实际请求头尚未动态核验，不能将本地退出等同于已确认清除所有后续请求的认证 header。

## 错误反馈与重发入口

登录页面的主要错误提示为“登录失败，请稍后再试”，没有按验证码错误、网络错误等原因分别展示。以下处理来自静态实现，尚未通过失败请求逐项验证。

| 失败位置 | 页面中的处理 |
| --- | --- |
| `GetOAuthConfig` 请求失败 | 不进入验证码阶段；结束加载状态。此请求分支没有专门的错误捕获与提示处理 |
| `OAuthLogin` 请求失败 | 显示通用登录失败提示，回到邮箱输入阶段，结束加载状态 |
| token 写入凭据存储失败 | 显示通用提示并提前结束处理，停留在验证码阶段 |
| 登录后首次 `GetProfile` 失败 | 显示通用提示并提前结束处理，停留在验证码阶段；此时 token 已保存并设置到 RPC 客户端 |
| 后续板块、标签或配置初始化失败 | 进入登录链的外层错误处理，显示通用提示并回到邮箱输入阶段 |

后续初始化失败时，没有看到统一回滚已保存 token 或已更新状态的处理。因此“登录失败”提示也可能发生在验证码已通过、token 已取得之后，不能直接视为验证码不正确。

验证码阶段的“没有收到邮件？”入口只弹出提示：“请检查验证码是否被投递到垃圾邮件。”弹窗包含“已找到邮件”和“仍未收到邮件”两个选项；后者的处理函数为空，没有再次调用 `GetOAuthConfig`。当前页面也没有实现重发倒计时。

## 尚未确认的服务端规则

当前事实已覆盖一次完整的邮箱认证成功链路，包括请求字段、两步匿名调用、token 返回与后续认证请求。以下规则没有足够证据，不能从输入控件或成功样本推导：

- 验证码的有效期、重发频率限制、多次申请后旧验证码是否失效，以及成功使用后是否允许再次使用。
- 验证码错误、过期、账号不匹配或触发限制时的具体 gRPC 状态与消息。
- 服务端对完整邮箱地址、空白、大小写和非 6 位验证码的处理。
- token 的到期、刷新、撤销和多设备登录规则，以及已有 token 失效后的完整客户端恢复行为。
