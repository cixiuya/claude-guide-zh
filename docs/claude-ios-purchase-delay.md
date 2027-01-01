---
title: "跨年夜在 iPhone 上买 Claude，钱扣了套餐没变，要再买一次吗？"
description: "Claude 确认跨年夜部分 iOS 内购失败或延迟。按北京时间核对三次通报，分清重新购买、恢复购买和申请退款，附收据、账号与订阅核对步骤。"
---

# 跨年夜在 iPhone 上买 Claude，钱扣了套餐没变，要再买一次吗？

**2027 年 1 月 1 日核查 · 适用于通过 Claude iOS 应用在 App Store 购买个人套餐的用户。文中时间均为北京时间。**

**先别再买一次。** 如果你跨年夜在 iPhone 上订了 Claude，苹果已经扣款，打开 Claude 却还是 Free 或原来的套餐，先重新打开 Claude，进 **Settings → Billing → Restore purchases（恢复购买）**。第一次没恢复，隔几分钟再点一次「恢复购买」。别回到标着价格的订阅按钮。

这是 [Claude 在 1 月 1 日凌晨给出的处理办法](https://status.claude.com/incidents/69zc2j27fhhf)。官方确认，部分 iOS 内购失败或延迟。截至北京时间 09:23，[状态页](https://status.claude.com/)显示，这次事故仍在跟进。单凭套餐没变，不能判断账号被停用。

## 我是凌晨一点多买的，那时候不就修好了吗？

容易看漏的是「新订单能买了」后面的半句话。有人付了钱，套餐还没到。把[同一条事故记录](https://status.claude.com/incidents/69zc2j27fhhf)里的 UTC 换成北京时间，就跨了年。

| 北京时间 | 官方当时说了什么 |
| --- | --- |
| 2026 年 12 月 31 日约 23:10 至 2027 年 1 月 1 日约 01:10 | 这是首份通报回溯的影响时段，部分购买失败或延迟 |
| 1 月 1 日 01:31 | 首次通报称新购买已恢复，同时说明有些已扣款的用户仍在等套餐 |
| 02:21 | 购买失败已停止，仍有少量**新订单**延迟 |
| 03:32 | 少量订单仍在延迟，补充说明第一次恢复购买无效时，过几分钟可以再试 |

所以，01:10 之后下单也不能只靠时间排除延迟。「隔几分钟」说的是何时再试恢复购买，官方没有承诺几分钟内一定到账。

[12 月 9 日另一次故障](https://status.claude.com/incidents/9hy5kp9hjyd2)明确提到了上游服务商和用量点数。跨年这次没公布同样的原因，也没列出每个受影响的商品。网页刷卡、Google Play 扣款，不能拿这张时间表来对号入座。

## 恢复之前，先对两个账号

- **哪个 Apple 账户付的钱？** 在 [App Store 购买记录](https://support.apple.com/zh-cn/118212)里按金额找这笔 Claude 订单，核对购买日期、商品和收据。[Apple 的恢复指引](https://support.apple.com/zh-cn/108096)要求用原来购买时的 Apple 账户。
- **你现在进的是哪个 Claude 账号？** 看登录地址和以前的对话。用苹果付钱，不代表当初用苹果注册了 Claude。[Claude 的登录说明](https://support.claude.com/zh-CN/articles/13189465)提醒，原先没用 Apple 创建账号，改点「使用 Apple 继续」，可能会进到一个新的空账号。

## 这三种页面，下一步不同

**恢复后套餐还是没变。** 留下订单时间和时区、购买档位、当前套餐、两次恢复的结果，私下找 [Claude 支持](https://support.claude.com/zh-CN/articles/9015913)查这笔订单。可以直接问「苹果收据里已有这笔订阅，我在原 Claude 账号恢复购买后仍显示原套餐。能帮我确认这笔购买有没有加到账号上吗？」公开发图时遮住邮箱、订单号和付款信息。

**页面明确写着无法把这笔购买加到账号。** [12 月 23 日的这张图](https://linux.do/t/topic/3414030#post_10)就有 `We can’t add this purchase`。同样写着别再买，后面还提示去苹果取消续订和申请退款。那是[另一笔 Pro 升 Max 的订单](claude-ios-max-upgrade.md)，比跨年事故早了一周多。要看完自己页面上的后半段。

**付款后跳出身份验证。** 1 月 1 日 03:29，[LINUX DO 一位用户](https://linux.do/t/topic/3463060)说苹果内购后在桌面端做任务时弹出验证，已向 Apple 申请退款。这是发帖时间，未见订单时间或退款决定。事故通报没有把身份验证列为故障表现。遇到明确的验证提示，按[身份验证说明](https://support.claude.com/zh-CN/articles/14328960)核对。

## 如果我已经买了两次呢？

先在购买记录里找有没有两笔不同的订单。只看到两条银行通知，先核实各自有没有正式入账。申请退款不会自动取消订阅。要停止下次续费，去 [iPhone 设置 → 姓名 → 订阅](https://support.apple.com/zh-cn/118428)核对 Claude 的续费或到期日。

要退回已经付的那一笔，按 [Apple 退款步骤](https://support.apple.com/zh-cn/118223)，用付款账号登录 [reportaproblem.apple.com](https://reportaproblem.apple.com/)，选中对应项目。待处理的款项要等收到收据再申请。[App Store 收取的费用只有 Apple 能审核退款](https://support.claude.com/zh-CN/articles/12386328)。[24 到 48 小时](https://support.apple.com/zh-cn/118224)是等申请进展，钱什么时候回来还要看付款方式。

[苹果订阅后要求验证](claude-subscription-identity.md) · [Google Play 订单怎么查](google-play-kyc-refund.md) · [返回手册](../README.md)
