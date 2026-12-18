---
title: "平台说 Claude API 零留存，为什么还会收到安全审查单？"
description: "Claude 开放平台代客户接入 EFS 的测试。零留存由谁承诺、谁能看审查材料、七个自然日从何时算，以及访问被暂停后找谁处理。"
---

# 平台说 Claude API 零留存，为什么还会收到安全审查单？

**2026 年 12 月 18 日核查 · 适用于经获批平台接入 Enterprise Frontier Safeguards（EFS）的企业客户和服务商。下文以 Claude Platform 为例，不适用于个人 Pro、Max 的停用申诉。**

如果你们采购的工具写着“Claude API 零留存”，后来供应商却来问某条请求为什么被标记，先问他两件事。**这条请求走的是哪个工作区？那份安全数据存放在谁的云账号里？**

[12 月 17 日的公告](https://claude.com/changelog/enterprise-frontier-safeguards-for-platforms-beta)说，获批的服务商现在可以为符合条件的客户提供 EFS 零数据留存，仍在测试。这里的零留存指 Anthropic 不保留适用请求的提示和回答。自动安全检查仍会运行，遇到疑似违规时，负责复核的团队可能收到一张 `Safety Case`，下文叫审查单。

## 同一个平台买的服务，谁能看到什么？

先看[官方对 EFS 范围的说明](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview)。启用了 EFS 的工作区里，Messages API 的请求受这项安排覆盖。加密的安全数据会写进服务商或客户自己持有的云存储桶。持有存储桶的团队也不能直接打开这些加密副本，逐条翻看所有请求。

出了审查单，负责的团队可以按单子里的消息编号核对相关记录。**负责复核的人可以查这张单涉及的消息，不能靠这项权限翻阅所有加密副本。** [平台管理文档](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms-manage-customers)还提醒，一张单可能列出不同客户的消息，服务商把材料交给客户前，必须先筛出属于这家客户的部分。

| 安全数据放在哪 | 谁调查、谁回复 |
| --- | --- |
| 服务商的云账号 | 服务商团队负责。若不处理，客户或服务商的访问都可能受影响。 |
| 企业客户自己的云账号 | 客户自己复核并回复，服务商仍是联络人，不能替客户回单。 |

所以，采购时只问“支不支持零留存”还不够。请服务商确认[本企业是否实际启用 EFS](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms)，再核对应用自己有没有保存会话。通过 Files API 上传的文件、批处理结果、代码执行容器等另有存储规则。不能拿一份 Messages API 说明替它们作保证。

## 邮箱里一直没消息，七天从什么时候算？

[官方审查流程](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/flagged-cases)写的是从单子里的 `created_at` 算起，**七个自然日内**回复。举个例子，周五发出的单，周一第一次看到，周末这两天也算在内。Anthropic 创建审查单时不会自动逐单通知。负责的团队要检查约定的存储位置或通过 Safety Cases API 查新单，别只等邮件。

如果公司接受条款时还确认了文档里的项目要求，另有收到告警后 48 小时内响应、七天内报告结果的要求。先核对自己签的是哪种安排，别把 48 小时套到所有客户身上。

1. **先调查。** 对照工作区、消息时间、涉及的业务和[使用政策](https://www.anthropic.com/legal/aup)。提示有潜在问题，仍需核实实际用途。
2. **再回复。** 确认误判可回 `no_violation`。确认违规就先采取措施防止再次发生，再如实回 `violation`。第一份有效回复会结单，之后不能补改。官方不要求附上员工姓名或整段对话。
3. **来不及查完。** 在期限前联系 Anthropic 客户团队。即使提出延期，单子仍会按时关闭。七天内没有有效回复，单子会关闭，访问有可能被暂停。关闭不等于复核通过。

## 已经调不通 API，先找谁？

先让服务商核对[客户资格和工作区状态](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms-manage-customers)。资格被撤回时，该客户在 EFS 工作区的请求会被拒绝。单凭一次请求失败，判断不了是不是因为审查单逾期。

[官方暂停说明](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/flagged-cases)也提到，极少数情况下，发现明确的故意危害行为，调查期间就可能限制访问，范围可以小到单个用户。七天是回单时间，不能当成保证不停用的宽限期。

通过第三方接入的客户先联系服务商。负责处理的团队向 Anthropic 客户团队申请恢复时，提供审查单编号，无需附上整段对话。如果审查单还开着，仍要按流程回复。不要在公开求助帖里贴编号或客户对话。若受限的是个人 Claude 账号，请看[个人申诉入口](appeal.md)。

[返回手册](../README.md)
