---
title: "Claude Code 定时任务返回 200，怎么连第一步都没跑？"
description: "一位开发者两次触发 Claude Code 云端任务，都收到 200 和会话链接，打开才看到 Weekly limit reached。对照 API 文档分清每小时触发次数和套餐周用量。"
---

# Claude Code 定时任务返回 200，怎么连第一步都没跑？

**2027 年 1 月 1 日核查 · 适用于通过 API 触发 Claude Code 云端定时任务的用户。发帖时间为北京时间。**

1 月 1 日 01:40，[一位开发者在 GitHub 报了个问题](https://github.com/anthropics/claude-code/issues/121767)。他们的服务隔了几分钟，先后两次触发 Claude Code 云端任务，接口两次都回了 `200 OK`。每次任务开工，第一件事就是记一笔。等了五分钟，两笔记录都没出现。

点开返回的链接，先看到 `Initialized session`，接下来就是 **`Weekly limit reached`，本周用量已到上限。**

如果你也用脚本、流水线或告警系统触发 Claude Code，**收到 200 可以记「会话已创建」。至于有没有开工、最后做成了什么，要另查。** [官方接口说明](https://platform.claude.com/docs/en/api/claude-code/routines-fire)写得很具体，会话建好就返回，不等会话跑完。

## 这两次请求，哪里写了额度不够？

[发帖人贴出的响应](https://github.com/anthropics/claude-code/issues/121767)里只有三样东西。类型是 `routine_fire`，另外两个字段是会话编号和会话链接。限额和重置时间都写在打开后的会话页上。

他用的是服务器发出的 HTTP 请求，账号已用完周额度，也没开额外用量点数。页面给的是 1 月 2 日早上 6 点重置，没注明时区，别拿这个钟点算自己的等待时间。01:40 是发帖时间，两次调用的具体时刻没有公布。

[Claude Code 现在把这类云端任务叫 Scheduled tasks](https://code.claude.com/docs/en/routines)，原来的名字是 Routines，所以接口路径里还保留着 `routines`。这次讨论的是用 API 触发任务，跟电脑上本地定时跑命令分开看。

## 超限什么时候会回 429？

有两笔用量要查。一笔是这一小时按了几次启动，另一笔是账号还剩多少套餐额度。

| 碰到的情况 | 该看哪里 |
| --- | --- |
| 同一任务短时间内触发很多次 | [任务的每小时上限](https://code.claude.com/docs/en/routines#usage-and-limits)是 30 次，API 触发、网页点 Run now、让一次性任务再跑一次，共用这 30 次 |
| 服务轮流触发很多不同的任务 | 一个账号名下的所有云端任务共用每小时 100 次 API 触发额度，和网页 Run now 的账号次数分开算 |
| 只触发了两次，但周额度已经用完 | 任务会和日常交互共用套餐用量。没有可用的额外点数时，到了套餐上限，后续运行会被拒绝，直到用量窗口重置 |

[接口错误表](https://platform.claude.com/docs/en/api/claude-code/routines-fire)把 `429` 和 `Retry-After` 写在每小时触发次数这一项。[任务文档](https://code.claude.com/docs/en/routines#usage-and-limits)说套餐耗尽后会拒绝继续运行，没规定一定要在创建会话这一步返回 429。

发帖人希望接口直接告诉他额度不够。这是他提的改进建议。截至核查，问题单里没有维护者确认原因，也没有重置后的追更。我们没有用他的账号复现，不能据此断定每个账号都会收到 200，或这两次任务会在额度恢复后自动补跑。

## 任务没动，先查这三处

1. **打开这次返回的会话链接。** 查 `claude_code_session_url`，看初始化之后有没有工具调用、明确报错和最终结果。也可以去[云端任务列表](https://claude.ai/code/routines)看运行记录。没有链接时，按[官方说明](https://code.claude.com/docs/en/routines)用 `/schedule` 询问对应任务最近几次的运行情况。
2. **对上任务所属账号。** 到[用量页](https://claude.ai/settings/usage)看周用量和重置时间。真收到 429，就按响应里的 `Retry-After` 安排重试。会话里已写明周额度用完，隔几秒再发一次解决不了。额外点数涉及[另行计费](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)，排查时不用先充值。
3. **看实际交付。** 比如让它给一个 PR 写审查意见，先查该 PR 上有没有这次评论，再决定是否补跑。调用端可以把「建好会话」「任务开工」「已发出评论」分开记，最后一项用评论链接核实。只收到 200 就发成功通知，漏掉的正是本例这种情况。

还有一个限制。[触发令牌](https://platform.claude.com/docs/en/api/claude-code/routines-fire)只能触发对应任务，没有读取会话或账号数据的权限。需要[联系支持](https://support.claude.com/zh-CN/articles/9015913)时，说明时区、触发时间、返回码、页面第一句提示和迟迟没出现的结果。公开发帖请遮住令牌、会话编号和完整链接。

[终端和 CI 报 401、403 或 429](claude-code-login.md) · [订阅和 API 账单怎么分](claude-code-billing.md) · [返回手册](../README.md)
