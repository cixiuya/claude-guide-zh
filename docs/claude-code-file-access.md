---
title: "项目在 D 盘，Claude 怎么提到了 C 盘下载目录里的照片？"
description: "从一张建模对话截图说起。核对 Claude Code 手动和自动模式下的目录权限，教你区分搜到文件名、看到图片和读取照片定位。"
---

# 项目在 D 盘，Claude 怎么提到了 C 盘下载目录里的照片？

**2026 年 12 月 25 日核查 · 适用于在本机用 Claude Code 处理项目、想核对文件访问范围的用户。案例未注明客户端，设置步骤以终端版为例。**

12 月 24 日，[LINUX DO 一位楼主](https://linux.do/t/topic/3421705)说，自己在 D 盘项目里让 Claude 优化建模，结果回复里提到了 C 盘下载目录里的一张个人照片。Claude 说刚才猜错了文件，接下来只看项目。

**如果你用的是本机 Claude Code，选了项目文件夹，不代表文件工具只能读这个文件夹。** 手动模式和自动模式在这里有个很具体的区别。想知道当时到底看了什么，先展开那一轮的工具记录，别只看 Claude 最后说了什么。

## 这张图里，能看出它翻了相册吗？

[首帖截图](https://linux.do/t/topic/3421705)里能看见一个 `Downloads` 下面的 JPG 路径，回复把它称为个人照片。C 盘和 D 盘的说法来自楼主描述。[四楼](https://linux.do/t/topic/3421705#post_4)又补了一张局部图，楼主说之前曾拍照上传过，已经不记得当时为了什么。

[二楼](https://linux.do/t/topic/3421705#post_2)提到照片的 EXIF 定位和封号。原帖没有展示读取位置数据的结果，也没贴出账号停用通知。连用了哪个客户端、什么版本、当时是什么权限模式，都没交代。不能从这一句回复认定 Claude 扫了整个目录，更不能把回帖里的玩笑写成封号原因。

## 如果你用的是 Claude Code，先把那一轮展开

在终端原会话里按 [`Ctrl+O`](https://code.claude.com/docs/en/interactive-mode#transcript-viewer)，找到那句回复**前面**的工具调用。先看路径，再看返回结果。下面三种情况，能确认的事不同。

| 记录里看见什么 | 能确认到哪一步 |
| --- | --- |
| [`Glob` 按文件名查找](https://code.claude.com/docs/en/tools-reference#glob-tool-behavior)，结果列出一个 JPG | 这次找到了路径。要知道后来是否打开过图片，还得往下看 |
| `Read` 指向这个 JPG，但结果是拒绝访问或读取失败 | 这次尝试没有成功。还要看同一轮有没有别的工具读到它 |
| [`Read` 成功返回图片](https://code.claude.com/docs/en/tools-reference#read-tool-behavior) | 模型能看到图像内容。大图可能先被缩小、重新压缩，不能据此确认原文件的每个字节或 EXIF 定位都传了过去 |

如果记录里跑的是命令或第三方工具，就查它实际收了什么参数、返回了什么。只剩一句“我看错图了”，这些步骤没法补出来。反过来，[本地运行的 Claude Code 也会通过网络和模型交互](https://code.claude.com/docs/en/data-usage)，不能因为文件保存在本机，就断定模型没看到内容。

## 为什么有的电脑会问，有的直接就读了？

[手动模式](https://code.claude.com/docs/en/security)下，未另行授权时，内置文件工具读工作目录外的普通文件一般要先问。已经加入的[额外工作目录](https://code.claude.com/docs/en/permissions#working-directories)也算工作范围。比如你以前为找参考图，把整个下载目录加进来了，那就要连它一起查。

[自动模式的说明](https://code.claude.com/docs/en/permission-modes#reads-outside-the-working-directories)写得不同。默认情况下，读取工作目录外的普通本地文件可以不弹确认框，网络路径另有规则。两次版本更新容易记混。

- [Claude Code 2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) 去掉了自动模式首次读工作目录外文件时的那一次询问。明确开启的目录外读取限制仍然有效。
- [2.1.349](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) 调整了开着这项限制时，自动和计划模式怎样处理普通 Shell 命令。自动模式下由分类器判断是否放行，内置 `Read` 仍会拒绝读取范围外的文件。

这些变化在楼主发帖前就已发布。它们能解释你自己机器上的权限差别，不能用来给楼主的截图补上一个版本号。

## 想把下载目录留在项目外，怎么设置？

先在终端用 `claude --version` 查版本。在会话里打开 [`/permissions`](https://code.claude.com/docs/en/commands)，检查工作目录和允许规则。看看启动参数里的 `--add-dir`、会话中用过的 `/add-dir` 和设置中的 `additionalDirectories`。只需要两张参考图的话，把这两张复制到项目的素材目录就够了。

从 **2.1.257** 起，可以在[个人设置文件](https://code.claude.com/docs/en/settings) `~/.claude/settings.json` 里给内置文件工具加这条限制。已有 `permissions` 的，只合并里面这一项，保留原来的规则。

```json
{
  "permissions": {
    "blockReadsOutsideWorkingDirectories": true
  }
}
```

[设置原文](https://code.claude.com/docs/en/settings-reference#permissions-blockreadsoutsideworkingdirectories)列出了 `Read`、`Grep`、`Glob` 和 `LSP`。Claude Code 自己运行需要的部分文件仍可读。通过 `/add-dir` 加进来的文件夹也在允许范围内，开了这个选项仍要核对列表。

这条设置管不到所有程序。尤其在 Windows 上，[Bash 沙箱](https://code.claude.com/docs/en/sandboxing)需要 WSL2，原生 Windows 终端不能照搬。要让整个开发环境都碰不到私人照片，可以用没有照片目录访问权的独立系统用户，或只挂载项目目录的隔离环境。

公开求助时，留下版本、模式、工具名和成功或失败的结果即可。把用户名和路径里的私人信息换掉，删去照片缩略图。需要排查异常读取，可以把脱敏后的记录交给[官方支持](https://support.claude.com/zh-CN/articles/9015913)。

[通过连接器发送文件的确认范围](claude-code-connector-files.md) · [返回手册](../README.md)
