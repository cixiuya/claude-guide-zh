# Claude Duet 每周送 500 美元，绑 Gmail 会封号吗？

12 月 12 日，[X 上一条关于 Claude Duet 的帖子](https://x.com/Qian888jin/status/2131711549911769236) 把两件事放在了一起。一件是每周有 500 美元可用，另一件是授权 Gmail 和日历后，账单地址、时区会直接暴露给风控。

第一件查到了[十二月活动原文](https://support.claude.com/en/articles/18709048-claude-duet-promotional-credit-december-offer)。第二件我对照了 [12 月 10 日更新的安全说明](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security) 和[产品帮助页](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)，没找到“连接 Gmail 会触发封号”的依据。

**倒是有个很容易踩的坑。** 如果你在 Claude 里早就连过 Gmail，第一次打开 Duet，即便没再点一次授权，原有连接也可能已经可用。

## 先查你拿到的是哪一批额度

网上能搜到两份写着“每周 500 美元”的官方文档。搜到其中一份就转发，很容易把资格讲错。

| 活动 | 谁需要看 | 要留意的区别 |
| --- | --- | --- |
| [11 月 23 日开始的活动](https://support.claude.com/en/articles/18518702-claude-duet-promotional-credit-november-offer) | 符合当时条件的部分美国用户 | 延期后总额上限为 3,500 美元。已在该活动内的账号沿用原方案。 |
| [12 月 10 日开始的活动](https://support.claude.com/en/articles/18709048-claude-duet-promotional-credit-december-offer) | 在支持地区、符合条件的 Pro、Max、Ultra 及部分 Team 付费成员 | 每周 500 美元，部分账号另有每 24 小时 75 美元的限制。以本人用量页为准。 |

十二月活动截至太平洋时间 2027 年 1 月 8 日 23:59，也就是北京时间 **1 月 9 日 15:59**。符合条件的用户打开 Duet 后，等几分钟，在网页版 `Settings → Usage` 查看活动余额、24 小时限制和周重置时间。未用完的周额度不结转。

这里有一道实际会遇到的算术题。假设用量页显示有 75 美元限制，这周重置前只能用到三个 24 小时周期，三个周期都用满也只有 225 美元。看到 500 美元的周额度，别据此给今晚的任务排满预算。

## 同样让它写代码，为什么一笔走赠额，另一笔扣套餐？

- 在 Duet 自己的任务里编写代码，通常属于活动覆盖范围。
- 让 Duet 启动一个单独的 Claude Code 会话，该会话不在覆盖范围内。Cowork 会话也不在内。
- 触及当天适用的限制或用完周赠额后，相关任务会转用套餐额度。套餐耗尽后，是否继续动用付费用量点数，取决于你或组织是否开启了这项功能。

第一次跑长任务前，看清任务实际在哪个产品里执行。要查独立终端拿的是什么凭据，见 [十次脚本跑掉 101.86 美元的案例](claude-code-billing.md)。

## 账单地区从哪来，Gmail 又能让它读到什么？

十二月活动条款列了判断账单国家的来源。网页订阅看账单地址，App Store 或 Google Play 看商店国家，Team 看存档的账单国家。为确认赠额，没必要特意接入 Gmail。实际使用还应符合 [Anthropic 地区政策](https://www.anthropic.com/legal/supported-regions)。

邮件权限要单独考虑。比如你让 Duet 汇总出差开支，酒店确认信里就可能有住客姓名、地址和行程。授权后它可能在执行任务时读到这些内容。这能说明邮件包含敏感信息，至于这些内容有没有被用于某个账号的停用决定，原帖没有提供足以证明这一步的材料。

## 用完想停，关窗口远远不够

Duet 能在云端继续运行。按你想停掉的东西，选对应动作。

1. **暂时不想让它继续跑。** 在 Duet 设置中选 `Pause all scheduled tasks`，暂停定时任务、主动检查和晨报，保留数据。再去任务列表看有没有正在执行的工作。
2. **不再让它读邮箱。** 在 Claude 设置里断开 Gmail，必要时在 Google 的第三方连接设置里一并撤销。这会同时影响 Claude 与 Duet。断开后停止新的访问，旧对话、任务和记忆里可能还有已经读过的内容。
3. **仍要读邮件，但每次发送前想自己看。** 进入 `Settings → Rules` 或 `Rules and instructions`，检查已授予的长期许可。临时操作只批准一次，重点核对收件人、附件和引用范围。
4. **准备清除历史。** 先读[删除范围](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)。删除 Duet 数据不会同时清除 Claude 主账号的记忆，项目里的定时任务也可能继续运行。只想停用晨报，做第一步就够了。

如果今天只想试一下，挑一封自己写给自己的非敏感测试邮件，让它在当前对话中拟一份摘要，明确不发送、不创建日程、不修改原邮件。再打开任务详情，看它实际读了什么。这比一上来就让它接管整周工作更容易判断权限给得是否合适。

---

[全部文章](../README.md)　·　2026-12-12 更新　·　以下两个入口均前往同一个非官方 Telegram 群。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
