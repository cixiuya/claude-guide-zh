---
title: "Claude Desktop 的设备检查关了，为什么电脑里还有这个文件？"
description: "核对 Anthropic 员工的回应、旧版 Windows 测试记录和 12 月 28 日两套新版安装包。解释 136 个字段从哪来，怎么看自己的版本，怎么查账号是否受影响。"
---

# Claude Desktop 的设备检查关了，为什么电脑里还有这个文件？

**2026 年 12 月 29 日核查 · 适用于使用 Claude Desktop 的个人和团队。文中时间均为北京时间。**

12 月 28 日凌晨，Anthropic 的 Addy Osmani 说，Claude Desktop 在部分账号上做过设备检查测试，已经关了。当天还有人打开 `20.3155.1` 的安装包，里面的 `umber-finch.bin` 明明还在。

**这两件事能同时成立。** 关掉测试，旧安装包里的文件不会跟着消失。换个方向看，今天更新完找不到文件，也回答不了上周你的账号有没有参加测试。

## 哪些版本还带着它？

[独立核查这件事的 Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/) 对比了 Mac、Windows 和 Linux 三个平台的安装包。按它实际拿到的样本，结果如下。

| Claude Desktop 版本 | 安装包里的 `umber-finch.bin` |
| --- | --- |
| 12 月 24 日的 `20.3155.1` | 还在 |
| 12 月 28 日的 `20.3155.2` | 没找到 |
| 12 月 28 日的 `19.39161.8` | 也没找到 |

最早披露这项检查的研究者也更新了[原报告](https://github.com/LiteLoaderCC/claude-risk-control-report)。12 月 28 日 20:43 先补了 Mac 的结果，20:53 又补了 Windows。[这份逐项复核表](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/384a163e14c9ee3724a04c7a1554b7a73936c80f/evidence/umber-finch/20.3155.2/verification.json)列的是 `20.3155.2` 的 macOS arm64 和 Windows x64 两个包，结果和上表相符。两个时间是更新记录的提交时间。

为什么还要看 19 开头的版本？[Sulat 核查当天](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)，Mac 和 Windows 的更新列表指向 `19.39161.8`，从官网下载的 Windows 安装包却是 `20.3155.2`。只比开头的数字，容易以为自己漏了更新。两版查的都是这一个模块，其他遥测有没有变化还得另查。

## 那句「已经关闭」，谁说的？

12 月 28 日 03:55，Osmani 在 [X 上回复](https://x.com/addyosmani/status/2137276318526148657)，测试是为了发现批量养号和转卖 Claude 使用权的情况。他说这次测试没读聊天，已经关闭。如果决定正式采用，会再说明做法。**这是他发回复的时间，具体几点关的没有公布。**

这次未能直接加载 X 正文，核对了[英文原帖留存](https://nitter.gq/addyosmani/status/2137276318526148657?Ob=jEnQku3vlS58DQ98jZ4&s=20)和 [LINUX DO 留下的截图](https://linux.do/t/topic/3442474)。他在[后续回复](https://x.com/addyosmani/status/2137377593381032216)里又说，自己没参与这项改动，得知后推动了关停。[The Next Web 的追踪报道](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)保留了两次回应。

[个人条款第 2、3 节](https://www.anthropic.com/legal/consumer-terms)本来就限制共享账号和转售服务。员工解释了测试目的，没公布哪些账号参加过，更没公布按哪个字段处罚账号的新规则。

## 网传「上传 136 项」，136 是怎么数的？

[X 上流传的清单](https://x.com/WildVariable01/status/2137028909870858703)引用了同一份[第三方报告](https://github.com/LiteLoaderCC/claude-risk-control-report)。清单后半段还列了命令行版的内容，不能把整张表当成桌面版的一次上报。回到报告第一章，里面有三个数字，数的东西各不相同。

| 数字 | 研究者在哪里看到的 |
| --- | --- |
| 26 个检查项 | 一次 Windows 登录后的网络记录里，服务器发给客户端的列表。方向是从服务器到电脑 |
| 153 次查询 | 研究者拿 `20.3155.1` 在自己的测试环境里离线运行，程序向本机查询信息的次数 |
| 136 个字段 | 上面那次离线运行生成的报告里有多少个字段，包括硬件、网络和系统安全状态等信息 |

拿「监控键盘」来说，研究者查到的是主窗口里 5 秒内有几次键盘和鼠标事件。这个计数能反映当时有没有操作，光看次数读不出你打了哪几个字。

[独立分析](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)也描述了客户端把检查结果发回去的流程。研究者在原报告里特别说明，离线生成的那份报告只反映测试进程自身。**现有材料不能确认你的电脑发了哪些字段、服务器收到了哪些、保存了多久，更不能据此认定某次封号的原因。**

[Anthropic 隐私政策](https://www.anthropic.com/legal/privacy)列出了设备标识、操作系统和时区等信息，也提到防范欺诈和滥用。政策没有逐项确认网上这份清单。这里的数字只对应这次 Windows 样本，别套到 Mac、网页版、手机或单独运行的 Claude Code 上。

## 想知道自己的账号有没有参加过，怎么查？

12 月 29 日 03:12，[一家德国公司的用户在 GitHub 留言](https://github.com/anthropics/claude-code/issues/121066#issuecomment-8161361528)。他说公司一台 Windows 电脑从 15 日到 28 日装过这个模块。他还对比了当天的用户目录和 21 日的系统快照，两处都没找到他要查的另一份记录 `umber-finch.json`。但按他自己的分析，有的检查不留这份记录。他最后问的，正是公司怎么才能查到哪些账号参加过。

这条留言记录的是用户的排查过程。你要查哪一件事，决定了接下来该找谁。

1. **查现在装的版本。** 打开「关于 Claude」记下完整版本号。按[官方更新说明](https://support.claude.com/en/articles/10065433-install-claude-desktop)，Mac 从 Claude 菜单、Windows 从帮助菜单选「检查更新」。稳定版和最新版收到更新的时间可能不同。公司统一管理的电脑，先跟管理员核对安装渠道。
2. **查过去的数据。** 按[隐私政策第 4 节](https://www.anthropic.com/legal/privacy)列出的方式私下提交请求，写明使用日期、时区、系统和版本。可以直接问「这段时间我的账号是否参加过桌面设备检查？贵方收到并保留了哪些与我关联的数据？我能否访问或申请删除？」别在公开帖里贴整份日志和设备标识。
3. **查已经收到的暂停通知。** 保留原邮件，按[官方复核入口](https://support.claude.com/zh-CN/articles/8241253)说明当时的实际用途和经过。上次那[两位都在出事当天打开过桌面版的用户](signup-login.md)，一位先收到暂停提示，一位先被要求验证。这次的安装包对比也解释不了他们各自的处理结果。

[安卓端的设备检测另看这里](claude-android-device-checks.md) · [账号申诉与恢复](appeal.md) · [返回手册](../README.md)
