---
title: "Claude 加州账单多了一行税，去年订的 Pro 也要收吗？"
description: "2027 年 1 月 1 日起，Claude 对使用加州账单地址的适用订阅和 API 用量计收销售税。用加州税务部门的月付例子，核对续费日、开票方和实扣金额。"
---

# Claude 加州账单多了一行税，去年订的 Pro 也要收吗？

**2027 年 1 月 2 日核查 · 适用于账单地址在美国加州、核对 Claude 订阅或 API 费用的用户。税务日期按加州原文，具体税额以适用规则和账单为准。**

假设你去年就开了 Pro，每月 7 号续费。要是今年 1 月套餐没动，发票却多了一行 `Tax`，老订阅也算吗？

**按月续订也可能算。** [Anthropic 的加州销售税通知](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)明确写了，从 2027 年 1 月 1 日起，账单地址在加州的客户，Claude 订阅和 API 用量发票会在适用时加收加州销售税。只看银行卡比上个月多扣了几美元，还分不清是税、升档补差额，还是另买了用量点数。

## 为什么举每月 7 号的例子？

这是[加州税费管理局给的例子](https://cdtfa.ca.gov/industry/retailers-and-purchasers-of-digital-products/retailers.htm)，讲的是数字产品的计税时间。看原文的 `Determining when the Sale of Digital Products Occurs` 一节，有两种人到了 1 月都在按月付钱，结果却不同。

| 之前买到了什么 | 到了 2027 年 1 月 |
| --- | --- |
| 2026 年 6 月 7 日先买一个月，以后每月 7 日续一个月 | 每次续订都买到新一个月的使用权。例子里从 2027 年 1 月 7 日续订那笔开始计税 |
| 2026 年 12 月 15 日签约，当天就拿到截至 2029 年 12 月 14 日的使用权，分三年按月付款 | 使用权在 2026 年已经取得。按这个例子，跨年后的分期付款不因付款日到了 1 月就开始计税 |

所以先看**这次扣款有没有续出新一期**。[Claude 网页套餐发票说明](https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices)写明，月付每月续，年付每年续，每次续订开一张发票。元旦是规则生效日，不能据此推断所有老用户在元旦当天就会收到一笔补扣。加州的适用范围和例外见[州税务指引](https://cdtfa.ca.gov/industry/retailers-and-purchasers-of-digital-products/)。

## 账单地址到底看哪里的？

2026 年 9 月 11 日，[LINUX DO 有人提醒加州的软件订阅要收税](https://linux.do/t/topic/2888338)。看[楼主三楼的补充](https://linux.do/t/topic/2888338#post_3)，他提到的是 Google 账号地址。这是当时的提醒，帖子没有今年 1 月的 Claude 直购发票。

先找这笔钱是谁收的。[个人条款第 6 节](https://www.anthropic.com/legal/consumer-terms)要求账单资料完整准确。通过应用商店购买，账单和退款按商店条款处理。

- **Claude 网页直购。** 个人套餐的账单地址通常跟随付款方式。去 `Settings → Billing` 看当前付款方式，点 `Update` 核对资料。要查过去那笔，用当期开出的发票，后改的资料只影响之后的发票。
- **Claude Console。** [自助 API 账号](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)看付款方式的账单地址。有付费 API 合同的，另查 Console 里的 `Billing address`。同一邮箱下的 Pro 和 API 各有账单。
- **Apple、Google Play、云服务商或其他平台代收。** 向实际开票的平台查税额和证明。单看登录 IP 或 Claude 界面语言，核不出发票上这一行税。

## 多扣的那笔，能不能对上？

**网页订阅**去 [Billing → Invoices → View](https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices)，或在账单邮箱搜 `Your receipt from Anthropic`。找出前后两期，把同一档位、同一币种和相同周期的金额放在一起。

1. 看套餐行和日期。中途从 Pro 升 Max，会扣新周期费用，同时抵掉旧套餐没用完的价值。
2. 看 `Tax` 这一行变了多少。另买用量点数，包括自动充值，会另开收据。
3. 看 `Applied balance` 和 `Amount due`。前者是已有余额抵扣，后者才是这张发票要付的钱。上期有余额可抵、这期没有，实扣也会增加。

**API 账单**由有 Admin 或 Billing 权限的人进 [Console → Billing](https://platform.claude.com/spending/billing)，在 `Invoice history` 点 `View` 或 `Download`。[API 发票说明](https://support.claude.com/en/articles/16608069-understanding-your-claude-api-invoices)特别提到，赠额到期也会出现在历史记录里，不能把每一条都当成扣款。

## 公司错过了 12 月 18 日，还能交证明吗？

[Anthropic 的证明提交说明](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)写的是希望在 2026 年 12 月 18 日前收到。符合豁免条件或直接向州缴税的客户，晚交的证明获接受后，适用于 Anthropic **收到证明当天及以后**开具的发票。审核通过前账单仍可能含税，不能默认从 1 月 1 日起全部追溯。

企业版和销售协助签约的账号按账单联系人收到的通知办理。其他套餐和 API 账号从 `Get help → Send us a message` 私下提交证明和组织 ID，组织用户由所有者或管理员操作。具体资格请向税务专业人士确认。

[会员和 API 各扣哪笔钱](claude-code-billing.md) · [银行要求确认付款](claude-payment-verification.md) · [返回手册](../README.md)
