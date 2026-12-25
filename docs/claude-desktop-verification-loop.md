---
title: "Claude 桌面版循环验证，必须退回旧版才能打开吗？"
description: "Windows 10 用户复测 Claude Desktop 19.56994.1 已能打开，Windows 11 用户在旧版恢复。对照验证记录和回帖时间，分清桌面 403、登录问题和账号停用。"
---

# Claude 桌面版循环验证，必须退回旧版才能打开吗？

**2026 年 12 月 25 日核查 · 适用于 Windows 和 macOS 上打开 Claude Desktop，勾选真人验证后又回到原页面的用户。**

Claude Desktop 写着“正在验证您是否是真人”。等几秒，勾一下，窗口刷新，刚才勾过的框又空了。换到同一台电脑的浏览器，Claude 却能正常回话。

12 月 23 日，[LINUX DO 楼主贴了这个画面](https://linux.do/t/topic/3411887)，[五楼](https://linux.do/t/topic/3411887#post_5)又确认网页版能用。12 月 24 日，一位 Windows 10 用户补了个关键结果，**前一天反复验证的新版，第二天同一个版本就能进了。** 另一台 Windows 11 电脑恢复时用的却是旧版。只看桌面窗口的 403，没法判断账号是否被停用，也没有依据要求大家统一退版。

## 新版 `19.56994.1` 后来还能用吗？

**12 月 25 日补核。** [一位 Windows 10 Pro 22H2 用户](https://github.com/anthropics/claude-code/issues/119841#issuecomment-7983832575)用的是 EXE 安装版。12 月 23 日，他在同一台机器上试过 `19.56994.1` 和 `19.39161.7`，两个版本都在循环，浏览器和 Claude Code 终端还能用。

他还把两次本地记录贴了出来。换成北京时间，第一次是 15:14:37 写入验证 Cookie，15 秒后页面又报 403。换了新的存储环境，15:21:30 又写入一次，4 秒后还是 403。他特别说明，没确认桌面端重载时有没有把这条 Cookie 发出去。看到本机存下了它，还差下一次请求的记录。

北京时间 **12 月 24 日 09:52**，[同一个人回到原帖](https://github.com/anthropics/claude-code/issues/119841#issuecomment-8016692996)，明确说 `19.56994.1` 主窗口能正常加载，验证循环消失了。前一天回退版本、清缓存都没解决。09:52 是他发回复的时间，没法精确到服务在哪一分钟恢复。

## 升级后就坏了，退回去能好吗？

[另一位楼主](https://linux.do/t/topic/3412602)说，桌面端更新后进不去，网页点一下就过了。他在[四楼](https://linux.do/t/topic/3412602#post_4)说先用终端。[二楼](https://linux.do/t/topic/3412602#post_2)也有人求助，正是前一个帖子的楼主。这两条只能算同一个人的经历。

再看 GitHub 上[另一位 Windows 11 用户的记录](https://github.com/anthropics/claude-code/issues/119841#issuecomment-7985882640)。这台用的是 MSIX 安装版。他把原来的版本装了回去，过了几个小时，又回来报了一次结果。下表把他写的 UTC 换成了北京时间。

| 时间 | Claude Desktop 版本 | 这台电脑上发生了什么 |
| --- | --- | --- |
| 12 月 23 日 11:58 | `19.39161.7` | 能启动，能登录 |
| 12 月 23 日 12:46 | `19.56994.1` | 自动更新后，第一次出现 403，开始循环验证 |
| 12 月 23 日 13:35 | 换回 `19.39161.7` | 同一个早上能用的版本也卡住了，Chrome 和 Claude Code 终端仍能用 |
| 12 月 24 日 00:20 | 仍是 `19.39161.7` | [重开桌面版后正常登录](https://github.com/anthropics/claude-code/issues/119841#issuecomment-8000072443)，没再装别的版本 |

他最后一次看到验证日志是 23 日 21:40，下一次确认能登录是 24 日 00:20。中间哪一分钟恢复的，他没测。他没再试新版。前面确认新版能用的是另一位用户，两台电脑的记录不能拼成同一个人的升级测试。

[Mac 上的报告](https://github.com/anthropics/claude-code/issues/119841)也有相似症状，Chrome 正常，桌面窗口勾完又重来。**12 月 24 日 09:22**，[一位 Mac 用户回帖](https://github.com/anthropics/claude-code/issues/119841#issuecomment-8015931076)说没做改动，回来打开就能用了。09:22 是发帖时间，回复里没写恢复时的版本。

## 第一张工单已经关了，怎么还有人在报错？

[最早这张 Windows 工单](https://github.com/anthropics/claude-code/issues/119808)里，用户还没登录就遇到验证。他贴的日志里，桌面应用加载 `claude.ai` 时收到 403，随后检测到 Cloudflare 的 Turnstile 验证框。另一位用户把过程写得更具体，[勾完显示验证中，接着页面重载，框又空了](https://github.com/anthropics/claude-code/issues/119808#issuecomment-7982341942)。

12 月 23 日 14:41，发帖人自己关闭了工单。15:17，[Mac 用户另开跟踪帖](https://github.com/anthropics/claude-code/issues/119808#issuecomment-7983569107)。截至 25 日早上核查，[Claude 状态页](https://status.claude.com/)没有列出对应事故，也没给出修复版本。把工单的关闭时间当成官方修好问题的时间，会比后面的反馈早好几个小时。

[Cloudflare 的说明](https://developers.cloudflare.com/cloudflare-challenges/reference/supported-browsers/)提到，应用内嵌的浏览器处理验证时可能和普通浏览器表现不同。[排查页](https://developers.cloudflare.com/cloudflare-challenges/troubleshooting/challenge-solve-issues/)还列了连接不稳、脚本受阻等可能性。仅凭截图，没法在这几种原因里选定一个。

## 看到 403，先找它出现在哪一步

- **勾完真人验证又回到原处。** 保存未完成的工作，完全退出应用再打开一次。用平时的登录方式在同一台电脑上确认网页能否正常对话。查[桌面版版本](https://code.claude.com/docs/en/desktop#check-your-version)，Windows 看 Help → About Claude，Mac 看 Claude → About Claude。记下出错时间和时区，不急着清数据或换版本。
- **已经去浏览器做完 Google 登录，切回来又让登录。** 这时已经过了前面的加载步骤，另查[桌面端有没有保存登录状态](claude-desktop-sign-in.md)。
- **终端请求返回 `403 permission_error`。** [官方 API 错误表](https://platform.claude.com/docs/en/api/errors)说的是请求资源的权限。看[当前凭据、组织和工作区](claude-code-login.md)，别把请求被拒和窗口加载失败混成一件事。
- **登录后明确显示停用，或列出了暂停的组织。** 这时再按[官方说明](https://support.claude.com/zh-CN/articles/8241253)申请复核。

网页能用、桌面端仍在循环的，走[Claude 支持](https://support.claude.com/zh-CN/articles/9015913)，写清系统、桌面版本、网页对照结果和第一条错误。页面若有 Ray ID，只在官方私密工单中提供。公开求助别贴完整日志、登录链接或 Cookie。

[返回手册](../README.md)
