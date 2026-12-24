---
title: "iPhone 升级 Claude Max 扣了余额，怎么还显示 Pro？"
description: "核对 LINUX DO 楼主恢复购买后的提示，追查 Apple 礼品卡被屏蔽的说法。分清旧套餐退差额、取消续费和申请退回 Max 这笔钱。"
---

# iPhone 升级 Claude Max 扣了余额，怎么还显示 Pro？

**2026 年 12 月 24 日核查 · 适用于通过 Apple App Store 给 Claude 升级套餐，已看到扣款、原套餐却没变的用户。**

12 月 23 日，[LINUX DO 一位楼主](https://linux.do/t/topic/3414030)说，用 Apple 礼品卡余额把 Claude 从 Pro 升到 Max，钱扣了，网页和命令行却都还显示 Pro。有人提醒他去手机里看是不是卡在身份验证。

35 分钟后，[楼主在第 10 楼补了图](https://linux.do/t/topic/3414030#post_10)。他说没见到身份验证，点的是 `Restore purchases`（恢复购买）。[截图](https://cdn3.ldstatic.com/original/4X/b/8/d/b8d417df5cffe7ff47363c9c85f499902ff96428.jpeg)上方写着 `Account plan · Pro`，底部这句才决定下一步怎么做。

> We can’t add this purchase to your Claude account. Don’t buy again.

**这笔购买没能加到当前 Claude 账号上，先别重买。** 后半段让他去 Apple 账户设置里取消订阅，避免后续扣款，再向 Apple 申请退款。图里没有 Apple 收据，看不出这笔钱最终怎么处理，也没说账号已停用。

## 四楼说礼品卡被屏蔽了，六楼怎么又说能用？

[四楼](https://linux.do/t/topic/3414030#post_4)说从十月或十一月起，Anthropic 就屏蔽了 Apple 礼品卡。[六楼](https://linux.do/t/topic/3414030#post_6)说自己当天刚续费成功，追到[八楼](https://linux.do/t/topic/3414030#post_8)才知道，他十一月已经升到 Ultra，这次续的是原套餐。楼主做的是 Pro 升 Max。两个人说的交易不一样。

按报错原文往前找，[11 月 6 日](https://linux.do/t/topic/3131150)有人贴过类似提示，[11 月 15 日另一位从 Pro 升 Max 的用户](https://linux.do/t/topic/3181039)也贴出了相同的第一句。能追到十一月，证明这句报错早就有人遇到。要确定哪天开始限制哪种付款方式，还缺能把报错和付款方式直接联系起来的依据。

[Claude 的账单说明](https://support.claude.com/zh-CN/articles/8325618)写明，iOS 内购可选的付款方式由 App Store 决定。[Apple 对余额的说明](https://support.apple.com/zh-cn/118245)允许用余额支付 App 内订阅，也写了例外，有些购买仍要求账户登记信用卡，有些订阅费用可能不会从余额里扣。

这两份说明都没写 Claude 升级必须用美国实体卡，也没保证每一笔余额升级都会成功。只看这张图，**没法确认是礼品卡导致的，更推不出换张卡再买就能到账。**

## 有一笔钱退回来了，退的是 Pro 还是 Max？

[Claude 的升级说明](https://support.claude.com/zh-CN/articles/11049752)写的是，确认从 Pro 升到 Max，升级立即生效。经 App Store 购买，要再看[个人条款第 6 节](https://www.anthropic.com/legal/consumer-terms)和商店的结算规则。

按照 [Apple 的订阅分级说明](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/auto-renewable-subscription-information)，同一订阅组内成功升到更高一档，新档立即生效并收费，旧档剩余时间按比例退回原付款方式。

举个例子。Pro 还剩十天，你买了 Max，随后看到一笔小额退款。它可能对应的是 **Pro 剩下的十天**。要确认新买的 Max 也退了，得在退款记录里看到对应的 Max 订单。楼主没贴出这两笔明细，不能替他认定升级已经成功，或退款已经在路上。

## 在 iPhone 上按这个顺序核对

1. **先找 Max 订单。** 打开 [Apple 购买记录](https://support.apple.com/zh-cn/118212)，核对项目名、日期、金额、购买所用的 Apple 账户。再看 Claude 登录地址和旧对话，确认打开的是原来那一个 Claude 账号。
2. **只有套餐没变，还没看到报错。** 用下单的 Apple 账户，回到 Claude 的 Billing 页面找 Restore purchases。[Apple 的恢复购买指引](https://support.apple.com/zh-cn/108096)也建议先核对账户。若已出现楼主图里的提醒，别再点升级。如果明确要求完成身份验证，另看[续费时的验证提示](claude-subscription-identity.md)。
3. **按提示停掉后续扣款。** 在 [iPhone 设置 → 姓名 → 订阅](https://support.apple.com/zh-cn/118428)里找到 Claude，先看当前套餐和下次续费日期，再确认要取消哪一项。[Claude 建议](https://support.claude.com/zh-CN/articles/8325617)在下次计费前至少 24 小时取消。停续费后，本次订单的退款还得单独申请。
4. **申请退回这次没拿到的套餐。** 用原 Apple 账户登录 [reportaproblem.apple.com](https://reportaproblem.apple.com/)，选「请求退款」，按真实情况选择原因，勾选这笔订单。收费仍在待处理时，等收到收据再申请。[App Store 收款只有 Apple 能审核退款](https://support.claude.com/zh-CN/articles/12386328)。如果需要查 Claude 为什么没给账号加上套餐，联系 [Claude 支持](https://support.claude.com/zh-CN/articles/9015913)，公开发图时遮掉邮箱和订单号。

Apple 有两处提到 48 小时。[提交申请后的 24 至 48 小时](https://support.apple.com/zh-cn/118223)是等审核进展。[获批后退到 Apple 账户余额](https://support.apple.com/zh-cn/118224)还可能需要最多 48 小时。只收到“已提交”，不能从那一刻起就按到账时间倒数。

[网页直购和 Google Play 的退款入口](payment.md) · [返回手册](../README.md)
