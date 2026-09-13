# 网页端补充与 App 差异

本文记录 2026-09-12 所见网页版本相对 Android App 2.0.19 的补充结论。页面静态实现已确认下述调用构造；浏览器观察停留在登录配置请求失败，未验证登录后的业务响应与操作效果。

网页与 App 使用相同的 `model.TreeHole` 服务约定和核心消息类型。共有的帧结构、Protobuf 编码、实体字段和业务 RPC 见[通用协议](01-rpc-protocol.md)、[Feed 模块](03-feed.md)和 [Thread 模块](04-thread.md)，本文只记录网页特有流程与差异。

## 页面覆盖范围

网页已实现 jAccount 登录、时间线、热门、板块与标签列表、主题详情、回复浏览，以及点赞、点踩、主题收藏和感谢。个人信息区域仅展示账号和 UID，用户菜单提供退出登录。

在当前页面与组件中，未见创建或删除主题、创建或删除回复、举报、身份管理、业务设置与屏蔽、签到、站内通知、主题订阅和搜索的实际调用入口。生成客户端中存在相关消息或方法，不代表网页提供了这些功能。

## 通信与会话

网页服务根地址为 `https://treehole-proxy.boar.workers.dev`，传输模式固定为 binary，`Content-Type` 为 `application/grpc-web+proto`。与 App 的 text 模式相比，网页直接传输 gRPC-Web 二进制帧，不对帧做 Base64 编码；RPC 路径与内部 Protobuf 消息仍遵循相同约定。

每次调用从 Cookie `treehole_session` 读取 token 并写入 `authorization`，仍为原始 token，不添加 `Bearer `。未登录时，已观察到请求头被构造为字符串 `undefined`，不能将其等同于省略认证头；服务端如何处理这一值尚未验证。

启动时若存在 Cookie，网页依次读取 `GetProfile`、`GetAllCategories`、`GetBrowsableTags`。登录成功后也使用这条初始化链，没有继续读取 App 使用的 `GetAllTags`、`GetSiteConfig`，也没有签到调用。链中任一步失败都会清空内存中的用户状态，但不删除 Cookie。主动退出则删除 Cookie 并清空用户状态，没有撤销 token 的 RPC。

## jAccount 登录

网页没有邮箱验证码入口，当前生成的认证渠道枚举也仅声明 `LOGINWITHJACCOUNT = 0`。因此，即使消息名称相同，也不能把网页生成定义视为 App 全部认证渠道的完整定义；邮箱流程见[登录认证模块](02-authentication.md)。

根页面无论是否已有 token，都会调用 `GetOAuthConfig`，只设置 `channel = 0`，不设置 `source` 或 `account`。该默认枚举不写入 Protobuf，因此这次调用的 payload 为空。网页使用响应中的 `authorize_url`、`client_id` 和以空格连接的 `scopes` 构造授权请求。

点击登录按钮后，网页通过弹窗发起 jAccount 授权。授权 authority 为 `https://jaccount.sjtu.edu.cn/oauth2`，实际授权端点取自 `authorize_url`；所分析生产版本的回调地址为 `https://web.treehole.space/auth/jaccount`。

回调页读取 URL 中的 `code`。存在父窗口时，通过 `postMessage` 将 code 交给主窗口；主窗口接收同源消息、关闭授权弹窗，再提交以下逻辑请求：

```text
OAuthLoginRequest {
  code: "<jAccount 授权回调 code>"
  channel: 0
  source: 2
  web_source: 2
}
```

这里 `source = 2` 表示 `LOGINSOURCEWEB`，`web_source = 2` 表示 `WEBSOURCEPRODSERVER`；请求不设置邮箱 `account`。成功响应中的 token 写入 Cookie，随后执行个人信息与目录初始化。

若回调页没有父窗口，则由回调页自行调用 `OAuthLogin`，成功时保存 token，并在请求结束后跳转到 `/`；该跳转也发生在请求失败时。这两条回调分支均来自静态实现，尚未取得成功授权样本。

## Feed 与 Thread 的行为差异

以下对照限定为客户端的请求构造与页面处理，不据此判定服务端是否接受所有构造。

| 项目 | 网页行为 | 与 App 的差异 |
| --- | --- | --- |
| Feed 页大小 | 四类列表均不设置 `size`，该字段不写入请求 | App 固定设置 10；网页实际每页返回多少条尚未验证 |
| 热门分页 | `last` 使用已加载主题的数量，并且不设置 `sort`，其默认值为 `SORTASC = 0` | App 热门使用末项 `last_reply_at`，并设置 `SORTDESC = 1`；尚未取得 App 热门第二页报文来核验服务端规则 |
| 主题详情初始化 | 先读取 `GetThread`，成功后才请求回复；主题请求只设置 `thread_id` | App 的主题与回复读取独立触发，详情请求另设 `should_statistic = true` |
| 回复继续加载 | `top` 始终为 0，`last` 取已加载末项楼层，方向固定向下 | App 继续加载还传当前首项楼层作为 `top`，并提供向上加载与楼层定位 |
| 回复排序与过滤 | 保持升序；页面只有“只看楼主”复选框 | App 还提供最新、热门排序及下拉刷新；网页没有这些控件 |

网页 Feed 将追加后的列表保存到当前浏览器历史记录，进入列表页面时尝试恢复；页面卸载前会清空当前记录中的这份缓存。页面没有专门的列表刷新入口。

热门、板块、标签列表在返回空数组时停止继续加载；时间线的 `hasMore` 始终为 true。回复列表也通过本次是否返回非空数组更新 `hasMore`，没有用响应中的总数或“不足一页”作为结束条件。这些是网页自己的停止加载策略，不构成接口返回的分页协议。

## 收藏与交互反馈

网页的收藏与取消收藏都仅构造 `FavRequest{id}`。生成消息实际包含 `is_fav`，但页面没有设置它，因此该字段保持默认 false 并从请求中省略。App 则明确传递目标收藏状态；不能依据网页按钮的切换外观推定服务端会自动切换收藏。

主题与回复的评价、主题收藏都会先修改本地状态，再等待 RPC 响应回写实体。它们只在成功回调中清除加载状态，没有失败回滚或保证清除加载状态的处理；请求失败可能使组件保留乐观修改并持续禁用操作。感谢也先增加计数、设置已感谢状态，没有失败回滚。这是静态实现中的失败分支缺口，尚未通过浏览器失败样本验证具体外观。

## 登录配置的可用性观察

2026-09-12，`https://web.treehole.space/` 与 `https://treehole-web.vercel.app/` 均可加载页面与登录弹窗，但初始化 `GetOAuthConfig` 均遇到跨域预检失败。生产网页观察到的关键结果为：

```text
OPTIONS /model.TreeHole/GetOAuthConfig
HTTP status: 525
Access-Control-Allow-Origin: absent
Browser CORS error: PreflightMissingAllowOriginHeader
```

预检失败后，浏览器未取得业务 POST 的 gRPC 响应。这一结果不能证明 POST 本身返回 525，也不能证明 jAccount 授权服务不可用，或正常业务响应一定缺少 CORS 配置。

页面结束“正在获取登录配置”的加载状态后，按钮恢复为“使用 jAccount 登录”，但点击没有打开授权窗口。静态实现对应的原因是未取得登录配置时直接返回；登录弹窗也没有可用的关闭处理。因此，本次观察确认了登录入口受阻，后续授权与登录后业务仍未动态验证。
