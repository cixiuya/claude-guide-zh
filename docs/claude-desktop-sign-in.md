---
title: "Windows 上 Google 登录完了，Claude Desktop 为什么还在催我重新登录？"
description: "对照 Windows 11 上 Claude Desktop 三次重新登录的日志，分清浏览器授权、桌面应用回到前台和保存登录状态。附桌面版和内置 Claude Code 版本查法。"
---

# Windows 上 Google 登录完了，Claude Desktop 为什么还在催我重新登录？

**2026 年 12 月 23 日核查 · 适用于Windows 上通过 Google 登录 Claude Desktop，反复看到 Claude Code 重新登录提醒的用户。**

Edge 里的 Google 登录走完了，Claude 也回到最前面。刚要接着写代码，又跳出来一句 `Sign in again soon to keep using all Claude Code features.`

北京时间 12 月 23 日 07:05，[一位 Windows 用户在 Claude Code 仓库报了这个问题](https://github.com/anthropics/claude-code/issues/119752)。他数了十次没能保存登录状态的尝试，第十一次才成功。**浏览器把 Claude 窗口叫回来，和桌面应用把这次登录存下来，是两步。** 这条提醒本身看不出账号被停用。

## 第十一次多了什么？

当事人用 Windows 11 家庭版，Claude Desktop 版本是 `19.56994.1.0`，内置 Claude Code 是 `2.1.355`。下面三次都发生在他电脑显示的 12 月 22 日。[原帖日志](https://github.com/anthropics/claude-code/issues/119752)没标时区，表里保留当地钟点。

| 打开浏览器 | 桌面端离开登录页 | Claude 窗口回到前台 | 回来时有没有保存登录状态 |
| --- | --- | --- | --- |
| 17:41:28 | 17:41:55 | 17:43:17 | 没看到保存记录 |
| 17:55:06 | 17:55:28 | 17:58:42 | 没看到保存记录 |
| 18:02:42 | 18:02:48 | 18:02:47 | 18:02:47 出现保存记录，这次登录成功 |

前两次，窗口回来时，应用离开登录页分别已有 1 分 22 秒和 3 分 14 秒。最后一次，窗口回来、保存登录状态都在同一秒，下一秒才离开登录页。

有条反例在原帖最下面。17:06:14 那次，应用还留在登录页，照样失败。作者也说明，这是事后对日志，没做控制变量测试。不能据此认定切回会话就是唯一原因，或一定要在五秒内完成授权。

## 先看卡在浏览器，还是回到了桌面又弹窗

1. **Google 页点了继续，没动静。** 先按[登录说明](https://support.claude.com/zh-CN/articles/13189465)核对原来的 Google 账号，试一下同一账号能否登录网页版。楼主说 Edge 从 143 更新到 159 后，才过了这一步。后面桌面端仍有失败，不能把 159 当成最低要求。
2. **浏览器在等你允许打开 Claude。** 从桌面应用主动发起一次登录，先让它停在登录页，去浏览器完成授权。确认是刚才自己发起的登录，再同意打开 Claude。回来后看原会话能否继续、弹窗还在不在。一次只走一遍，方便对时间。
3. **网页能用，回来还弹。** 记下弹窗第一句、弹出时间和时区、浏览器版本，以及回来时应用在哪个页面。通过[帮助中心的支持入口](https://support.claude.com/zh-CN/articles/9015913)在同一条对话里补充结果。不要把浏览器的回跳地址、Cookie、会话密钥或整份日志贴到公开区。

## 明明更新了，为什么版本还是旧的？

[桌面版说明](https://code.claude.com/docs/en/desktop#check-your-version)把版本分成两处。Windows 在 **Help → About Claude** 看应用版本，在 Code 标签页的本地会话里输入 `/status` 看 Claude Code 那一行。终端安装的 `claude` 可以是另一个版本，更新终端不会替桌面应用更新。

桌面端用 **Help → Check for Updates**，通过 Microsoft Store 安装的去商店更新。更新后新开一个本地会话再看。北京时间 23 日 02:45 发布的 [Claude Code 2.1.356](https://github.com/anthropics/claude-code/releases/tag/v2.1.356)只概括提到修复和稳定性改进，没有点名这次登录问题。

截至核查，[状态页](https://status.claude.com/)在 UTC 12 月 22 日、23 日的记录里没有列出这起故障。[另一宗桌面登录反馈](https://github.com/anthropics/claude-code/issues/93014)明确记录了 `403` 和 `session_stale_relogin`，这次贴出的三段里没见到这组提示。两个帖子都提到重新登录，目前没有证据证明是同一个问题。

如果登录页明确显示账号已停用，按[官方申诉说明](https://support.claude.com/zh-CN/articles/8241253)复核。只在终端每发一句就报 401 的，另看[Claude Code 登录过期](claude-code-login.md)。

[返回手册](../README.md)
