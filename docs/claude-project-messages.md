---
title: "Claude 项目互发消息默认开着，点一次「始终允许」管几个项目？"
description: "Claude 新版 Projects 支持项目间互发消息。用合同、排期、公告三个项目看一次授权管谁，关掉开关后会清掉哪些选择。"
---

# Claude 项目互发消息默认开着，点一次「始终允许」管几个项目？

**2026 年 12 月 23 日核查 · 适用于已开通新版 Projects 的 Claude Pro、Max、Ultra 用户，项目间消息功能仍在测试。**

你在「合同」项目里谈妥了交付日期，让 Claude 跟「排期」说一声。页面弹出「始终允许」。点了以后，「排期」能不能反过来给「合同」发消息？旁边放着公司通稿的「公告」项目也一起放行了？

[Claude 在 12 月 22 日公布的更新](https://claude.com/changelog/projects-can-message-each-other)给 Pro、Max 和 Ultra 开放了项目互发消息测试。**点「始终允许」，这条会发出去，以后「合同」和「排期」两个方向都能发。「公告」没在这次授权里。**

## 开关已打开，第一次怎么还会问？

[项目设置表](https://code.claude.com/docs/en/claude-projects#project-settings-reference)里，互发消息这一项默认开启。它决定这个项目能否参与收发。具体要跟哪个项目通消息，第一次发的时候才让你选。

拿刚才的场景举例。你只想让排期往后挪两天，先看弹窗里的接收项目和待发内容。如果里面带上了合同价、客户姓名，先拒绝，再让 Claude 只写新的交付日。下面是[官方列出的三个选择](https://code.claude.com/docs/en/claude-projects#message-another-project)。

| 弹窗选项 | 这条消息 | 下次怎么办 |
| --- | --- | --- |
| Allow once（允许一次） | 发出去 | 没给这两个项目留下长期授权。对方若回复，回信会出现在你发起消息的对话里 |
| Always allow（始终允许） | 发出去 | 两个项目以后能互发消息，方向调过来也在内 |
| Deny（拒绝） | 不发 | 可以把要传的内容改短，核对后再发 |

官方描述的是传消息和回信。[新版项目的限制](https://code.claude.com/docs/en/claude-projects#limitations)也写明，项目属于单个用户，两个项目不能合并。单凭这个开关，看不出两个项目会自动互拷全部历史聊天、文件或代码库。**消息正文里已经写进去的内容，接收方就能读到。**

## 刚才点了「始终允许」，哪里能关？

在 `claude.ai/code` 或桌面应用里，打开「合同」项目，点项目顶部的齿轮，进入 **Project settings → General**。关掉 `Let this project and other projects message each other`。

[关闭说明](https://code.claude.com/docs/en/claude-projects#stop-messages-between-projects)里有个容易漏看的细节。**关的是当前项目的收发，同时清掉这个项目保存的「始终允许」选择。** 假如「合同」还曾经和「法务」互相放行，这一对的选择也会清掉。想保留其中一对，重新开启后，等需要发送时再确认对象。官方没承诺关掉开关会撤回已经送达的消息。

如果你是想让一个正在干活的项目停下来，[Project settings → Advanced 里的 Pause](https://code.claude.com/docs/en/claude-projects#pause-archive-or-delete-a-project)会中断项目对话和云端任务，暂停期间也不再跑定时任务。连在自己电脑上的任务还会继续，需要停它就点该任务顶部的笔记本图标，选 Disconnect。只为了关互发消息，改 General 里那一项就够了。

## 我的项目里找不到这个选项

[帮助中心](https://support.claude.com/en/articles/9517075-what-are-projects)说新版项目在分批开放，老项目可能还停留在原来的聊天和资料库界面。终端、VS Code 扩展和 JetBrains 插件里也没有这套项目界面。公告列的互发消息测试范围是三个个人付费档，不能据此认定 Team、Enterprise 都已开放，更不能凭少一个按钮判断账号被限制。

[Claude Duet 能接触哪些项目](https://support.claude.com/en/articles/17631495)和[Claude Code 往外部应用发文件](claude-code-connector-files.md)还有各自的权限。查消息有没有出项目，先对照当时弹窗里显示的接收对象。

[核对 Claude Duet 和 Gmail 授权](claude-duet-privacy.md) · [返回手册](../README.md)
