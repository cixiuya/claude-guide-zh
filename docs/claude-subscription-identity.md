---
title: "Claude Pro 续费又让验证，上个月不是过了「门户」吗？"
description: "对照 LINUX DO 楼主续费时的三张图和后续回复，看看这次要求验证谁、自拍能不能代替证件、页面写的一年指什么。"
---

# Claude Pro 续费又让验证，上个月不是过了「门户」吗？

**2026 年 12 月 24 日核查 · 适用于续费 Claude 个人订阅时看到身份验证横幅，或对 Persona 自拍提示有疑问的用户。**

12 月 23 日，[LINUX DO 一位 Pro 用户](https://linux.do/t/topic/3413047)说，前一天用礼品卡续费，钱扣了，Claude 却让他先验证身份。上个月明明过了大家说的「门户」，这次还要找上次那位朋友吗？

看完[楼主在 12 楼的补充](https://linux.do/t/topic/3413047#post_12)，有个细节不能省。**上个月用的是朋友的证件，刷脸的也是朋友。** 所以拿这个帖子举例，连“我本人上个月已经验过一次”都说不准。已经出现身份不一致的情况，先停下来联系官方，别再找人代验。

## 三张图，哪一步过了？

1. [订阅上方的横幅](https://cdn3.ldstatic.com/original/4X/5/9/a/59a486ed9ae26cb24ce330cfa835d9d9fcea83a3.png)写着 `Complete identity verification to finish setting up your subscription.` 这笔订阅还有一步没做完。图里没有收据，扣款是楼主自述。
2. [点进去的下一屏](https://cdn3.ldstatic.com/original/4X/5/2/9/529931aadd516df25ece7092544c965ae560fcfa.png)写着 `Quick identity check`，提醒可能需要政府签发的带照片证件、带摄像头的手机。页面估计要两分钟，没承诺两分钟后就能用上 Pro。
3. [首帖第三张图](https://linux.do/t/topic/3413047)才到了 Persona 的选择页，能选 `Verify now with selfie`，也可以换一种方式。楼主在[六楼和七楼](https://linux.do/t/topic/3413047#post_6)说，看起来好像只拍自拍就行，自己还没通过。选完自拍还会不会要求证件，这三张图没拍到。

[三楼](https://linux.do/t/topic/3413047#post_3)猜是两套独立检查，[九楼](https://linux.do/t/topic/3413047#post_9)却说自己先碰到订阅验证，后碰到「门户」。到[第 17 楼](https://linux.do/t/topic/3413047#post_17)，楼主确认这回说的“per”是他第一次遇到。帖里的简称能帮大家认界面，没法据此还原后台怎么判。

[Claude 的身份验证说明](https://support.claude.com/zh-CN/articles/14328960)提到部分功能、例行检查以及安全与合规要求。没有写过一次就永久免验，也没写 Pro 每个月都得重新验。楼主在续费时看到了横幅，至于为什么在这一次出现，现有材料还不能把原因归到礼品卡上。

## 选自拍时写了「一年」，证件照片也存一年吗？

第三张图里，同意条款提到的最长一年，限定的是这个自拍选项下的生物识别信息。**不能把这个期限套给整份验证记录。** [Anthropic 隐私政策的 Verification Data 一节](https://www.anthropic.com/legal/privacy)分别列出证件影像和资料、照片或视频、面部几何模板、验证结果，实际涉及哪些取决于验证方式。

按[帮助中心的数据保护说明](https://support.claude.com/zh-CN/articles/14328960)，Persona 收集和保存证件图与自拍。Anthropic 决定验证数据的使用和保留规则，处理申诉等需要时能经 Persona 查阅记录，不自行复制或保存这些图像，也不用身份数据训练模型。

想知道自己这笔验证具体留了哪些资料、能否删除，可以向要求验证的公司提出查询。[Persona 对删除请求的说明](https://help.withpersona.com/articles/L7RVZ2m0jZjmHqbMzoLYAJ/)也提到，部分信息可能有法定保留要求。

## 钱已经扣了，先查哪一边？

- **上回用了别人的资料。** [个人条款第 2 节](https://www.anthropic.com/legal/consumer-terms)要求提供准确、完整且最新的账号资料，禁止共享登录信息或让别人使用个人账号。通过[身份验证帮助表单](https://claude.com/form/identity-verification-help)如实说明之前的情况，询问如何更正、这笔续费如何处理。不要把证件照片或验证链接贴进帖子里。
- **一直由本人操作。** 按页面要求准备自己的有效证件原件，别拿截图或复印件替代。若尝试次数用完仍过不了，走上面的表单。只有出现明确的停用或暂停通知，才另看[申请复核的入口](https://support.claude.com/zh-CN/articles/8241253)。
- **钱和套餐对不上。** 保存收据，查清谁收的款、订单状态和 Claude 里显示的套餐。需要退款时，按[对应购买渠道](https://support.claude.com/zh-CN/articles/12386328)处理。楼主没有贴出最终开通或退款记录，别把等待验证当成已经申请了退款。

[银行卡付款确认](claude-payment-verification.md) · [iPhone 恢复购买后提示别重买](claude-ios-max-upgrade.md) · [返回手册](../README.md)
