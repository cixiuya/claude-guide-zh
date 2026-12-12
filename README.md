# Claude 防封指南

**12 月 12 日更新**　·　Claude 账号安全、订阅、申诉与 Claude Code 故障排查

[**Claude Duet 每周送 500 美元，绑 Gmail 会封号吗？**](docs/claude-duet-privacy.md)

12 月 12 日，一条 X 帖子把两个消息放在了一起。每周 500 美元的活动能在官方文档中查到，部分账号还有每 24 小时 75 美元的限制。“连上 Gmail 就触发封号”这句话，暂时找不到证据。如果你以前在 Claude 里连过邮箱，第一次打开 Duet 时，这份授权可能已经生效。

[核对两期赠额、哪些任务另计，以及如何收回邮箱权限 →](docs/claude-duet-privacy.md)

## 这周的三笔账

| 数字 | 发生了什么 |
| ---: | --- |
| **750 元** | [代充、成品号、验证、邮箱。一个人为了用上 Claude，为什么付了四次钱？](docs/pro-subscription.md) |
| **99 分钟** | [刚付完钱就用不了。12 月 9 日的 iOS 购买故障，和一笔 Google Play 退款](docs/payment.md) |
| **101.86 美元** | [电脑上明明登录了 Max，十次后台调用却花掉 API 余额。问题出在 `-p`](docs/claude-code-billing.md) |

## 账号出事，先找第一句提示

[**两位同事出事当天都打开过 Claude Desktop，卸载就安全了？**](docs/signup-login.md)  
一个直接被暂停，另一个先收到验证要求。附登录记录的读法，以及如何退出浏览器和 Claude Code、单独撤销 API Key。

[**申诉几小时后恢复，第二天却再次停用**](docs/appeal.md)  
对照两种真实经历，拆解申诉表里的两个问题。附英文模板、二次停用补充段落和数据导出入口。

[**Claude Code 报 403，网页却还能聊**](docs/claude-code-login.md)  
从一个组织被暂停的 GitHub 工单查起。顺便解决脚本里最费时间的误判，哪些 429 再试一次有用，哪些要先暂停任务。

> 已看到 `Your account is on hold`？请先用受影响账号打开[受限页面](https://claude.ai/restricted)，保留通知原文和时间，查看能否导出数据。看到组织名称和 `Request a review` 时，按对应组织申请复核。[申诉与导出说明](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)

## 日常使用，哪些事值得优先做？

- 出差前核对[实际使用地区](https://www.anthropic.com/legal/supported-regions)。本人可以跨设备登录，个人账号不要交给同事或第三方共用。
- 换手机号之前确认短信两步验证还能接收。淘汰旧电脑时，网页会话和开发工具授权分开检查。
- 让脚本自动跑之前，确认使用哪一份凭据、费用从哪里扣、异常时谁能停掉任务。
- 工作成果定期保存在自己有权限管理的位置。账号临时无法访问时，至少能从上次提交接着做。

每篇文章都链接到当事人原帖或官方文档。社区经历只代表该案例，未经证实的封号原因会明确标出。使用前请核对[个人条款](https://www.anthropic.com/legal/consumer-terms)和[使用政策](https://www.anthropic.com/legal/aup)。个人条款限制账号共享和服务转售，任何“包换”承诺都不能保证账号持续可用。

## 交流与勘误

进群排查，发「客户端、时间和时区、提示原句、其他端能否使用」就够了。请遮住邮箱和截图里的敏感信息，不要发送验证码、登录链接、Cookie、密钥或证件。发现文档有误，欢迎[提交更正](https://github.com/cixiuya/claude-guide-zh/issues/new)。

购买咨询和技术讨论使用同一个 Telegram 群，由社区独立运营。账号复核和退款请走相应的官方渠道。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
