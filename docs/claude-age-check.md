---
title: "Claude 第一条消息还没发出去，怎么就要验年龄？"
description: "2027 年 1 月 1 日起，美国三州部分网页和桌面端新用户可能在首条消息发出前遇到年龄检查。对照验证提示、重试次数、隐私说明和三种付款渠道的退款办法。"
---

# Claude 第一条消息还没发出去，怎么就要验年龄？

**2027 年 1 月 2 日核查 · 适用于遇到年龄检查或因此暂停访问的 Claude 个人用户。生效日期沿用官方原文，发帖时间为北京时间。**

刚注册 Claude，打好第一句话，点了发送，页面先让你确认年龄。**如果你看到的是年龄检查，先别把那句话再发一遍。按 Claude 的说明，通过后，刚才那条消息会自动发出去。**

[Claude 英文帮助页](https://support.claude.com/en/articles/15171100-age-assurance-on-claude)把时间和范围写得很具体。**2027 年 1 月 1 日起，在美国加州、科罗拉多州和纽约州，通过网页或桌面端创建新账号的部分用户**，可能在第一条消息发出前遇到这一步。官方没说三个州的每个人都会看到，也没把这个注册流程扩大到全球老用户。

## 以前就有人验过年龄，元旦改了什么？

2026 年 12 月 16 日 15:03，[LINUX DO 一位老用户](https://linux.do/t/topic/3371633)就说，自己几个月前验过年龄，后来用 Claude Code 时又碰上了他称作 KYC 的提示。他在首帖的第二次更新里猜测，平台调高了验证门槛。帖子没给出两次验证的完整页面，也没有平台确认这个猜测。这段经历发生在元旦之前。

[个人条款第 2 节](https://www.anthropic.com/legal/consumer-terms)早已要求年满 18 岁。如果所在地对同意使用服务要求的最低年龄更高，按更高的算。**这次多了一道可能在注册后第一条消息发出前遇到的检查。**

核查时，[同一篇帮助的中文版](https://support.claude.com/zh-CN/articles/15171100)标着 2026 年 11 月 20 日，讲的是系统发现疑似未成年用户后停用账号，再发邮件让用户验证。英文版仍保留这条路径，另外写明了三州的新流程。两个语言版本以后可能同步。页面没给出精确到小时的上线时间。

## 一看到 Persona 就要交证件吗？

先看上一屏让你证明什么。[年龄检查](https://support.claude.com/en/articles/15171100-age-assurance-on-claude)要确认你是否达到使用年龄，[身份或业务验证](https://support.claude.com/zh-CN/articles/14328960)要核对身份或组织资料。两边都可能用到 Persona。

| 从哪里进来 | 可能走到哪一步 |
| --- | --- |
| 新账号第一次发消息，页面要求验年龄 | Claude 先把邮箱和账号 ID 发给 Persona。能据此判断是否成年的话，用户不用动手。信息不够才可能要自拍，仍无法判断时可能要带照片的政府证件和自拍。也可一开始就选 `Use a photo ID` |
| 邮件通知因疑似未成年停用 | 如果你已经达到年龄要求，按本人收到的官方邮件进入年龄复核。服务商可能是 Persona 或 Yoti。官方说明通过后会恢复账号 |
| 开通功能或使用过程中明确要求验证身份 | 按[身份验证指引](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)核对要求。不能把下面的年龄检查次数和退款条款直接套过来 |

**照片怎么处理也要分开看。** [隐私政策](https://www.anthropic.com/legal/privacy)列出了不同验证方式可能涉及的数据。具体到年龄检查，官方说照片交给验证服务商，核完年龄后由服务商删除自拍、证件图像和生物识别信息。Anthropic 不保存这些照片或出生日期，但会保留结果和少量相关信息，可能包括使用的方法，删号后也会保留。

另看[身份验证页的数据说明](https://support.claude.com/zh-CN/articles/14328960)。那个流程里，Persona 会收集并保存证件和自拍，Anthropic 在处理申诉等必要情况下可通过 Persona 查看验证记录。只凭服务商名字，判断不了照片何时删除。

## 已经成年，却看到 Your account is on hold

先找标题下面有没有 `age check`。如果明确是年龄检查没通过，聊天会暂停。可以按情况选用[页面上的三个入口](https://support.claude.com/en/articles/15171100-age-assurance-on-claude)。

- **Retake the age check** 可以重试。24 小时内一共最多验 3 次，用完后看页面显示的下次可用时间。
- **Request a review** 适合不能再试、认为系统判错的成年人。提交后留意邮件。
- **Can't do the check?** 拍不了自拍或没有证件，可以从这里说明困难，等支持团队回信。

暂停期间仍可导出数据或删除账号。付费套餐要先结束才能删号。如果页面列出的是某个组织，或者收到的是违反使用政策的通知，按[组织复核和个人申诉](appeal.md)分别处理。

## 会员费会不会自己退？

以下只说**年龄检查未通过**。[Claude 在付费套餐一节](https://support.claude.com/en/articles/15171100-age-assurance-on-claude)按付款渠道给了不同答案。

- **网页或桌面端直接买。** 官方说会取消套餐并原路全额退款。看暂停页上的日期和金额，再核对付款账户。
- **App Store 买。** 仍可能续费。去 [Apple 订阅管理](https://support.apple.com/zh-cn/118428)核对取消状态，退款另向 [Apple 申请](https://support.apple.com/zh-cn/118223)。
- **Google Play 买。** 在 [Play 订阅页](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)核对续费，想退款可以[联系 Claude 支持](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)查资格。

向支持团队说明问题时，写清提示原文、看到提示的时间和订阅渠道。证件、自拍、订单号和个人验证链接不要贴到论坛。

[付款后弹出身份验证](claude-subscription-identity.md) · [暂停后导出数据](claude-data-export.md) · [返回手册](../README.md)
