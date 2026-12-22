---
title: "Claude Code 第一次发文件问了我，第二次怎么没问？"
description: "核对 Claude Code 2.1.354 本地文件传输。首次上传的确认范围、三个例外、组织开关和停止发送后的检查步骤。"
---

# Claude Code 第一次发文件问了我，第二次怎么没问？

**2026 年 12 月 22 日核查 · 适用于在电脑上用 Claude Code 交互会话，通过已连接的应用收发文件的用户。**

假设你让 Claude Code 把一份 PDF 附到工单里，第一次弹窗问了。下午换个会话，再往同一个工单系统发一份表格，还会再问吗？

**不一定。** [Claude Code 的权限说明](https://code.claude.com/docs/en/mcp#approve-files-sent-to-a-connector)把首次确认记在这台电脑和对应的连接器上。同一台电脑后来再往它发文件，能不能直接发，要看当前权限模式和规则。新开一个会话，也可能沿用之前的决定。

## “第一次”到底按什么算？

[12 月 18 日的产品公告](https://claude.com/changelog/files-now-work-with-connectors)介绍了通过连接器收发文件。北京时间 12 月 22 日 03:35 发布的 [Claude Code 2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)把本地发送和保存列进了版本记录，覆盖终端、VS Code 和桌面应用的 Code 会话，命令行的 `-p` 模式不在其中。

[开发文档](https://code.claude.com/docs/en/mcp#file-transfer-requirements)还记载了从 2.1.333 开始的测试版要求。2.1.354 是这次发布记录的版本，不能据此认定以前的版本都传不了文件。下表看的是从本机发送文件时的确认规则。

| 你做的事 | 发送前会怎样 |
| --- | --- |
| 这台电脑第一次通过通用文件传输往工单系统发文件 | 即使开着自动模式，也会先询问。如果当前模式不允许询问，这次传输会失败。 |
| 换了另一张工单，仍然发给同一个连接器 | 工单号变了，连接器没变。如果权限允许，可能直接发送。 |
| 换成另一个支持通用文件传输的连接器 | 各自算第一次。之前同意发给工单系统，不能替新应用做决定。 |

那同一个连接器，换个文件为什么又问了一遍？除了看应用，还要看文件放在哪儿。按[帮助中心的文件检查说明](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)，如果文件在工作目录之外，通常还会询问，即使开了自动模式。名字像凭据的文件，例如 `.env`、`.pem`，通常会被拒绝发送。

**Google Drive、Gmail、Microsoft 365 要单独看。** 它们用自己的文件工具，能否执行按各自的工具权限判断。别指望上表的首次确认一定会出现，也不能反过来断言它们发文件完全不用授权。

## 发到一半点了停止，还要做什么？

[官方排错说明](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)有个容易漏掉的提醒，哪怕发送报错，或者是你自己按了停止，文件也可能已经到达。

1. **先查收件处。** 打开目标工单的附件列表或目标文件夹，按文件名、大小、上传时间核对。没查清前别再发一遍。
2. **发错了就去目标应用处理。** 核对谁能访问，按权限撤回分享或请管理员处理。把 Claude 对话删掉，目标应用里的文件仍然在。
3. **再查本机。** 如果你做的是从连接器保存文件，Claude Code 会显示路径。文件放在 `~/.claude/projects` 下的 `connector-downloads` 目录，默认 30 天后清理。需要长期保留的文件，及时存到合适的位置。

还有一份容易忽略的副本。[文件处理说明](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)写明，发送的文件经过 Anthropic 服务器，会临时保留加密副本。部分图片和视频还可能另存一份做安全扫描。删除会话不会同时删除扫描副本，通常两周内清理，安全或法律原因可能延长。这个“两周”说的是扫描副本，不能拿它推算目标应用的保存时间。

## 同事能传，我为什么连入口都没有？

先核对登录方式。用 API 密钥或云厂商接入的 Claude Code 不支持这项文件传输。再看连接器是不是来自官方目录、开发者有没有加文件支持。自己接的 MCP 服务器即使有上传工具，也不能照搬这套规则。

Team 和 Enterprise 默认关闭通用文件传输。请所有者在 `Organization settings → Connectors → File transfers` 分开核对上传和下载，改动后要新开会话。按[帮助中心的组织限制](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)，启用零数据留存的组织不支持这项通用传输功能。这个开关也管不了前面三家自带的文件工具。

[查看 Claude Code 登录方式](claude-code-login.md) · [返回手册](../README.md)
