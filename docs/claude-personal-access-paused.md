---
title: "我买的是 Claude 个人版，怎么提示「1 个组织」被暂停？"
description: "一位 iPad 用户的 Claude 弹窗同时出现「组织」和「个人」。对照楼主补发的地区通知，找到复核入口，再查 App Store 还会不会续费。"
---

# 我买的是 Claude 个人版，怎么提示「1 个组织」被暂停？

**2026 年 12 月 20 日核查 · 适用于登录 Claude 时看到「访问权限已暂停」的个人用户，尤其是通过 App Store 订阅的人。**

12 月 19 日，[LINUX DO 一位用 iPad 的楼主](https://linux.do/t/topic/3390099)贴了张图。弹窗说有「1 个组织」因异常活动暂停了访问。[三楼](https://linux.do/t/topic/3390099#post_3)问他买的是不是 Team，[八楼楼主](https://linux.do/t/topic/3390099#post_8)回了一句，自己订的是个人版。

**把图往下看一行。** 这张图里唯一一张卡片标着「个人」，下面就有「请求审核」。只凭上方的「组织」两个字，看不出他买了什么套餐。卡片下方还有一段 App Store 提醒。就算 Claude 暂时用不了，Apple 那边也可能还会续费。

## 弹窗和邮件各说了什么？

[首帖的弹窗](https://linux.do/t/topic/3390099)列出了受影响的条目和复核按钮，原因只写到「异常活动」。[楼主隔了八分钟，在五楼补了一张邮件截图](https://linux.do/t/topic/3390099#post_5)。邮件提到了「支持国家/地区政策」，还写明可以用原账号登录 Claude 提交申诉。图里看不出邮件是什么时候收到的。

楼主猜，前一晚 iPad 留在后台，网络可能切换过。[九楼](https://linux.do/t/topic/3390099#post_9)又猜，是开过 API 控制台才会看到这种页面。帖子里没有当时的网络记录，也没有楼主开通过控制台的证据。[Claude 对订阅和 Console 的说明](https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan)把两项服务分开介绍，没说能从这个弹窗倒推出开通过哪一项。

[支持地区政策](https://www.anthropic.com/legal/supported-regions)对个人使用有一条很具体的要求，要看使用时本人实际在哪。申诉时可以把最后一次正常使用的时间、时区、本人所在地和之后看到的提示写清楚。不确定网络有没有切换，就留作未知。截至核查时，原帖可见的回复到九楼，楼主还没贴出复核结果。

## 该点「请求审核」，还是找申诉表？

- **跟这张图一样，卡片写着「个人」。** 用收到通知的账号登录，核对卡片后点对应的「请求审核」。如果显示的是账号停用和申诉表，按[官方说明](https://support.claude.com/zh-CN/articles/8241253)提交。保留确认页和参考编号，公开求助时遮住编号、邮箱和登录链接。
- **卡片上写的是公司或团队名。** [官方帮助页的组织暂停一节](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)说，个人账号状态正常时，所属组织也可能单独暂停。这种情况点对应组织旁的 `Request a review`。如果用同一邮箱保留了个人和组织两个账号，可以从[账号菜单](https://support.claude.com/en/articles/13566435-find-and-join-a-team-or-enterprise-organization)核对当前选中的是哪一个。

## 等复核的时候，App Store 还会扣钱吗？

**有可能。** 首帖的弹窗下方专门提醒，Anthropic 无法替用户取消 App Store 订阅。如果你不准备续费，不用等 Claude 的复核结果。[Claude 的取消订阅说明](https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription)建议至少提前 24 小时取消。

1. 用购买时的 Apple 账户查[购买记录](https://support.apple.com/zh-cn/118212)。先找到 Claude 那笔订单，别把弹窗里提到 Apple 当作付款凭证。
2. 在 iPhone 或 iPad 打开「设置 → 你的姓名 → 订阅 → Claude」。记下续费日或到期日。想停续费就点「取消订阅」。按 [Apple 的说明](https://support.apple.com/zh-cn/118428)，这笔订阅的详情页如果没有取消按钮，或显示红色到期信息，说明已经取消了。
3. 已经扣了钱，想申请退回这笔款，按 [Apple 的退款流程](https://support.apple.com/zh-cn/118223)另交申请。[Claude 退款说明](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)明确写着，申请退款不会替你取消续费。收据来自网页或 Google Play 的，按[对应渠道](payment.md)核对。

[怎么看申诉进度](appeal.md) · [地区通知和复核回信怎么分](claude-region-appeal.md) · [返回手册](../README.md)
