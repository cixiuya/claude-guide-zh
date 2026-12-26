---
title: "Claude 停用了，下载过 Memory，论文和聊天记录也在里面吗？"
description: "对照 Ultra 用户的追问、复核页导出入口与 Claude 官方说明，查清记忆、聊天、上传原件和 Artifacts 分别能保存什么，以及收到小文件怎么办。"
---

# Claude 停用了，下载过 Memory，论文和聊天记录也在里面吗？

**2026 年 12 月 26 日核查 · 适用于使用 Claude Free、Pro、Max 或 Ultra 的个人用户。发帖时间均为北京时间。**

12 月 26 日早上，[一位 Ultra 用户](https://linux.do/t/topic/3431686)说自己的账号被停了。08:37，他在[九楼](https://linux.do/t/topic/3431686#post_9)说还好 Memory 都下载了。九分钟后，他在[十二楼](https://linux.do/t/topic/3431686#post_12)又补了一句，期末复习到一半，好多学校项目和论文还在 Claude 里。

**如果你也只下载过 Memory，先找论文原稿。** Claude 记得你的研究方向、导师让你改哪一章，和你手上有一份能打开的文档，是两回事。哪怕另做了账号数据导出，上传给 Claude 的那份 Word 或 PDF 也不在里面。

楼主没贴下载包，也没说论文是上传的文件、对话里改的几段话，还是右侧单独打开的文稿。现在还不能说他的论文丢了。自己碰上这事，先回想最后一次改稿是在哪儿。

## 同一篇论文，最后一版可能在四个地方

| 上次怎么用的 | 现在先找什么 |
| --- | --- |
| 让 Claude 记住选题、术语和写作偏好 | 新版 [Export memory](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude) 会把记忆存成 Markdown 文件，打包为 ZIP。可以找研究背景和偏好，别指望靠它逐轮还原聊天。 |
| 把一段正文粘进聊天，Claude 回了一版修改稿 | 在[账号数据导出](https://support.claude.com/zh-CN/articles/9450526)的聊天里搜一句记得住的原话，核对最后一次修改的日期。较长的工具返回内容可能被缩短。 |
| 拖进一个 Word 或 PDF 请它批注 | 先找电脑、云盘、邮件附件或共享文件夹里的原件。即使在聊天里搜到文件名和批注，导出包也不含你上传的原文件。 |
| 在右侧的 Artifact 里反复改稿 | 导出清单里可能只有链接，打开还要有访问权限。能打开时就单独下载或导出一份。2026 年 9 月 16 日前在聊天中创建的旧版 Artifact，正文通常要回原对话里找。 |

还有一种常见误会。就算拿到了所有聊天，[官方也不支持把这份导出包导入另一个个人账号](https://support.claude.com/en/articles/9450526)。能导入记忆，不代表能恢复原来的项目和对话列表。

## 只剩申诉进度页，能不能先导出？

**可以先看进度页下半截。** 同一天，[另一位正在等复核的用户](https://linux.do/t/topic/3431687)贴了[完整回执](https://cdn3.ldstatic.com/original/4X/0/d/3/0d305a698bb68cdeea9bb4fd8031a4a28cc1e4e4.png)。上半截还在审核，下面 `What you can do` 的第一项就是 `Export your data`。紧挨着的红字是永久删除账号。要备份，点第一项。

[Claude 的停用与申诉说明](https://support.claude.com/zh-CN/articles/8241253)写明，个人账号被禁用后，可以登录原账号，在申诉表所在页面查看可用选项。能访问和导出的内容可能受限。图里拍到了按钮，没拍到下载结果。

还进得去正常设置的话，在网页版或 Claude Desktop 打开「设置 → 隐私 → 导出数据」。[手机 App 不能发起这项导出](https://support.claude.com/zh-CN/articles/9450526)。想另外备份记忆，新版在「设置 → Your Claude」里找 `Export memory`，记忆关闭或导出受限时可能看不到。

## 收到的文件只有几百字节，先看文件名

[10 月 18 日的一条旧帖](https://linux.do/t/topic/3039173)提到了一个特别小的文件。楼主在[五楼](https://linux.do/t/topic/3039173#post_5)说，他从受限页申请后拿到一个 250 字节的 ZIP，解压只有 `user.json`。这是他当时的结果。今天如果你拿到的是 `manifest.json`，还有一步。

对照[官方的下载说明](https://support.claude.com/zh-CN/articles/9450526)，可以分三步查。

1. **先收齐。** 保持原账号的登录状态，去绑定邮箱收信。下载链接从创建起 24 小时内过期，可能只能用一次。`manifest.json` 是下载清单，在本机打开，逐个打开里面的链接，等一个下完再开下一个。别把清单发到论坛求鉴定。
2. **分开解压。** 一些新聊天可能单独打包。比如收到两个 ZIP，就各解到一个目录，免得同名文件互相覆盖。分别搜论文题目和最后改过的一句话，确认能在本地打开。
3. **依然缺内容，再查账号状态。** 普通导出链接过期了，可以重新申请。如果这份导出是因为个人账号关闭才发来的，就无法再次申请，还可能缺最近的聊天或消息。链接失效要尽快[联系支持](https://support.claude.com/zh-CN/articles/9015913)，数据删除后无法再发。

[申诉回执上的日期怎么看](appeal.md) · [Apple 续费提醒和申诉有关系吗](claude-apple-billing-notice.md) · [返回手册](../README.md)
