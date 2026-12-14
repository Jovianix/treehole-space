# 文档索引

本目录按“架构与开发”“协议与业务”两组组织。前者描述仓库内各层如何实现，后者描述调用的接口、字段与业务规则。所有内容以当前源码为准；涉及上游 Android App 的段落仅作为差异对照，且统一放在各篇末尾。

## 架构与开发

| 文档 | 内容 |
| --- | --- |
| [architecture/01-transport.md](architecture/01-transport.md) | gRPC-Web 二进制分帧、请求头、状态解析、超时与错误 |
| [architecture/02-proto-and-client.md](architecture/02-proto-and-client.md) | `.proto` 组织、pbjs/pbts 生成流程、客户端封装与默认参数 |
| [architecture/03-web-state.md](architecture/03-web-state.md) | React Query 键设计、分页游标、缓存补丁与失效、草稿、会话 |
| [architecture/04-ui-and-pwa.md](architecture/04-ui-and-pwa.md) | 布局与主题、PWA 安装与更新、分支与发版约定 |
| [architecture/05-links.md](architecture/05-links.md) | 站内链接接管、Markdown 渲染、主题编号快捷跳转 |
| [architecture/06-rsa-tool.md](architecture/06-rsa-tool.md) | 本地 RSA 密钥管理、加解密与正文密文识别 |

## 协议与业务

| 文档 | 内容 |
| --- | --- |
| [protocol/00-overview.md](protocol/00-overview.md) | 服务名、消息包装类型、时间戳与 ID 表示、Web 与上游的差异 |
| [protocol/01-rpc-coverage.md](protocol/01-rpc-coverage.md) | 43 / 42 / 38 的 RPC 覆盖清单与未接入方法 |
| [protocol/02-auth.md](protocol/02-auth.md) | 邮件验证码登录、令牌、会话持久化、开发令牌 |
| [protocol/03-feed-and-search.md](protocol/03-feed-and-search.md) | 时间线、热门、板块与标签过滤、搜索 |
| [protocol/04-thread.md](protocol/04-thread.md) | 主题读取、回复分页与楼层定位、已读与统计标记 |
| [protocol/05-write.md](protocol/05-write.md) | 发主题、回帖、编辑限制、删除、举报、互动 |
| [protocol/06-user.md](protocol/06-user.md) | 用户资料、身份、签到、设置、处罚与统计 |
| [protocol/07-notifications.md](protocol/07-notifications.md) | 通知列表、未读计数、已读回写、订阅 |

## 阅读建议

- 接入或排查接口：先读 `protocol/00-overview.md` 与 `protocol/01-rpc-coverage.md`，再按业务模块查阅。
- 修改前端数据流：先读 `architecture/03-web-state.md`，其中列出了键工厂与各列表的游标语义。
- 调整构建或发布：读 `architecture/04-ui-and-pwa.md` 与根目录 `README.md` 的部署章节。
