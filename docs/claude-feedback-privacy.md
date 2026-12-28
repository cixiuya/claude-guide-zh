---
title: "Claude 的「帮助改进模型」变灰，点反馈还会把对话发出去吗？"
description: "用过 Claude Science 的个人用户报告隐私开关变灰。对照官方文档，看聊天评价、Claude Code 的 /feedback 和会话评分各自会发送什么。"
---

# Claude 的「帮助改进模型」变灰，点反馈还会把对话发出去吗？

**2026 年 12 月 28 日核查 · 适用于 Claude 个人账号的网页、桌面端及直接使用个人订阅登录的 Claude Code。**

「此账号不可用」这几个字，有人是在 Claude 隐私设置里看到的，有人是在 Claude Code 里想报个错，连反馈框都没弹出来。两人看到的英文一模一样，都是 `Not available for this account`。

**想知道会不会把整段对话发出去，先看点的是哪个按钮。** 给网页回复点踩并提交反馈，或用 Claude Code 的 `/feedback` 成功提交报告，都会连同当前对话一起发送。只回答终端里「这次会话用得怎么样」那道评分题，官方说只记评分。隐私开关变灰，单凭这点还看不出哪次反馈发成功了。

## 这三个人分别卡在哪一步？

以下按北京时间列出公开发帖时间。用户说自己哪天试了某项功能，沿用他们的自述日期。

- **12 月 22 日 17:36**，[一位 Ultra 用户在旧帖跟进](https://github.com/anthropics/claude-code/issues/109663#issuecomment-7945622603)。他能找到的最后一条评分是 12 日，14 日在网页上打开过 Claude Science，看了一个示例项目，后来移除了插件。22 日再查，模型改进开关显示关闭，也不能改。他说 Science 那边已经显示可以重新开启，隐私开关却仍锁着。
- **12 月 26 日 18:55**，[Windows 用户](https://github.com/anthropics/claude-code/issues/120666)说自己用的是个人套餐和 Claude Code 2.1.358。输入 `/feedback` 或 `/bug`，该出现反馈框的地方弹出上述提示。点「了解更多」，打开了 Claude Science 数据说明。
- **12 月 27 日 12:11**，[另一位 Mac 用户](https://github.com/anthropics/claude-code/issues/120812)说 11 月开通过 Claude Science。同一账号在网页和 Mac 桌面端打开 `Settings → Privacy`，`Help improve our AI models` 都是灰的。他还提到终端，填的版本也是 2.1.358，但复现步骤只写了网页和桌面端，没附终端日志。

第一位用户明确说自己看到的是「关闭且锁定」。第三位主要描述不能改。第二位压根没走到填写反馈那一步。相同的提示还不能说明所有人的开关都处在同一位置，也不能证明开过 Science 就一定会锁，或某个版本强制开启了训练。

## 「了解更多」跳到 Science，究竟写了什么？

[Claude Science 数据说明](https://claude.com/docs/claude-science/how-claude-science-works-with-your-data)开头讲的是独立桌面版向 Claude 迁移。个人用户从 2026 年 12 月 16 日起无法再访问独立版，企业版另有期限。别只看开头，往下找 `Rated chats` 和 `Claude Code feedback`。这两段专门提到了**用个人账号使用过 Science 的人**，也写到了在普通 Claude 网页、桌面端和终端里提交的反馈。

| 你做的动作 | 在这个入口提交了什么 | 官方写的保留时间 |
| --- | --- | --- |
| 网页或桌面端给某条回复点赞、点踩并提交反馈 | 当前整段对话，可能包含前面贴的内容、偏好和自定义样式 | [隐私中心](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)写的是最长 5 年 |
| Pro、Max 或 Ultra 用户在 Claude Code 里提交 `/feedback` 或 `/bug` | 反馈报告和当前整段对话 | [Claude Code 数据说明](https://code.claude.com/docs/en/data-usage)写的是对话记录保留 5 年 |
| Claude Code 问 `How is Claude doing this session?`，只给分或跳过 | 只记这次评分选择，这一步不附对话 | [会话评分说明](https://code.claude.com/docs/en/data-usage#session-quality-surveys)写明，首次评分不收集对话记录 |

比如你在第一轮贴过一张客户对账表，聊了十轮后只是想给最后一句错别字点个踩。通过第一种入口提交反馈时，要把第一轮的内容也算进去。连接器里的原始资料本身不随这类反馈发送，已复制到聊天中的内容却可能包含在内。

## 给完分，又多问了一句

终端有时还会单独问，能否让 Anthropic 查看本次会话记录。**到了这里，上一题的打分已经结束了。**

按[官方对第二步的说明](https://code.claude.com/docs/en/data-usage#session-quality-surveys)，直接用个人订阅登录时，选 `Yes` 会上传本次对话、子代理的对话记录和磁盘上的原始会话日志。系统会遮盖能识别的密钥和令牌格式，源码、文件内容及其他对话会按原样发送。这样分享的对话记录最多保留 6 个月。选 `No` 可拒绝这次分享，`Don’t ask again` 还会停掉后续追问。

官方明确说，这项会话调查及跟随它分享的记录不会改变训练偏好，也不能用来训练模型。这个说明只适用于这项调查。别把六个月套到上面的点踩或 `/feedback` 上。

## 开关改不了，怎么确认现在生效的是哪一项？

按[官方设置说明](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings)，正常关闭后，新聊天和编程会话不再用于今后的模型训练，过去存下来的会话也停止用于后续训练。已经开始的训练和已经训好的模型不受影响。[隐私中心](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)还单列了安全审核、另行同意和主动提交反馈的情况。

如果开关是灰的，先看它显示开还是关。记下账号套餐、客户端版本、看到提示的时间和所在页面。向[官方支持](https://support.claude.com/zh-CN/articles/9015913)分开问两件事。

1. 我的个人账号当前生效的模型改进设置是开还是关？为什么无法自行修改？
2. 我的反馈入口是否可用？如果提交前就被拦下，该从哪里单独报告故障？

只想说明开关点不动，一张裁掉邮箱、头像和侧栏项目名的局部截图就能说明问题。无需把整段工作对话放进公开 Issue。

[Claude 个人主页与作品的公开范围](claude-profile-privacy.md) · [返回手册](../README.md)
