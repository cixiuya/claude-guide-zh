# Claude Pro 刚付款就用不了，先查一眼这 99 分钟

12 月 9 日早上，假如你在 iPhone 上连续两次升级失败，换张卡再试，很可能还是失败。

**北京时间 08:18 到 09:57，Claude 的 iOS 购买服务出了故障。** [官方事故记录](https://status.claude.com/incidents/9hy5kp9hjyd2) 写明，上游服务商的问题影响了部分新订阅、套餐升级和用量点数购买。共 99 分钟。网页上绑卡被拒、登录后要求上传证件，都不能用这条公告解释。

还有一次更容易误判。12 月 2 日 09:00 到 12:30，部分用户把点数买到了手，仍然发不出请求。[这次出问题的是点数到账](https://status.claude.com/incidents/fm226sc92blq)，同时涉及 claude.ai 和开发者平台。

同样一句“付了钱用不了”，第一次可能没有完成购买，第二次可能已经完成。**点第二次付款之前，先找到第一笔订单。**

## 邮件写着 Apple，我明明刷的是信用卡

[12 月 11 日的一篇求助帖](https://linux.do/t/topic/3344768) 很典型。发帖人说自己在网页直接绑卡付款，停用通知里却专门讲了怎么取消 App Store 订阅。

读那段通知，关键在“如果”。它提醒通过 Apple 订阅的人自行处理续费。要确认自己这笔钱交给了谁，翻收据比读通用通知快得多。

| 你找到的凭证 | 在哪里核对 | 要停止下一次扣款 |
| --- | --- | --- |
| Claude 发来的网页订阅发票 | `Settings → Billing → Invoices → View` | 回 Billing 点 `Cancel`，核对到期日 |
| Apple 收据 | [Apple 购买记录](https://support.apple.com/en-us/118212)，核对购买所用 Apple 账户 | iPhone 打开 [设置 → 姓名 → 订阅 → Claude](https://support.apple.com/zh-cn/118428) |
| Google Play 收据，带 `GPA.` 订单号 | 切到下单的 Google 账号，在 Play 中找对应订单 | 在 Google Play 的订阅列表中管理 Claude |

[网页账单说明](https://support.claude.com/en/articles/8325618-paid-plan-billing-faqs) · [分渠道取消步骤](https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription)

只有银行通知，找不到任何一张收据？先请发卡行确认交易是待处理还是已经入账。已入账的，保留时间、金额、币种和交易参考号，走购买渠道核查。不要为了验证第一笔是否成功，再下第二单。

## 有收据，Claude 却还显示 Free

先看一眼旧对话还在不在。连历史记录一起消失，优先检查当前登录的身份。

例如，最早用 Apple 隐藏邮箱注册，电脑上又手动输入了常用邮箱。两个地址的邮件最终都送到同一个收件箱，Claude 看到的登录地址却可能不同。按 [官方登录说明](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account) 找回原来的登录方式，再比对订阅。

如果旧对话都在，页面明确写着身份验证，按 [Persona 验证说明](https://support.claude.com/en/articles/14328960-identity-verification-on-claude) 准备本人有效的带照片证件原件。截图、扫描件、翻拍旧照片都不符合要求。次数用尽时，走文内的 `help form`。换卡无法完成这一步。

## X 上那笔 20 美元怎么退回来的？

[一位 Google Play 用户写了完整经过](https://x.com/cooperong/status/2129056091615244794)。按他的叙述，首次退款被拒，随后他补交联系开发者的记录，最后收到退款获批邮件。值得保留的是工单和沟通记录。别照抄别人的退款理由，是否收到服务、用过多久，都按自己的订单填写。

申请退回本期费用和关闭下期续费要分开确认。

- **网页购买**　在 Claude 左下角打开 `Help → Get help`，通过消息窗口选择 `Claude Refund Request` 查询资格。进不了账号时，[官方退款说明](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan) 提供了另用邮箱联系支持并抄送原邮箱的办法。
- **Apple 购买**　用购买时的 Apple 账户登录 [reportaproblem.apple.com](https://reportaproblem.apple.com/)，选对应订单申请。由 Apple 审核，[可在这里查操作流程](https://support.apple.com/zh-cn/118223)。
- **Google Play 购买**　核对 [Google Play 订单与退款说明](https://support.google.com/googleplay/answer/15574897?hl=en-419)。Claude 的 Android 退款指引也提供了支持渠道。失效订阅可向官方支持提供购买邮箱或 GPA 订单号。

只有在页面明确显示个人停用，才另外走 [账号申诉](appeal.md)。拿到退款回信后，也要再看一眼订阅列表里的下次续费日期。

## 不重付的排查单：一笔订单，查到两个结论

先把 **付款结论**（待入账、已完成、已退）和 **权限结论**（Free、已开通、账号另有限制）分开写。收据证明购买记录，不能单独解释账号限制；产品界面显示 Free，也不意味着银行没扣款。

| 对账结果 | 下一步 |
| --- | --- |
| 银行显示待处理，没有渠道订单 | 先向发卡行核实，不寄出第二笔付款来测试 |
| 原渠道有已完成订单，历史对话不见了 | 回到原登录方式，先确认是否进了另一个 Claude 账号 |
| 原渠道有订单、历史对话仍在、确认是同一账号 | 查状态公告是否匹配购买渠道和时段；向该渠道或 Claude 支持提供一笔订单的证据 |
| 支持说已退款，但订阅还列着续费日 | 分别查退款状态和自动续费，不能拿退款邮件代替订阅状态 |

提交给官方支持的资料：交易时间（带时区）、平台、金额与币种、订单号、Claude 当时显示的套餐、是否仍可访问原账号。完整收据只给对应官方渠道；公开求助不需要贴完整订单号。

---

[全部文章](../README.md)　·　2026-12-12 更新　·　以下两个入口均前往同一个非官方 Telegram 群。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
