---
title: "Claude Code 换到 Opus 5.6 就报 400，公司签的零留存还算数吗？"
description: "Claude API 调用 Opus 5.6 提示需要开启数据留存，先查模型版本、组织资格和工作区。说明哪些请求受影响，以及怎样保留现有零留存安排。"
---

# Claude Code 换到 Opus 5.6 就报 400，公司签的零留存还算数吗？

**2026 年 12 月 22 日核查 · 适用于用 Claude API、Claude Code 或云平台访问 Opus 5.6 的组织，尤其是有零数据留存（ZDR）约定的团队。**

昨天配置里写着 `opus`，今天还是 `opus`，怎么突然要公司同意留数据了？先在出错的 Claude Code 会话里输入 `/status`，看看实际跑的是哪个版本。

北京时间 12 月 22 日 03:35 发布的 [Claude Code 2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)，把多数套餐和服务商的默认 Opus 换到了 5.6。[官方模型表](https://code.claude.com/docs/en/model-config)里，`opus` 是会随版本更新的别名。Enterprise 默认没有开放 5.6，管理员允许后，`opus` 才会指向它。设置里写死的模型 ID 会保留。

**原来的零留存约定能不能用在 5.6 上，要看公司签的是哪一种、是否符合新模型的条件。** 5.5 一直能用，也要查这一步。 遇到下面这句，先请管理员确认资格，别为了试新模型改动整个工作区的数据设置。

## 先看 400 后面那一行

[Claude API 文档](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)给出的例子是 HTTP 400，类型为 `invalid_request_error`，其中这句话最关键。

> In order to access this model, your organization or workspace must have data retention enabled.

这句话指向当前组织或工作区与模型的留存要求。只看到 `400 status code (no body)`，就没有这条线索。[迁移指南](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)还列了其他会报 400 的情况，比如请求显式关闭思考。走 Google 托管的 Claude Models on Google Cloud 时，项目没开数据共享、也没有获批的零留存例外，可能遇到的是 403。先对照接入平台，别把这些报错都算成封号。

## 这次具体改了什么？

[Anthropic 的服务专项条款第 F 节](https://www.anthropic.com/legal/service-specific-terms)早已写明，部分模型有单独的留存和安全审查要求。12 月 21 日，[官方名单](https://support.claude.com/en/articles/15425695-covered-models)加上了 **Opus 5.6**。[当天的公告](https://claude.com/changelog/claude-opus-5-6-data-retention)明确说，直接调 API 和通过云平台使用都要核对资格。同期发布的 Sonnet 5.6 和上一版 Opus 5.5 都不在这份名单里。

按[留存说明](https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models)，默认会保留这类模型的输入和输出 30 天，涉及安全调查或法定义务的记录可能更久。个人 Free、Pro、Max、Ultra 用户用自己的套餐登录 Claude 或 Claude Code，原来的数据处理方式没有因为这次公告改变。

| 你们原来怎么接入 | 升级前先查什么 |
| --- | --- |
| 标准留存的 Claude API 组织 | 已满足这项留存要求。若还是 400，逐字看错误正文，别反复找留存开关。 |
| 原有零留存协议（Legacy ZDR） | 请客户团队确认 Opus 5.6 是否获批、用途是否覆盖、还要不要接受额外条款。内部自用和向客户提供可直接输入提示的产品，要求有区别。没有客户团队的，按[官方资格说明](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#use-claude-opus-5-6-under-legacy-zdr)核对申请入口。 |
| 已启用企业前沿安全保障（EFS）的工作区 | [迁移指南](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)允许在这项安排下使用 Opus 5.6。要确认这次请求确实走了该工作区，安全数据由谁保管另看 [EFS 专题](enterprise-frontier-safeguards.md)。 |

## 业务还得跑，又不能改客户的留存约定

1. **先保留原设置。** 公司允许使用 Opus 5.5 的，可以按 [Claude Code 的零留存说明](https://code.claude.com/docs/en/zero-data-retention#model-availability-under-zdr)，在当前会话运行 `/model claude-opus-5-5`，再用 `/status` 核对。下一次启动又变回去，让管理员查启动参数和 `ANTHROPIC_DEFAULT_OPUS_MODEL`。
2. **查对工作区。** 用 API 密钥接入时，让管理员核对这把密钥属于哪个工作区，再到 [Claude Console](https://platform.claude.com/data-controls/retention)看对应设置。通过云厂商接入的，查实际使用的账号、项目和区域。不要把密钥发给别人查。
3. **确实要试 5.6。** 先确认哪些业务允许留存。需要分开的，按[工作区说明](https://support.claude.com/en/articles/16824617-turn-on-data-retention-for-a-workspace-in-a-zero-data-retention-organization)使用单独的工作区。打开留存会覆盖该工作区之后的 API 请求，连发给旧模型的请求也算。此前的请求和其他工作区不受这次设置影响。使用客户管理加密密钥的工作区，开启后还不能再关闭。

[Claude Code 登录和网关排查](claude-code-login.md) · [返回手册](../README.md)
