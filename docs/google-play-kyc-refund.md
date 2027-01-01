---
title: "Google Play 订阅 Claude 后弹了 KYC，卡上这笔 20 美元要等三天吗？"
description: "对照 LINUX DO 楼主贴出的 20 美元待处理交易、Google Play 订单和应用确认规则，分清银行卡授权、订阅生效、身份验证和退款时间。"
---

# Google Play 订阅 Claude 后弹了 KYC，卡上这笔 20 美元要等三天吗？

**2027 年 1 月 1 日核查 · 适用于通过 Google Play 订阅 Claude 个人套餐的用户。下文 12 月均指 2026 年，发帖时间为北京时间。**

12 月 31 日，[LINUX DO 一位楼主](https://linux.do/t/topic/3461286)正在写自己怎么买到了 Claude 订阅，帖子还没写完，身份验证（KYC）就弹出来了。他说订阅后用了二十多分钟。再看他贴的[那张交易图](https://cdn3.ldstatic.com/original/4X/6/5/1/6511cecf7cf6c02e3399d48f70d50f6fccdf5576.png)，金额是 `-20.00 USD`，状态还是**待处理**。

**这张图看不出三天的倒计时有没有开始。** 如果你也看到了这三个字，先到 [Google Play 的订单记录](https://support.google.com/googleplay/answer/2850369?hl=zh-Hans)找这笔订阅。卡上有一条消费记录，跟 Google 已经收到应用的购买确认，是两回事。

## 楼主说的二十多分钟，从几点算？

首帖发在 18:27。图里写着 12 月 31 日 16:16:41，没标时区。楼主没贴 Play 收据和验证页的时间。二十多分钟是他的自述，拿发帖时间减截图时间，算不出他用了多久。

[18:33，楼主在三楼](https://linux.do/t/topic/3461286#post_3)说，他之前用另一张卡在 Google Play 也付不了。[18:57，他在六楼](https://linux.do/t/topic/3461286#post_6)解释，是先遇到拒付，才换了付款方式。他还说同一个 Claude 账号以前用过两个月 Pro。光凭这一点，也分不清这笔是新开、到期后重订，还是原订阅照常扣费。

[二楼怀疑手机环境](https://linux.do/t/topic/3461286#post_2)，[七楼怀疑卡](https://linux.do/t/topic/3461286#post_7)。[Claude 对身份验证的说明](https://support.claude.com/zh-CN/articles/14328960)没有给出这个账号被要求验证的原因。到核查时，帖子里没看到最终入账、验证结果或退款记录。

## 哪一个「待处理」跟三天有关？

| 看到提示的地方 | 能读出什么 |
| --- | --- |
| 银行卡交易记录 | 有可能是[付款授权](https://support.google.com/googleplay/answer/6224192?hl=zh-Hans)，只凭这张图无法确定。如果银行确认只是授权，Google 说它可能保留 1 至 14 个工作日，超过 14 个工作日还在，联系银行核对 |
| Google Play 订单 | [付款状态](https://developer.android.com/google/play/billing/integrate)还在 `PENDING` 时，应用确认购买的三天尚未开始。从待付款转为 `PURCHASED` 才开始算 |
| 应用和 Play 之间的购买回执 | [新订阅已经生效](https://developer.android.com/google/play/billing/lifecycle/subscriptions?hl=zh-cn)，应用仍可能尚未确认处理这次购买。三天内一直没确认，才适用这条自动撤单退款规则。普通自动续费不需要逐笔确认 |

拿自己的订单核对时，在 Play 商店点头像，进「付款和订阅」里的「预算与历史记录」，再找发到付款邮箱的收据。找不到订单，先核对 Google 账号和银行入账状态。已经付款却用不了，可以请 [Claude 支持](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)核对套餐和订单。

想退钱的，先看[购买后 48 小时内的申请条件](https://support.google.com/googleplay/answer/15574908?hl=zh-Hans)。**不要把等银行卡解除授权的时间，当成提交退款申请前必须等的时间。** 三天也不保证钱能在第 72 小时回到卡上。

## Claude 弹了 KYC，Google Play 三天后一定会自动退款吗？

12 月 20 日，[LINUX DO 一位楼主](https://linux.do/t/topic/3395837)回头算了两笔账。按他的说法，两次都是付完钱就弹出身份验证（KYC），Apple 那笔第二天退了，Google Play 那笔过了一周还没退。

**新订阅付了款，应用三天内没向 Google Play 确认购买，才会触发这条自动退款规则。** 自己有没有用过会员、Claude 有没有弹验证，都看不出这笔订单的确认状态。想退钱，别为了等满三天，错过 [Google 退款政策](https://support.google.com/googleplay/answer/15574908?hl=zh-Hans)里购买后 48 小时内的申请时段。

## 同一个人付了两笔钱，十二楼说的是哪一笔？

- **12 月 11 日，App Store。** [楼主在首帖里说](https://linux.do/t/topic/3395837)，订了 Pro，验证没通过，几小时后账号被停用。他向 Apple 申请退款，12 日退款成功。
- **12 月 12 日，Google Play。** 这次他用的是另一个 Claude 账号。他说自己提交证件后在等审核，几小时后收到停用邮件。帖子没说明停用原因，也没说审核通过了。
- [十一楼](https://linux.do/t/topic/3395837#post_11)说没用过就再等几天。将近六小时后，[楼主在十二楼回复](https://linux.do/t/topic/3395837#post_12)，Google 和 Anthropic 都拒绝了退款，过了一周仍没收到钱。他说的是 Google Play 这笔。

帖子里没有两笔订单的状态页，也没有拒绝退款的回信原文。楼主没说第二个账号究竟有没有用过会员，更看不出 Google Play 收到了什么回执。不能拿这两笔经历判断哪家商店更容易退。

[Claude 的退款说明](https://support.claude.com/zh-CN/articles/12386328)把两个渠道分开了。App Store 收的钱，只有 Apple 能审核和退款。Google Play 订单可以请 Claude 支持团队核查退款资格。要是你也买过两次，先按收据把日期、渠道和对应账号配好，再看哪笔还没退。

## 同样是“三天”，一条是结果，一条是建议

[11 月 27 日的求助帖](https://linux.do/t/topic/3259538)里，楼主说，自己前一天通过 Google Play 订阅 Claude，随后遇到人脸验证，也试过在 Play 商店申请退款。[11 月 28 日第 5 楼](https://linux.do/t/topic/3259538#post_5)还在说，到了第三天也没见钱回来。

12 月 12 日，有人回来追问结果。[12 月 13 日第 10 楼](https://linux.do/t/topic/3259538#post_10)，楼主回复“等了三天退了”。

这笔订单是 11 月买的，12 月 13 日是他回来报结果的日子。帖中没有给出确切的入账时间，也没说明是系统自动撤单，还是先前的申请有了结果。

[另一篇求助](https://linux.do/t/topic/3351693)里，顺序更容易看反。按帖子显示的时间，12 月 12 日 23:47，楼主说订阅扣了钱，碰到验证，会员没生效。17 分钟后，他就在[第 6 楼](https://linux.do/t/topic/3351693#post_6)说自己已经申请退款。直到 12 月 13 日 00:46，[第 8 楼](https://linux.do/t/topic/3351693#post_8)才有人说，如果用的是 Google Play，可以等三天。楼主在首帖文字里没说购买渠道，后面那句也不能当成这笔钱已经退回的证据。

## Google 说的“确认”，由谁来做？

[Google Play 给开发者的订阅文档](https://developer.android.com/google/play/billing/lifecycle/subscriptions?hl=zh-cn)里有个例子，同一笔新订阅同时显示了下面两种状态。

| Google 示例里的字段 | 这时能看出什么 |
| --- | --- |
| `subscriptionState = SUBSCRIPTION_STATE_ACTIVE` | 这笔订阅在 Play 一侧已经生效。 |
| `acknowledgementState = ACKNOWLEDGEMENT_STATE_PENDING` | 应用还没向 Play 确认已处理这笔购买。 |

第二行等的是应用给 Google 回执。用户在 Claude 里拍证件、做人脸验证，回答的是“谁在用这个账号”。从验证页看不到应用是否已经发了回执。

[Google 的计费文档](https://developer.android.com/google/play/billing/integrate?hl=zh-cn)写的是开发者发放权益后，向 Google 确认这笔购买已经处理。开发者可以在服务器上完成确认，不用等用户先发一条消息。**买完没聊过，和应用没确认订单，是两件事。**

这里还有两种容易看混的“被拒”。如果开发者**拒绝购买或无法发放权益**，[Google 的处理指引](https://developer.android.com/google/play/billing/integrate)要求开发者直接撤销这笔订阅并发起全额退款，不要等满三天。12 月 20 日发帖的楼主说，被拒的是他后来提交的**退款申请**。只凭这句话，看不出付款当时会员有没有生效。

对新购的自动续订套餐，如果应用在三天内没有确认购买，Google Play 会自动退款并撤销该笔购买。对先显示待付款的交易，[Google 的计费说明](https://developer.android.com/google/play/billing/integrate)把起点写得很清楚，订单从 `PENDING` 转为 `PURCHASED` 时才开始计时。不能拿弹出验证的时间往后推 72 小时，当作银行卡到账时间。

[Claude 的身份验证说明](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)讲的是平台在什么情况下核验使用者、验证失败怎么办。文中没有承诺跳出验证后三天必退，也没有公开每笔订单在什么时点向 Google 确认。

## 我刚续费几天，也能等三天吗？

[12 月 19 日另一位楼主](https://linux.do/t/topic/3388914)说，自己用 Google Play 订阅 Claude 已经半年多，刚续费几天账号就被停用。他问的是最近那次扣款。帖子里还没看到退款结果。

翻到最新一张收据，先分清是原订阅按期扣款，还是到期后重新买了一次。按 [Google 的计费说明](https://developer.android.com/google/play/billing/integrate)，**普通自动续费不用再次确认**，不能从续费日往后数三天等系统退款。订阅到期后又从 Play 商店[重新购买](https://developer.android.com/google/play/billing/lifecycle/subscriptions?hl=zh-cn)，会生成一笔需要确认的新交易。

## 这笔钱该找谁查？

先用付款时的 Google 账号打开[订单记录](https://support.google.com/googleplay/answer/2850369?hl=zh-Hans)，核对商品、购买时间和订单状态。找不到对应订单，先看收据上是谁收的钱。[网页和 Apple 订单走各自的渠道](payment.md)。按 [Anthropic 个人条款第 6 节](https://www.anthropic.com/legal/consumer-terms)，通过应用商店购买时，支付、账单和退款适用相应商店的条款。以下按 Google Play 一般流程说明，欧洲经济区和英国用户请查看[申请页中的地区说明](https://support.google.com/googleplay/answer/15574897?hl=zh-Hans)。

- **还在购买后 48 小时内，想退款。** 按 [Google Play 的订阅退款政策](https://support.google.com/googleplay/answer/15574908?hl=zh-Hans)，能否退款取决于交易详情。可以现在就[提交申请](https://support.google.com/googleplay/answer/15574897?hl=zh-Hans)，如实写清已付款、看到的提示和实际能否使用。没必要为了等满三天错过这个时间段。
- **超过 48 小时，或已付款却没拿到权益。** Google 建议联系开发者。按 [Claude 的 Android 退款指引](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)，有效订阅由支持团队核查退款资格。订阅已经失效的，向[官方支持](https://support.claude.com/en/articles/9015913-how-to-get-support)提供购买所用的 Google Play 邮箱或收据上的 `GPA.` 订单号。完整订单号不要贴到论坛。
- **已经申请，正在等消息。** 去[查看退款进度](https://support.google.com/googleplay/answer/15576615?hl=zh-Hans)。Google 通常会在 1 至 4 天内给出审核决定。获批后，款项退回原支付方式，具体到账时间还要看支付渠道。重复提交同一笔申请不会加快审核。

**收到拒绝退款的回信后，先看拒的是哪一笔、谁回的信。** 如果订单记录显示已付款，但会员从未生效，联系支持时把购买时间、验证页提示和第一次发现套餐没生效的时间写清楚，附上之前的处理结果，请对方核查这笔订单是否发放过权益。会员曾经能用、后来账号才被停用的，按实际时间线说明。

如果只想用上已买的会员，先请支持核对这笔订单对应的 Claude 账号和套餐，别再付第二次钱。如果决定停用，还要按 [Google Play 的取消订阅步骤](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)，核实下期是否还会扣费。

[返回手册](../README.md)
