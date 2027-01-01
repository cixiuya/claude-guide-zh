---
title: "Claude Desktop 真从一台电脑上收了 185 项信息吗？"
description: "按系统重数 Umber Finch 的 185 个字段，核对新版目录里的存档文件和美国起诉书。区分安装、读取、上报和账号处理，附官方版本与隐私请求入口。"
---

# Claude Desktop 真从一台电脑上收了 185 项信息吗？

**2027 年 1 月 1 日核查 · 适用于关心 Claude Desktop 设备检查的用户。下文 12 月均指 2026 年，时刻为北京时间，官方测试和法院文件日期沿用原文。**

一台 Mac，能把[报道里说的 185 项](https://www.cnbeta.com.tw/articles/tech/1593228.htm)都交上去吗？**185 是三个系统合起来的数。只看程序在 Mac 上能查什么，表里列了 99 项。你的电脑实际查了几项、传了几项，表里看不出来。**

12 月 31 日，[Sulat 重新数了一遍](https://news.sulat.com/2026/12/31/claude-umber-finch-map/)。我们也按 [Symbolic Software 12 月 29 日公布的原表](https://symbolic.software/blog/2026-12-29-umber-finch/)逐项核对了系统标签。原表分析的是 Claude Desktop `20.3155.1` 里 Umber Finch 的一段程序。我们复算的是这张表，没有在电脑上运行样本。

## 上回还是 136 项，这回怎么成了 185 项？

先把三个系统都能查的 66 项放在一边。剩下的有些只有一个系统能查，有些两个系统都能查。

| 原表里的系统标签 | 字段数 |
| --- | ---: |
| Windows、macOS、Linux 都有 | 66 |
| 只有 Windows 和 macOS | 15 |
| 只有 Windows 和 Linux | 16 |
| 只有 Windows | 61 |
| 只有 macOS | 18 |
| 只有 Linux | 9 |
| 合计 | 185 |

只加带有自己系统名称的几行，**Windows 是 158，macOS 是 99，Linux 是 91**。下文的 136 来自一次 Windows 离线运行生成的报告。把 185 减去 136 算不出新版多收了多少资料，两次连数的对象都不同。

[Anthropic 说](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)，12 月 15 日到 27 日，使用桌面版的个人套餐账号里，不到 10% 参加了测试。实际收集的内容因设备而异，包括部分设备标识、硬件、网络和安全设置等。官方承认代码能做的事超出了测试所需，同时表示没读聊天、文档或输入的文字。终端里的 Claude Code 不在这次测试范围内。

## 新版目录里怎么又有了同名文件？

12 月 31 日 21:09，[研究者的一次提交](https://github.com/LiteLoaderCC/claude-risk-control-report/commit/db48eab9c3461a6c2a9f4c23fb795bae805a6e0e)把 `umber-finch.bin` 放进了 `20.3155.2` 目录。这里有个容易看错的地方。你打开的是研究者存证用的 GitHub 目录，电脑上装的新版软件里有没有这个文件，要另查。

- 看[存档说明](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/db48eab9c3461a6c2a9f4c23fb795bae805a6e0e/evidence/umber-finch/20.3155.2/verification.json#L211)和[校验清单](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/db48eab9c3461a6c2a9f4c23fb795bae805a6e0e/evidence/umber-finch/SHA256SUMS#L10-L13)。作者把 `20.3155.1` 的样本复制过来做对照，两份文件的校验值相同。
- 看作者 12 月 28 日核对的 [Mac 安装包](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/db48eab9c3461a6c2a9f4c23fb795bae805a6e0e/evidence/umber-finch/20.3155.2/verification.json#L1-L11)和 [Windows 安装包](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/db48eab9c3461a6c2a9f4c23fb795bae805a6e0e/evidence/umber-finch/20.3155.2/verification.json#L95-L106)。两个 `20.3155.2` 样本的检查结果都是 `umberFinchBinPresent: false`。

凭这次提交，不能说新版恢复了检测。想查自己电脑上装的是哪版，可以直接看下文的[版本核对步骤](#怎么看自己装的版本)。

## 起诉书提到限制账号，能证明有人因此被封吗？

12 月 31 日 13:30，[LINUX DO 有人贴出美国这起诉讼](https://linux.do/t/topic/3459475)。[原告律师公开的案卷](https://www.hallattorneys.com/dockets/anthropic)显示，Boswell 等人于美国当地时间 12 月 30 日起诉 Anthropic，案号 `3:26-cv-17205`。按这份案卷的说明，法院尚未就指控作出事实认定，也尚未认证诉讼群体。

[起诉书第 34 至 35 页，第 159 至 163 段](https://www.hallattorneys.com/dockets/anthropic/01-complaint.pdf#page=34)把几种情况分开写了。这里说的是测试期内身在美国、使用美国境内电脑的个人用户。

- **装过。** 原告提出的这一组还要求使用付费个人套餐，电脑由本人拥有或租用，且付费使用受损，或为核查、处理、移除这次安装花了合理费用。
- **查过。** 这一组可以包括免费用户，但要实际取得这台电脑的标识和至少一项指定配置，比如磁盘是否加密。只有一条请求开始检查的记录还不够。
- **收到过。** 在查过的基础上，还要有证据表明 Anthropic 收到了同时含有设备标识或其衍生值、指定配置的结果。

[第 55 页 E 项](https://www.hallattorneys.com/dockets/anthropic/01-complaint.pdf#page=55)写的是原告请求法院禁止用不当取得的信息关联账号或限制访问。这个请求本身证明不了某个账号为什么被停用。

## Claude Desktop 更新后，登录前后的两次 GIF 请求差在哪？

12 月 30 日 20:32，LiteLoaderCC [公开了一份 Mac 版 Claude Desktop 的脱敏抓包](https://github.com/LiteLoaderCC/claude-risk-control-report/commit/1d3babd21d00e7eb2290d1c45c16bb39e97ccaab)。还在登录页，客户端就发了一次请求。登录后打开新会话，又发了一次。两次请求的都是一张只有一个像素的 GIF。

**登录后那次多带了两个参数，按作者的标注，一个是账号标识，一个是从哪一页过来的。** 这两次请求都跟 Sift 有关。看到它们，能不能说 Anthropic 刚关掉的那套设备检查又回来了？有一份 10 月的记录值得先看。

## 先看 10 月，再看 12 月

[Kaamel 的实测](https://www.kaamel.com/blog/en-claude-desktop-privacy-audit)用的是 Mac 版 `2.31226.1`。10 月 11 日到 20 日，研究者多次启动客户端，大多数时候都看到了 Sift 脚本的活动。那会儿离官方所说的 [12 月 15 日桌面测试开始](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)还有将近两个月。

[Anthropic 的服务商名单](https://trust.anthropic.com/subprocessors)也列着 Sift，用途是发现欺诈和滥用。官方宣布停掉的是那一次测试。要说 Sift 是这次删掉 Umber Finch 后才换上的，时间对不上。

## 一张 GIF 怎么带得下 79 个参数？

看请求的方向就明白了。客户端向 `s-cdn.anthropic.com` 要图，参数跟着请求网址一起发出去。返回的内容才是那张 1×1 的 GIF。按[抓包说明](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/sift/capture-2026-12-30.json#L1-L7)，这台 Mac 用的是 Apple 芯片，桌面版为 `20.10192.1`。

| 12 月 30 日，北京时间 | 当时在哪一页 | 请求参数 | 响应 |
| --- | --- | --- | --- |
| [20:19:48.059](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/sift/capture-2026-12-30.json#L91-L135) | 登录页 | 77 个 | HTTP 200 |
| [20:20:23.976](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/sift/capture-2026-12-30.json#L239-L285) | 登录后的新会话页 | 79 个 | HTTP 200 |

我把[第一份参数表](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/sift/capture-2026-12-30.json#L125-L203)和[第二份](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/sift/capture-2026-12-30.json#L273-L353)按名字对了一遍。前面的 77 个，后面全有。多出来的 `ui` 在公开文件里已替换成账号标识的占位符，`rf` 指向 Claude 首页。还有些参数两次都有，值却变了，比如当前网址和窗口大小。**79 是请求里参数的个数，里面连页面地址都算。**

[作者的说明](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/README.md#L69-L97)写到页面切换隔了三分多钟。按文件里两次取图的时间戳相减，差了 **35.917 秒**。这里按请求时间算。两条记录还看不出有没有定时发送，更不能把 36 秒当成固定间隔。

[Sulat 当天也数到 77 个字段](https://news.sulat.com/2026/12/30/claude-desktop-sift/)。那次在空白页上单独跑脚本，出站请求全部拦住了，只能看到脚本准备发什么。上面这份记录里，Anthropic 域名下的地址确实返回了响应。至于后端把哪些值转交给了 Sift、保留多久、有没有用来处理某个账号，两份材料都没给出答案。

## 还有人翻到了 Glistening Summit，跟这两次请求有关吗？

12 月 30 日凌晨，[LINUX DO 的讨论](https://linux.do/t/topic/3452237)引到另一条线索。[最初发帖的人](https://www.reddit.com/r/ClaudeAI/comments/1ywd1n6/so_umber_finch_is_gone_but_what_is_glistening/)在本地存储中找到了 `cai_glistening_summit.next`。他也交代了一个关键细节，程序会先记下下次检查时间，后面可能跳过提交。他没有当时的网络记录。

再看 LiteLoaderCC [当天 14:31 提交的比对结果](https://github.com/LiteLoaderCC/claude-risk-control-report/commit/6eae41839a191bbb1a8cd6cde377311c03c69d2a)。[旧版安装包的记录](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/glistening-summit/verification.json#L9-L17)显示，Mac 版 `20.3155.2` 随包附带的网页代码里能找到这个名字，随包配置里开关是关的。换成 `20.10192.1`，[Mac 样本](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/glistening-summit/verification.json#L90-L109)和 [Windows 样本](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/89924a68b7b19b03218d44e8860d306da1955ff3/evidence/glistening-summit/verification.json#L149-L163)都没搜到对应标识。旧文件里留下一个时间，和新版实测发出的两次 Sift 请求，暂时没有证据能连起来。

## 收到 Claude 设备检查邮件，我就在那不到 10% 里吗？

12 月 29 日 09:57，[LINUX DO 一位楼主](https://linux.do/t/topic/3447163)贴出一封 Claude 的设备检查通知。开头说 Team 和 Enterprise 账号没参加测试，快到落款时又专门解释了一遍。既然没参加，怎么还会收到这封信？

**收到通知，不能说明你的电脑接受过检查。** 信末说，即使测试没在这两类账号上运行，也要把情况直接告诉收件人。楼主贴了英文和[中文截图](https://cdn3.ldstatic.com/original/4X/f/1/4/f145dcb6e8047bbd752679bd5ee71dcd33e82046.jpeg)，两份讲的是同一件事。帖子没说明楼主用的具体套餐，发帖时间也不能当成收信时间。

## 那个「不到 10%」到底怎么算？

[Anthropic 的说明](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)给了分母。看的是 **12 月 15 日至 27 日用过 Claude Desktop 的 Free、Pro、Max 和 Ultra 账号**。官方说，其中不到 10% 参加了测试。原文没给起止时刻、各档比例或个人查询名单。

| 你当时怎么用 | 按官方说明，能判断到哪一步 |
| --- | --- |
| 公司电脑上只登录 Team 或 Enterprise | 这两类账号没参加这次桌面测试 |
| 下班后在同一台电脑上登录自己的 Pro | 这个 Pro 账号有可能参加，哪怕电脑归公司管 |
| 只在终端跑 Claude Code | 这次桌面测试没有在终端版 Claude Code 上运行。若还开过桌面版，单独看桌面版登录的账号 |
| 用的是 API 账号、Claude for Government 或官方所说的第三方部署 | 官方把这些情况列在这次测试范围之外 |

还有人靠搜文件判断自己有没有中招。官方在[问答最后一项](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)解释，应用向服务器询问能不能检查时，就会先创建一个带有 Umber Finch 名称的文件。那一步还没采集数据。**问答没写文件后缀。** 下文提到的安装包文件 `umber-finch.bin`，和用户目录里的 `umber-finch.json`，也别当成同一份记录。

## 官方承认收了什么，数据删了吗？

按[这次测试的采集说明](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)，不同设备上收的内容有差别。其中有三处值得单独看。

- **设备标识怎么处理？** 官方列了机器标识、硬件序列号和安全芯片的公钥。按其说法，这些标识一般在电脑上先做哈希处理再发出。应用自己创建的一把公钥是例外，官方只确认在存储前做了哈希。不能把这两种处理时间混在一起。
- **网络和电脑设置呢？** 官方确认收过连接类型、是否在用 VPN 或代理、时区、语言和国家设置，也包括硬件型号、系统版本、磁盘加密和杀毒软件状态、是否远程访问、是否由单位或学校管理，以及某些工具是否存在。
- **输入过的字呢？** Anthropic 说这次检查没读聊天、文档和键入内容，也不能控制电脑。公司同时承认，代码能接触的信息范围超过测试实际需要。有能力访问和实际收集之间还差一步。

[删除数据的答复](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)用的是进行时。公司说正在删除这次测试收集的数据，法律要求保留的少数情况除外，用户无需另行申请。更新到下表对应的版本能移除电脑上已停用的代码，不能用来确认服务器上的删除进度。

## 怎么看自己装的版本？

先看渠道再对版本号。下面三行来自[官方版本问答](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)，列的是移除这次测试代码的版本。

| 更新渠道 | 官方列出的版本 |
| --- | --- |
| Stable，默认稳定版 | `20.3155.2` |
| Latest，更新较快的渠道 | `20.9373.0` 或更高 |
| Staggered，[分批更新渠道](https://claude.com/docs/third-party/claude-desktop/updates) | `19.39161.8` 或更高 |

按[桌面版更新说明](https://support.claude.com/en/articles/10065433-install-claude-desktop)，Mac 和 Windows 用户可以在「设置 → Desktop app」里找 Release channel，再去「关于 Claude」看完整版本。Mac 从 Claude 菜单、Windows 从帮助菜单点「检查更新」。用 Linux、从 Microsoft Store 安装，或电脑由单位统一管理，可能没有这个选项。Linux 用 apt 安装的，按[官方更新步骤](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)升级。单位统一发版的，找管理员确认。

## 哪些版本还带着它？

[独立核查这件事的 Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/) 对比了 Mac、Windows 和 Linux 三个平台的安装包。按它实际拿到的样本，结果如下。

| Claude Desktop 版本 | 安装包里的 `umber-finch.bin` |
| --- | --- |
| 12 月 24 日的 `20.3155.1` | 还在 |
| 12 月 28 日的 `20.3155.2` | 没找到 |
| 12 月 28 日的 `19.39161.8` | 也没找到 |

披露这项检查的研究者也更新了[原报告](https://github.com/LiteLoaderCC/claude-risk-control-report)。12 月 28 日 20:43 先补了 Mac 的结果，20:53 又补了 Windows。[这份逐项复核表](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/384a163e14c9ee3724a04c7a1554b7a73936c80f/evidence/umber-finch/20.3155.2/verification.json)列的是 `20.3155.2` 的 macOS arm64 和 Windows x64 两个包，结果和上表相符。两个时间是更新记录的提交时间。

为什么还要看 19 开头的版本？[Sulat 核查当天](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)，Mac 和 Windows 的更新列表指向 `19.39161.8`，从官网下载的 Windows 安装包却是 `20.3155.2`。只比开头的数字，容易以为自己漏了更新。两版查的都是这一个模块，其他遥测有没有变化还得另查。

## 那句「已经关闭」，谁说的？

12 月 28 日 03:55，Anthropic 的 Addy Osmani 在 [X 上回复](https://x.com/addyosmani/status/2137276318526148657)，测试是为了发现批量养号和转卖 Claude 使用权的情况。他说这次测试没读聊天，已经关闭。如果决定正式采用，会再说明做法。**这是他发回复的时间，具体几点关的没有公布。**

这次未能直接加载 X 正文，核对了[英文原帖留存](https://nitter.gq/addyosmani/status/2137276318526148657?Ob=jEnQku3vlS58DQ98jZ4&s=20)和 [LINUX DO 留下的截图](https://linux.do/t/topic/3442474)。他在[后续回复](https://x.com/addyosmani/status/2137377593381032216)里又说，自己没参与这项改动，得知后推动了关停。[The Next Web 的追踪报道](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)记录了事情的后续。

12 月 29 日，Osmani 又在 [X 上致歉](https://x.com/addyosmani/status/2137782466043654191)，说应该更早向用户讲清楚，代码范围也超出了需要。这次仍没能直接打开 X，措辞对照了 [Business Insider 引述的原话](https://www.businessinsider.com/anthropic-staffer-apology-claude-desktop-test-2026-12)和上面的追踪报道。账号范围、日期、数据处理和版本号以帮助中心为准。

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

同日 15:47，[另一位回帖人](https://github.com/anthropics/claude-code/issues/121066#issuecomment-8178501365)贴出了帮助中心的链接。可以拿它核对账号类型，仍查不到这家公司哪一台电脑实际做过检查。想追问自己的记录，按目的选入口。

1. **查过去的数据。** 按[隐私政策第 4 节](https://www.anthropic.com/legal/privacy)列出的方式私下提交请求，写明使用日期、时区、系统和版本。如果还想查 Sift，单独写清请求的日期和页面。要问这次测试，可以直接问「这段时间我的账号是否参加过桌面设备检查？贵方收到并保留了哪些与我关联的数据？我能否访问或申请删除？」别在公开帖里贴整份日志和设备标识。
2. **查已经收到的暂停通知。** 保留原邮件，按[官方复核入口](https://support.claude.com/zh-CN/articles/8241253)说明当时的实际用途和经过。上次那[两位都在出事当天打开过桌面版的用户](signup-login.md)，一位先收到暂停提示，一位先被要求验证。这次的安装包对比也解释不了他们各自的处理结果。

[安卓端的设备检测另看这里](claude-android-device-checks.md) · [账号申诉与恢复](appeal.md) · [返回手册](../README.md)
