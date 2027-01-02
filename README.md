# Claude Code 会员充值与防封控手册

[![Claude 会员购买咨询与技术交流](assets/purchase-banner.svg)](https://t.me/+KQzKhDI0DC1iMDFl)

**[通过 Telegram 咨询购买 / 加入群聊](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**微信加好友：** `qwerty666642`

刚买 Pro 就用不了、Claude Code 报 403、登录突然要求身份验证，这三件事看起来都像“被风控”，但查错入口，最容易多花一笔钱。先按下面六类定位，再决定该查账号、账单，还是开发环境。

更新：2027-01-02 · **适用于 Claude 网页、Desktop、Pro / Max 和 Claude Code**

## 1 月 2 日更新

[**Claude 第一条消息还没发出去，怎么就要验年龄？**](docs/claude-age-check.md)

1 月 1 日起，在加州、科罗拉多州和纽约州通过网页或桌面端注册的部分新用户，点发送时会先验年龄。通过后原消息会自动发出。没通过时，网页直购会取消并全额退款，应用商店订阅仍可能续费。

[在网站核对验证提示和退款办法 →](https://cixiuya.github.io/claude-guide-zh/docs/claude-age-check.html)

[**Claude 加州账单多了一行税，去年订的 Pro 也要收吗？**](docs/claude-california-sales-tax.md)

Anthropic 从 1 月 1 日起对加州账单地址的适用订阅和 API 用量计收销售税。去年就开了会员，今年按月续费也可能看到税。先看谁开的票，再对照续费日、税额和实际应付金额。

[在网站对照续费例子和发票 →](https://cixiuya.github.io/claude-guide-zh/docs/claude-california-sales-tax.html)

[**跨年夜在 iPhone 上买 Claude，凌晨一点后扣款还算故障时段吗？**](docs/claude-ios-purchase-delay.md)

跨年这次故障，官方把影响结束时间从北京时间 1 月 1 日 01:10 修订到 05:20，11:19 才发布解决公告。扣了款仍没看到套餐，先恢复购买。另有一位遇到身份验证的楼主回帖说苹果给退了款。

[在网站查最终时段和楼主追更 →](https://cixiuya.github.io/claude-guide-zh/docs/claude-ios-purchase-delay.html)

[**Claude 一分钟发来三封停用邮件，要申诉三次吗？**](docs/appeal.md)

一位 Pro 用户说三封通知内容相同，编号各不一样。另一位用户同一分钟收到的却是订阅确认、收据和停用通知。先看受限页上有没有复核回执，再决定下一步。

[在网站对照三封邮件和申诉入口 →](https://cixiuya.github.io/claude-guide-zh/docs/appeal.html)

往期 · 1 月 1 日：Claude Code 定时任务返回 200，怎么连第一步都没跑？（[仓库文档](docs/claude-code-routine-weekly-limit.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-routine-weekly-limit.html)）。

往期 · 1 月 1 日：Claude Desktop 真从一台电脑上收了 185 项信息吗？（[仓库文档](docs/claude-desktop-device-check.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-desktop-device-check.html)）。

往期 · 1 月 1 日：Google Play 订阅 Claude 后弹了 KYC，卡上这笔 20 美元要等三天吗？（[仓库文档](docs/google-play-kyc-refund.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/google-play-kyc-refund.html)）。

往期 · 12 月 31 日：Claude Code 插件统计里有 email，登录邮箱就发出去了吗？（[仓库文档](docs/claude-code-telemetry-email.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-telemetry-email.html)）。

往期 · 12 月 31 日：Claude 安卓版登录提示「无法通过 Google Play 验证」，账号被停用了吗？（[仓库文档](docs/claude-android-device-checks.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-android-device-checks.html)）。

往期 · 12 月 31 日：苹果提示 Claude Ultra 订阅成功，怎么又要验身份？（[仓库文档](docs/claude-subscription-identity.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-subscription-identity.html)）。

往期 · 12 月 29 日：IP 检测打了 98 分，Claude Pro 也付了钱，怎么还收到地区暂停邮件？（[仓库文档](docs/claude-region-appeal.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-region-appeal.html)）。

往期 · 12 月 29 日：Claude 双倍额度缩水了？把开项目之前和之后的周用量分开算（[仓库文档](docs/claude-holiday-limits.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-holiday-limits.html)）。

往期 · 12 月 29 日：Claude 停用后，卡上退回 20 美元，怎么知道是谁退的？（[仓库文档](docs/claude-pro-refund-on-hold.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-pro-refund-on-hold.html)）。

往期 · 12 月 28 日：12 月 27 日晚用过 Claude Code 网页版或 Cowork，哪些文件要查？（[仓库文档](docs/claude-cloud-session-files.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-cloud-session-files.html)）。

往期 · 12 月 28 日：Claude Code 重新登录成功，手机怎么还连不上原来的 13 个会话？（[仓库文档](docs/claude-code-login.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-login.html)）。

往期 · 12 月 28 日：Claude 的「帮助改进模型」变灰，点反馈还会把对话发出去吗？（[仓库文档](docs/claude-feedback-privacy.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-feedback-privacy.html)）。

往期 · 12 月 27 日：Claude 聊天移进项目后，从「最近」消失了，还能移出来吗？（[仓库文档](docs/claude-move-chat-to-project.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-move-chat-to-project.html)）。

往期 · 12 月 27 日：Claude 提醒我取消订阅，App Store 又买不了东西，原来的套餐还会续费吗？（[仓库文档](docs/claude-apple-billing-notice.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-apple-billing-notice.html)）。

往期 · 12 月 26 日：Claude 停用了，下载过 Memory，论文和聊天记录也在里面吗？（[仓库文档](docs/claude-data-export.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-data-export.html)）。

往期 · 12 月 25 日：项目在 D 盘，Claude 怎么提到了 C 盘下载目录里的照片？（[仓库文档](docs/claude-code-file-access.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-file-access.html)）。

往期 · 12 月 25 日：Claude 桌面版循环验证，必须退回旧版才能打开吗？（[仓库文档](docs/claude-desktop-verification-loop.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-desktop-verification-loop.html)）。

往期 · 12 月 24 日：iPhone 升级 Claude Max 扣了余额，怎么还显示 Pro？（[仓库文档](docs/claude-ios-max-upgrade.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-ios-max-upgrade.html)）。

往期 · 12 月 24 日：Claude 邮件点开显示「已验证」，12 月 31 日后银行还会让我确认吗？（[仓库文档](docs/claude-payment-verification.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-payment-verification.html)）。

往期 · 12 月 24 日：Claude 拼车被扣 300 元押金，微信付的钱该找谁退？（[仓库文档](docs/claude-code-shared-account.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-shared-account.html)）。

往期 · 12 月 23 日：网传 70 个 Claude 账号申诉后都没解封，我还要申诉吗？（[仓库文档](docs/claude-appeal-statistics.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-appeal-statistics.html)）。

往期 · 12 月 23 日：Claude 项目互发消息默认开着，点一次「始终允许」管几个项目？（[仓库文档](docs/claude-project-messages.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-project-messages.html)）。

往期 · 12 月 23 日：Windows 上 Google 登录完了，Claude Desktop 为什么还在催我重新登录？（[仓库文档](docs/claude-desktop-sign-in.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-desktop-sign-in.html)）。

往期 · 12 月 23 日：Claude 企业版 11 月的费用怎么变多了，又扣了一笔吗？（[仓库文档](docs/claude-enterprise-cost-report.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-enterprise-cost-report.html)）。

往期 · 12 月 22 日：用满 Claude 额度能降低封号风险吗？从 172 份问卷说起（[仓库文档](docs/claude-ban-survey.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-ban-survey.html)）。

往期 · 12 月 22 日：Claude Code 换到 Opus 5.6 就报 400，公司签的零留存还算数吗？（[仓库文档](docs/opus-data-retention.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/opus-data-retention.html)）。

往期 · 12 月 22 日：Claude Code 第一次发文件问了我，第二次怎么没问？（[仓库文档](docs/claude-code-connector-files.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-code-connector-files.html)）。

往期 · 12 月 22 日：iPhone 上用 Apple 登录 Claude 失败，官方确认什么时候恢复的？（[仓库文档](docs/claude-apple-sign-in.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-apple-sign-in.html)）。

往期 · 12 月 20 日：我买的是 Claude 个人版，怎么提示「1 个组织」被暂停？（[仓库文档](docs/claude-personal-access-paused.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-personal-access-paused.html)）。

往期 · 12 月 19 日：删掉 Claude 保存的密码，为什么它还能打开我的订单页？（[仓库文档](docs/claude-saved-logins.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-saved-logins.html)）。

往期 · 12 月 19 日：Claude Max 刚付完钱就被停用，等三小时真的会自动退款吗？（[仓库文档](docs/payment.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/payment.html)）。

往期 · 12 月 18 日：Claude 听写没进聊天记录，为什么还占额度？窗口里的字也会发过去吗？（[仓库文档](docs/quick-write-privacy.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/quick-write-privacy.html)）。

往期 · 12 月 18 日：平台说 Claude API 零留存，为什么还会收到安全审查单？（[仓库文档](docs/enterprise-frontier-safeguards.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/enterprise-frontier-safeguards.html)）。

往期 · 12 月 17 日：用 Claude 登录第三方插件，会扣我的 Pro 或 Max 额度吗？（[仓库文档](docs/sign-in-with-claude.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/sign-in-with-claude.html)）。

往期 · 12 月 16 日：Claude 主页设成私密，为什么别人还能打开我的作品？（[仓库文档](docs/claude-profile-privacy.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-profile-privacy.html)）。

往期 · 12 月 12 日：Claude Duet 赠额与 Gmail 授权（[仓库文档](docs/claude-duet-privacy.md) · [网站版](https://cixiuya.github.io/claude-guide-zh/docs/claude-duet-privacy.html)）。

## 目录

| 章节 | README 里先看什么 | 完整正文 |
| --- | --- | --- |
| 1. 2026 风控现状与近况 | [1 月 2 日的年龄检查、加州账单、iOS 内购与停用申诉](#1-月-2-日更新) · [三笔账](#这周的三笔账) | [2026 概况与官方统计](docs/risk-landscape.md) |
| 2. 六类风险 | [地区、付款、验证、共享、代充、自动化](#六类风险怎么判断) | [六类的证据与处理表](docs/risk-landscape.md#看谁出的提示而不是先猜平台怎么打分) |
| 3. 「24 小时观察期」 | [哪些是可查的时间](#出问题后的处理顺序) | [观察期说法与实际等待规则](docs/observation-window.md) |
| 4. 五种使用方案 | [各路线适用场景](#使用方案怎么选) | [五种路线完整对照](docs/access-options.md) |
| 5. 自建 VPS 与 Max | [远程执行不等于订阅授权](#自建-vps-和-max-是两回事) | [自建边界与验收](docs/access-options.md#关于自建海外-vps--独享-max) |
| 6. 社区案例与证据 | [按第一条提示找案例](#账号出事先找第一句提示) | [案例出处和证据等级](docs/case-evidence.md) |
| 7. 常见问题 | [高频问题速查](#常见问题) | [10 问 FAQ](docs/faq.md) |
| 8. 不想自己维护 | [三类用户的最短路线](#不想自己维护怎么选) | [选择与交接](docs/access-options.md#不想自己折腾最短路线是什么) |
| 9. 技术交流与购买 | [技术交流与购买](#技术交流与购买) | [许可状态和投稿规则](CONTRIBUTING.md) |
| 10. 更新日志 | 本期：年龄检查、加州账单、iOS 内购与停用申诉 | [CHANGELOG](CHANGELOG.md) |

## 这周的三笔账

| 数字 | 发生了什么 |
| ---: | --- |
| **750 元** | [代充、成品号、验证、邮箱。一个人为了用上 Claude，为什么付了四次钱？](docs/pro-subscription.md) |
| **99 分钟** | [刚付完钱就用不了。12 月 9 日的 iOS 购买故障，和一笔 Google Play 退款](docs/payment.md) |
| **101.86 美元** | [电脑上明明登录了 Max，十次后台调用却花掉 API 余额。问题出在 `-p`](docs/claude-code-billing.md) |

## 账号出事，先找第一句提示

- [**两位同事出事当天都打开过 Claude Desktop，卸载就安全了？**](docs/signup-login.md) 一人直接被暂停，另一人先收到验证要求。文章把两条时间线拆开，再讲怎么核对登录记录、分别撤浏览器会话、Code 授权和 API Key。
- [**申诉几小时后恢复，第二天却再次停用**](docs/appeal.md) 复盘两种真实经历。附两栏英文模板、第二次停用的补充段落与数据导出入口。
- [**网页还能聊，终端却说组织已停用**](docs/claude-code-login.md#网页还能聊怎么会提示组织已停用) 先查 Claude Code 实际用了哪份凭据，再核对受限页列出的是哪个组织。

> 看到 `Your account is on hold`？先看下一行有没有 `age check`。若明确要求验年龄，按页面提示重试或申请年龄复核。收到账号停用通知，保存通知原文和时间，用受影响账号打开[受限页面](https://claude.ai/restricted)，再按[官方申诉与导出说明](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)处理。页面若列出具体组织和 `Request a review`，走对应组织的复核入口。

**2026 现状怎么读：** Anthropic 的[上半年透明度报告](https://www.anthropic.com/transparency/system-trust-reporting)列出 1,140 万个被封账号、39.8 万次申诉和 4.2 万次推翻原决定，但没给各卡种、地区或客户端的封号率。近期真实事件看[证据索引](docs/case-evidence.md)，不要拿个案当总体。

## 六类风险怎么判断

以下是排查分类，不是官方公布的封号原因排行榜。每一类都先看能验证的信号。

### 1. 地区与网络：登录异常是不是地区限制？

先核对实际使用地点是否在[官方支持地区](https://www.anthropic.com/legal/supported-regions)，再查[服务状态](https://status.claude.com/)，区分页面明确提示地区受限、普通网络连接失败和临时服务故障。单凭一次 403、换网前后能不能用，推不出账号已经停用。

### 2. 支付与订阅：银行卡扣了款，为什么还是 Free？

看收据上到底是 Claude、Apple 还是 Google Play 收款，再核对收据对应的账号、订阅状态，以及款项是待处理还是已完成。先不要补买第二笔。[付款和退款排查](docs/payment.md)

### 3. 身份验证：需要验证不等于已经封号

如果屏幕停在身份验证，先通过 Claude 自己的页面确认要求；如果已经收到停用通知，保存邮件与时间，再走对应申诉流程。不要把验证码、证件或验证链接发进群。[官方身份验证说明](https://support.claude.com/en/articles/14328960-identity-verification-on-claude) · [申诉模板](docs/appeal.md)

### 4. 共享账号：先确认账号和恢复渠道是谁的

本人在合规场景下登录自己的多个设备，和把密码交给多人共用，是两回事。多人工作需要分清席位和权限；一旦自己不控制绑定邮箱、恢复方式或付款收据，账号出问题时就很难独立处理。[Claude 个人条款](https://www.anthropic.com/legal/consumer-terms)

### 5. 第三方代充：先看谁能退款，再看谁承诺包换

下单前问清：邮箱和登录由谁掌握、收据开给谁、出问题是返还原款还是换号。“封了包换”不能保证找回原工作区或内容。[一笔 750 元的真实社区案例](docs/pro-subscription.md)

### 6. 自动化与 Claude Code：脚本报错，先查它到底请求了谁

网页能聊而脚本报错，不代表网页套餐坏了。核对脚本用订阅登录还是 API Key、端点是官方还是网关、挂在哪个组织或工作区。查不清费用来源前先暂停定时任务；别让后台连续重试。[CLI 报错案例](docs/claude-code-login.md) · [额外扣费案例](docs/claude-code-billing.md)

## 出问题后的处理顺序

**先保存报错，再复查状态；不要按网上所谓的“固定观察期”操作。** 等多久取决于你面对的是 API 限流、订阅入账，还是账号申诉。三种情况不能套同一条时间规则。

| 你看到什么 | 现在先做什么 | 详细步骤 |
| --- | --- | --- |
| **账号停用 / `Your account is on hold`** | 保存通知原文、发生时间和时区，用受影响的账号打开受限页。先核对提示说的是年龄检查、个人账号还是某个组织。 | [申诉、英文模板和数据导出](docs/appeal.md) |
| **要求身份验证，但还没收到停用通知** | 分清是登录验证还是身份验证；从原产品入口进入，按屏幕说明操作。不要把临时的验证要求当成已经封号。 | [登录异常案例](docs/signup-login.md) · [官方身份验证说明](https://support.claude.com/en/articles/14328960-identity-verification-on-claude) |
| **已经扣款，账号仍显示 Free** | 核对付款账号、Claude 登录账号和收据上的扣款渠道。看见异常先别再买一遍。 | [网页、iOS 与 Google Play 的排查顺序](docs/payment.md) |
| **网页正常，Claude Code 报 403** | 记下是哪条命令、用的哪个组织或工作区、报错由谁返回；不要先删配置。 | [403 和 429 的实际案例](docs/claude-code-login.md) |
| **Max 已付费，后台脚本还扣 API 余额** | 暂停定时任务，确认脚本用的是订阅登录、API Key 还是第三方端点。不要根据网页右上角的套餐判断脚本怎么扣费。 | [后台调用凭据与费用排查](docs/claude-code-billing.md) |
| **Duet 连了 Gmail / 日历，担心权限或额度** | 在自己的活动页核对额度和期限，再看连接器已授权的范围。不用时从连接设置撤销。 | [Duet 额度、计费与邮箱权限](docs/claude-duet-privacy.md) |

## 一次排查，只改变一个变量

1. **先保留第一现场。** 记下客户端、版本、时间和时区、完整报错，以及出问题的是个人账号还是某个组织。有 API 错误就保存 `request-id`。公开贴图前遮住账号、Token、订单号和验证码。
2. **判断故障范围。** 先看 [Claude 状态页](https://status.claude.com/)，再用同一个账号比较网页端和出错端。两边都不可用、只有某个工作区不可用、只有后台脚本失败，是三条不同的排查路径。状态页正常也不代表个别账号没有问题。
3. **记录发现，再做下一步。** 付款问题找收据，CLI 问题查实际凭据和请求端点，官方通知才用于判断账号状态。别同时换邮箱、重装客户端和重新付款，否则就算恢复也不知道是哪一步起作用。

### Claude Code 出错时，哪些值得重试？

下表仅适用于 **Claude 官方 API 返回**的错误。第三方网关和客户端自己的错误要按它们各自的响应判断。详见 [Claude API 错误文档](https://platform.claude.com/docs/en/api/errors)。

| 响应 | 先查 | 重试建议 |
| --- | --- | --- |
| `401 authentication_error` | 当前进程读了哪份凭据、是否仍有效 | 不要拿同一份失效凭据反复请求 |
| `402 billing_error` | API 组织的付款资料，不是网页会员状态 | 先处理账单 |
| `403 permission_error` | Key、工作区及目标资源的权限；核对完整错误原文 | 权限没变前不要循环重试 |
| `429 rate_limit_error` | 服务端的 `Retry-After`、并发及请求量；若正文指向支出上限则先核对账单 | 降并发，按服务端提示等待 |
| `529 overloaded_error` | 服务状态、是否全体任务一起报错 | 有界退避；队列需避免重复下发 |

## 使用方案怎么选

| 你的用途 | 优先核对 | 最容易踩的坑 |
| --- | --- | --- |
| 本人用 Claude 网页、Desktop 或交互式 Claude Code | [产品支持地区](https://www.anthropic.com/legal/supported-regions)、账号归属和套餐包含范围 | 把付费成功当成可用性证明；把网页套餐当成所有调用的额度 |
| 自己的定时脚本、CI 或业务后端 | API 组织、工作区、独立用量和支出限制 | 本机和部署环境读到不同的凭据；请求失败后自动重试叠加用量 |
| 多人协作或公司采购 | 确认组织归属、成员席位和付款责任 | 共用一个个人登录，出了问题没人能独立撤回权限或说明扣费 |
| 看到代充、共享或“封了包换” | 账号及邮箱由谁控制、谁出具收据、退款由谁处理；先看[个人条款](https://www.anthropic.com/legal/consumer-terms) | 售后口头承诺不等于账号归你，也不能保证平台恢复账号 |

## 自建 VPS 和 Max 是两回事

服务器负责运行和留日志；Max 是个人订阅；后台 API 又有自己的凭据与账单。云主机不能把不符合服务资格的账号变成合资格，也不能给账号的长久可用性打包票。[怎么验收合规的远程执行环境](docs/access-options.md)

## 不想自己维护怎么选

个人交互先确认本人掌握登录和收据；多人用独立席位；后台任务交给有授权的 API 或云平台管理员，要求把工作区、费用和停止条件写清楚。[五种路线及取舍](docs/access-options.md)

## 常见问题

[查看完整 10 问](docs/faq.md)。这里保留四个最常碰到的问题。

**同一天开了 Claude Desktop 就被停用，是 Desktop 导致的吗？**  
不能从时间先后推出原因。把两条信息分开记录：什么时候打开客户端、平台实际发了什么通知。[两个案例的原始线索](docs/signup-login.md)

**申诉通过，第二天又停用，还能做什么？**  
保留两次通知、恢复时间及已有工单号，沿[官方申诉说明](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)提交补充事实。没有证据的结论不要当作事实写进申诉。[两栏填法及英文模板](docs/appeal.md)

**刚付款，能不能直接找 Claude 退？**  
先确认从 Claude 网页还是移动应用购买，按[官方退款指引](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)选择对应渠道。不要把完整收据发到公开群里。

**每周 $500 的 Duet 活动是所有人都能领吗？**  
不能由 X 上的截图判断自己的资格、重置日或适用功能。看账号内的实际活动和[本文整理的官方出处](docs/claude-duet-privacy.md)；活动额度和邮箱连接权限分别核对。

## 技术交流与购买

[**技术交流与购买**](https://t.me/+KQzKhDI0DC1iMDFl) · [**提交勘误**](https://github.com/cixiuya/claude-guide-zh/issues/new)

求助时发这五项就够了：**客户端和版本 / 时间与时区 / 报错原文 / 哪些端仍能用 / 已做过哪一步**。购买咨询和技术讨论使用同一个独立社区入口；账号复核与官方退款仍走对应渠道。不要发送身份证件、验证码、Cookie、API Key 或登录链接。
