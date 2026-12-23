---
title: "Claude 企业版 11 月的费用怎么变多了，又扣了一笔吗？"
description: "Claude Enterprise 的 11 月、12 月费用报表重查后可能变高。核对 12 月 22 日的更新、空字段、按人汇总的差额和实际发票。"
---

# Claude 企业版 11 月的费用怎么变多了，又扣了一笔吗？

**2026 年 12 月 23 日核查 · 适用于用分析 API 给 Claude Enterprise 对账的管理员、财务和开发者。个人版订阅不在这次变更范围内。**

11 月已经结过一次账了。现在拿同一个组织、同一段日期再查一遍，Claude Enterprise 报表里的金额却比留底的多。要让财务再付一遍吗？

**先别拿两份报表的差额去补款。** [Anthropic 12 月 22 日的发布记录](https://platform.claude.com/docs/en/release-notes/overview#december-22-2026)明确说，过去等到月末结束后才出现的部分费用，现在月中就会显示。重新查询 2026 年 11 月和 12 月，合计可能高于之前保存的版本。这次调整本身没有新增收费。

受影响的是通过 **Usage and Cost Analytics API** 和 **Claude Enterprise Analytics API** 读取的企业费用、用量报表。公告日期是 12 月 22 日，涉及的数据从 **2026 年 11 月 1 日零点 UTC** 开始，换到北京是当天早上 8 点。个人 Pro、Max 续订遇到两笔扣款，不能用这条公告解释，先去[核对收据和付款渠道](payment.md)。

## 为什么全公司合计，跟每个人加起来对不上？

[分析 API 文档](https://platform.claude.com/docs/en/manage-claude/analytics-api#working-with-the-api)列出两种容易算漏的钱。打开原始报表，先看分组字段有没有 `null`，也就是空值。

| 看到什么 | 怎么核对 |
| --- | --- |
| `model` 为空，`context_window` 也可能为空 | 代码执行、部分固定费用等没有对应模型。11 月以前有的行写成 `no-model`。两种都要保留，别在筛选模型时漏掉 |
| `product` 为空 | 最近几小时的部分费用暂时还没分到产品，也没有对应用户。此时按用户查的 `user_cost_report` 和 `user_usage_report` 会漏掉这部分，稍后刷新可能补上归属 |

举个算账的例子。上午查到组织用了 100 美元，其中 3 美元还没分到产品和个人。假设其他费用都分到了人，按人相加就只有 97 美元。下午再查，同一笔 3 美元归到了 Claude Code，组织合计仍是 100 美元。假如表里还留着早上的 3 美元空白行，又加上下午归到 Claude Code 的 3 美元，自己做的表就成了 103 美元。

先看[响应里的 `data_refreshed_at`](https://platform.claude.com/docs/en/manage-claude/analytics-api)。费用和用量通常在 4 小时内可查，有时要到 24 小时。晚点再查，近期的费用可能已经分到了具体产品，有些固定费用本来就没有对应模型，不必等每个空格都填满。

## 11 月和 12 月怎么重新拉？

1. 把原报表单独留底，记下组织、查询时间、时区、筛选和分组。11 月查整月，比较两份 12 月报表时把截止时间对齐，免得把后来多用的几天也算进差额。
2. 新表先允许这三个字段为空。两个月分别重查，每次都从第一页开始，翻页时保持查询条件相同。[官方说明](https://platform.claude.com/docs/en/manage-claude/analytics-api#working-with-the-api)提到，改了日期或分组还沿用原来的分页游标，会报 400。
3. 确认所有页都取齐后，用新结果**替换同一组织、同一范围的旧行**。旧快照单独存着备查，别一起算进本期合计。再核对金额单位，这里的金额字符串按美分给出，例如 `300.000000` 代表 3 美元。

如果同事给的是[后台导出的个人用量 CSV](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)，那份表显示估算费用，每天更新，最近可选到昨天。今天刚跑的任务，拿它和刚刷新的接口逐笔对，很可能还差一天。

## 银行那边真有两笔怎么办？

按[企业版计费说明](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)先找实际收款记录。

- **自助开通的预付费企业版**到 Organization settings → Usage 查组织共用的预付额度，再对购买凭证。用掉额度和买入额度分开核对。
- **通过销售签约、按量月结的企业版**到 Organization settings → Billing 查对应账期的用量发票。有 View detail 就展开看产品和模型，也可以下载 PDF 或 CSV。席位费和用量可能各有一张发票。
- **通过 AWS Marketplace 购买**的，去 AWS 核对月结账单。

同一账期确实有两笔已入账交易，就把两笔的时间、币种、金额和对应发票分别列好，通过[官方支持](https://support.claude.com/zh-CN/articles/9015913)或客户经理核对。公开求助时隐去发票号、组织标识和付款信息。报表显示时间变了，解释不了两笔实际扣款。

[买了 Max，Claude Code 为什么还会花 API 的钱](claude-code-billing.md) · [返回手册](../README.md)
