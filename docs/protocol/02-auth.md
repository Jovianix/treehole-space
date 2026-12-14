# 登录与会话

## 登录方式

Web 只实现一种登录：交大邮箱前缀 + 邮件验证码。不提供 jAccount 跳转，也不保存密码。

流程：

```text
GetOAuthConfig  ->  OAuthLogin
```

### 请求验证码

`requestEmailCode(account)` 编码 `OAuthConfigRequest`：

| 字段 | 值 |
| --- | --- |
| `channel` | `OAuthLoginChannel.LOGINWITHSJTUMAIL` |
| `source` | 默认 `LoginSource.LOGINSOURCEWEB` |
| `account` | 规范化后的邮箱前缀 |

`account` 接受 `x@sjtu.edu.cn` 或 `x`，去除首尾空白；含 `@`（域名之外）、空白或为空时在客户端直接报错。

### 验证码登录

`loginWithEmailCode(account, code)` 编码 `OAuthLoginRequest`：

| 字段 | 值 |
| --- | --- |
| `code` | 六位数字，去首尾空白后校验 |
| `channel` | `LOGINWITHSJTUMAIL` |
| `source` | 默认 `LOGINSOURCEWEB` |
| `webSource` | 默认 `WEBSOURCEPRODSERVER` |
| `account` | 规范化后的邮箱前缀 |

响应中的 `token` 为空时客户端抛错，不进入已登录状态；否则写入会话。

`source` 与 `webSource` 可通过 `EmailLoginOptions` 覆盖，探针用 `--login-source web|android|ios` 切换，用于对比不同客户端的登录行为。Web 页面始终使用默认值。

## 令牌使用

令牌是服务端签发的原始字符串，之后每个请求都放在：

```text
authorization: <token>
```

不加 `Bearer ` 前缀。未登录请求省略该头。

## 会话持久化

`session-store.ts` 用 Zustand 保存 `{ token }`，并同步到 Cookie：

| 属性 | 值 |
| --- | --- |
| 名称 | `treehole_session` |
| 值 | `encodeURIComponent(token)` |
| `Max-Age` | `2147483647` |
| `Path` | `/` |
| `SameSite` | `Lax` |
| `Secure` | 仅 HTTPS |

启动时从 Cookie 读取并恢复。退出登录写入 `Max-Age=0` 清除，同时清空 Query 缓存。

## 开发令牌

开发服务器（`vite serve`）会从仓库根目录 `.env` 读取 `TREEHOLE_TOKEN`，通过 `define` 注入为 `__TREEHOLE_DEV_TOKEN__`。存在该值时：

- 优先于 Cookie 中的令牌；
- 不写入 Cookie。

生产构建中该常量固定为空字符串，即使构建环境存在同名变量也不会打进产物。

## 自动签到

从 Cookie 恢复、新登录和使用开发令牌的会话都按账号和 UTC+8 日期判断是否需要自动签到。当日首次打开、跨过零点或回到前台时，客户端检查本地记录。当天已确认签到就跳过请求。详见[签到](06-user.md#签到)。

## 失败处理

- 验证码请求失败：保留输入，显示服务端消息。
- 登录失败：停留在验证码步骤，允许重试。
- 令牌失效：后续 RPC 返回非 0 `grpc-status`，页面显示错误；当前实现不自动登出，用户可手动退出后重新登录。

## 与上游 App 的差异

上游 App 把令牌存入系统 Keychain，并在启动时执行一组初始化请求（配置、资料、签到等）。Web 端以 Cookie 替代 Keychain，启动时只恢复会话并按需拉取资料，不执行完整初始化链。登录参数中 `source`、`webSource` 的默认值按 Web 客户端设置，这是与 App 请求最直接的差异点。
