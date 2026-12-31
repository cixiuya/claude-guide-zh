---
title: "Claude 安卓版登录提示「无法通过 Google Play 验证」，账号被停用了吗？"
description: "对照 Claude 安卓版 1.261228.19 的登录报错、同账号网页版结果和 10 月的旧记录，说明怎样区分应用验证、设备认证和账号停用。附手机端设备检查核查。"
---

# Claude 安卓版登录提示「无法通过 Google Play 验证」，账号被停用了吗？

**2026 年 12 月 31 日核查 · 适用于Claude 安卓版用户。时间为北京时间，登录结果来自当事人自述，未运行第三方项目。**

12 月 30 日，[一位用三星 Galaxy S26 Ultra 的用户](https://github.com/anthropics/claude-code/issues/121487)说，点「使用 Google 账号继续」登不进去，换成 Gmail 收邮件，点邮件里的登录链接，还是同一句提示。

> Sign-in couldn't be completed because this app couldn't be verified with Google Play.

这句话里，没通过验证的是应用。**只看到这句，还不能判定 Claude 账号被停用了。** 同一天，[另一位装了同一版 Claude 的用户](https://github.com/anthropics/claude-code/issues/105770#issuecomment-8195757047)特意说了，用的是同一个账号，网页能进。

## 这回报错的是哪个版本？

这几条反馈发在 Claude Code 的 GitHub 仓库里，出问题的地方都是安卓登录页。三星用户在表单末尾特意解释，卡在登录这一步，根本没法敲命令。要看的是他从手机上抄下来的 App 版本号。

| 12 月 30 日，北京时间 | 手机和 Claude 版本 | 当事人怎么说 |
| --- | --- | --- |
| [02:32，旧帖追更](https://github.com/anthropics/claude-code/issues/105770#issuecomment-8195757047) | 一加 13，基于 Android 17 的 crDroid，`1.261228.19` | 从 Google Play 安装，Google 登录报错，同一账号能进网页版 |
| [08:08，另一条回复](https://github.com/anthropics/claude-code/issues/105770#issuecomment-8204288580) | Fairphone 6，Android 16，从 App Lounge 安装，没给具体版本 | 之前能用，重新登录时才遇到类似提示。重装、重启都没解决，网页能用 |
| [16:07，另开问题单](https://github.com/anthropics/claude-code/issues/121487) | 三星 Galaxy S26 Ultra，Android 17，`1.261228.19` | 自述前一天更新后出现，两种登录入口都失败，重装也没解决。没交代网页版结果 |

[10 月 29 日 02:58 发出的原问题](https://github.com/anthropics/claude-code/issues/105770)里就有同一句英文，列出的 Claude 主程序版本是 `1.261026.51`。这条提示早于 12 月 29 日的商店更新。这几台手机具体为什么卡在登录页，单看提示分不出来。[Claude 状态页](https://status.claude.com/)在 12 月 30 日也未列出对应事故。

## 手机上先查哪两处？

1. **看 Claude 账号本身。** 在[支持地区](https://www.anthropic.com/legal/supported-regions)内，用原账号打开[网页版](https://claude.ai/)，记下能不能正常进入会话。只有收到明确的暂停通知，才需要按[账号复核说明](https://support.claude.com/zh-CN/articles/8241253)准备申诉。
2. **看手机和应用。** 对照 [Claude 官方安装说明](https://support.claude.com/en/articles/9612887-install-claude-for-android)，确认安装来源和实际版本。打开 Google Play 商店，点头像 → 设置 → 关于，查看 [Play 保护机制认证状态](https://support.google.com/googleplay/answer/7165974?hl=zh-Hans)。这个状态说的是设备。[Google 的说明](https://developer.android.com/google/play/integrity/overview)把应用完整性和设备完整性分开列，光看其中一项，判断不了这次登录具体卡在哪。

如果重装过还报错，给 [Claude 支持](https://support.claude.com/zh-CN/articles/9015913)写清手机型号、系统和应用版本、安装来源、报错时间、登录方式，以及同一账号能不能用网页。截图遮掉邮箱，别转发登录邮件里的链接。

这次两位用户报的 `1.261228.19`，比下面 ClaudeWilson 报告里的两份样本都晚。现有材料对不上这一版的实际请求，也不能拿那份旧清单解释这次登录失败。

## Claude 安卓版也做过设备检查，12 月 29 日的更新删掉代码了吗？

12 月 29 日 15:09，[LINUX DO 有人贴出手机端的答复](https://linux.do/t/topic/3449241)。打开 [Google Play 上的 Claude](https://play.google.com/store/apps/details?id=com.anthropic.claude)，更新日期也写着 12 月 29 日。那我装完这次更新，设备检查的代码就删干净了吗？

**单凭这个日期还看不出来。** [Anthropic 的原文](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)说，手机端类似测试已关闭，相关采集已经停止，数据正在删除。至于手机里的代码，公司说会在后续更新中移除，没写安卓对应的版本号。商店这次也只写了修复问题、改善体验。

## 手机端这次确认了什么？

翻到[帮助中心关于手机的问答](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)，看 [LINUX DO 帖子引用的那段截图](https://cdn3.ldstatic.com/original/4X/b/b/0/bb08022d3a11f720bcf461fd7c9cc2e3319abf21.jpeg)就能对上。官方单独提到了 Android 和 iOS 应用里有类似测试的代码。这里仅核对安卓，下面这几组数都不能拿去套 iPhone。

- **测试关了，手机没更新，怎么办？** 官方说这项测试已经不再采集，无需先做什么才能叫停它。有更新时，从 Google Play 安装即可。停掉这次测试也不等于其他诊断和运行日志全部停止。
- **网上说的「不到 10%」包括手机吗？** 这个比例和 12 月 15 日至 27 日的日期，原文写在 [Claude Desktop 的测试范围](claude-desktop-device-check.md)里。手机那一段没给覆盖比例、起止日期或逐项采集清单。
- **以前说的 49 项都上传过吗？** 官方没有这样说。能把 49 算出来的两份文件，记的是程序里找得到哪些名称和声明。即便现在知道手机端有过类似测试，也没法倒推出某一台手机发过这 49 项。

## 12 月 29 日的报告，怎么用的还是前几天的安装包？

12 月 29 日 18:49，ClaudeWilson 作者[提交了一份新报告](https://github.com/dontflashatnight/ClaudeWilson/commit/eb70477d7d8b5cb7cc8f91ebe7a99660bc7dea93)。先看[样本表](https://github.com/dontflashatnight/ClaudeWilson/blob/eb70477d7d8b5cb7cc8f91ebe7a99660bc7dea93/docs/ANTHROPIC-CROSS-PLATFORM-FORENSIC-AUDIT-2026.md#L68-L79)，再去翻两份早已公开的记录。报告里的两个安卓安装包，在商店标出的更新日期之前就有了。

| Claude 安卓版本 | 文件里记的采样时间（北京时间） | 主安装包 SHA-256 前 12 位 | 清单去重后 |
| --- | --- | --- | ---: |
| [1.261224.19](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/baselines/claude/latest.json#L4-L15) | 12 月 26 日 15:57 | `053660253275` | [265 条](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/baselines/claude/latest.json#L461-L727) |
| [1.261225.19](https://github.com/dontflashatnight/ClaudeWilson/blob/4918933adeb711fb1d9cf9b2eebd7f04d677581d/tools/target_watch/baselines/claude/latest.json#L4-L15) | 12 月 27 日 18:34 | `93dc21c5c5c0` | [265 条](https://github.com/dontflashatnight/ClaudeWilson/blob/4918933adeb711fb1d9cf9b2eebd7f04d677581d/tools/target_watch/baselines/claude/latest.json#L460-L726) |

我核对了两份记录的包名，都是 `com.anthropic.claude`。每份记录里主安装包和 arm64 分包的完整哈希，都能和报告对应行对上。表里只截了主包前 12 位，方便查找。采样时间取自文件里的 `captured_at`，不能拿来当商店推送时间。

再把两份文件末尾的 `signals` 按完整字符串去重，前后各比一遍。**总数相同，名字也完全一样。新增 0 条，移除 0 条。** 比如录屏状态和锁屏复杂度相关的两条权限声明，两版都有。

那程序就没改过吗？两个版本的主包哈希已经不同。作者在[报告第 4.5 节](https://github.com/dontflashatnight/ClaudeWilson/blob/eb70477d7d8b5cb7cc8f91ebe7a99660bc7dea93/docs/ANTHROPIC-CROSS-PLATFORM-FORENSIC-AUDIT-2026.md#L254-L260)还提到，后一版多了一处与设备证书链校验有关的开关。这个开关名在两份 `signals` 里都找不到。可见，这张表没有列出程序里的每一处变化。开关是作者分析代码时发现的，不能据此说某个账号用过它，或把它认作官方说的那项测试。

我能独立复算的是两份公开文件的差异。**新报告和旧清单来自同一项目，算一个来源。** 也没有证据说明上面任一版本就是 12 月 29 日商店推送的版本。

## 49 是两份清单的差，里面连字段名都算

**12 月 13 日写这篇核查时，还缺能逐条比对的清单。后来在两份历史文件里对上了 49 条差异。** 多出来的是 48 条代码名称记录和 1 条权限声明。有人把它说成「手机多查了 49 样东西，还全发回去了」，但目前没有相应的运行记录和抓包，实际读取和上传了哪些都还不知道。

我取了 ClaudeWilson 在两次提交里保存的同一个文件，核对包名都是 `com.anthropic.claude`。只看文件末尾的 `signals` 数组。按完整字符串去重，再查新版有、旧版没有的条目，反过来也查一次。同一个名字在文件上半部分再出现，不重复算。

| 样本版本和原始文件 | 去重后的条目 | 其中的权限声明 |
| --- | ---: | ---: |
| [1.261207.19，12 月 10 日提交](https://github.com/dontflashatnight/ClaudeWilson/blob/696cbb1aada83fee62163b78dd49eeabb5d49c6c/tools/target_watch/baselines/claude/latest.json#L416) | 226 | 68 |
| [1.261210.19，12 月 12 日提交](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L510) | 275 | 69 |

旧表的 226 条在新表里都能找到。多出的 49 条里，48 条以 `api:` 开头。比如[第 570 行](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L570)的 [Build.BOARD](https://developer.android.com/reference/android/os/Build#BOARD) 就是个字段名，表示设备用的主板名称。清单里有这个名字，不能说明应用实际读过它，更没法据此数出读取次数。

剩下的那条是 [REQUEST_PASSWORD_COMPLEXITY](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L692)，和录屏无关。

- **锁屏。** Android 把[请求查询锁屏复杂度的权限](https://developer.android.com/reference/android/Manifest.permission#REQUEST_PASSWORD_COMPLEXITY)和[查询等级的方法](https://developer.android.com/reference/android/app/admin/DevicePolicyManager#getPasswordComplexity())分开写。后者返回复杂度等级，拿不到你输入的 PIN。上表能核实的是权限声明发生了变化。
- **录屏。** [前一版第 539 行](https://github.com/dontflashatnight/ClaudeWilson/blob/696cbb1aada83fee62163b78dd49eeabb5d49c6c/tools/target_watch/baselines/claude/latest.json#L539)就有 `DETECT_SCREEN_RECORDING`，[后一版第 681 行](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L681)也有。所以在这组样本里，它没占那 49 条里的任何一条。[Android 15 的回调](https://developer.android.com/about/versions/15/features#screen-recording-detection)告诉应用自己的界面有没有出现在录屏中，回调本身不给视频画面。

## 同一个新版本，224 和 265 各数了什么？

北京时间 12 月 26 日 20:01，第三方项目发布 [v1.1.0](https://github.com/dontflashatnight/ClaudeWilson/releases/tag/v1.1.0)。20:24，作者在 [LINUX DO 第 32 楼](https://linux.do/t/topic/3338953?page=2#post_32)跟进。同一个 Claude 安卓版 `1.261224.19`，在项目里能查到两个数。**这是第三方发布材料的时间。** 12 月 27 日核查时，[Google Play](https://play.google.com/store/apps/details?id=com.anthropic.claude)显示的是 12 月 26 日更新，但更新说明只提到修复问题和改善体验，无法用它给具体检测功能定上线日期。

| 在哪儿看到的数 | 这次实际数的是什么 |
| --- | --- |
| [224](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/app/assets/catalog/bodyguard-allowlist.json#L1513) | 第三方项目自己的规则清单里，Claude 这一栏有 224 条。 |
| [265](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/baselines/claude/latest.json#L461) | 安卓版 `1.261224.19` 的样本清单。包括 126 条 API 名称、72 条权限、17 条应用查询声明，以及路径、存储等其他记录。 |

比如 `getDataNetworkType` 两边都能找到，本地偏好文件名 `debug_secret_prefs_enc.xml` 只在[样本清单](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/baselines/claude/latest.json#L721)里出现。两边收的东西不同，不能相减说少传了 41 项，也不能相加。

更有用的是这张[版本对账表](https://github.com/dontflashatnight/ClaudeWilson/blob/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/RECONCILIATION.md#L10-L21)。作者拿 `1.261218.19` 和 `1.261224.19` 比，写的是新增两条、移除两条。新增的正好就是上面那两个名字，表里都标为静态。一个是[查询移动数据网络制式的接口](https://developer.android.com/reference/android/telephony/TelephonyManager#getDataNetworkType())，另一个是[本地偏好文件](https://developer.android.com/training/data-storage/shared-preferences)的名字。单凭名字读不出这台手机当时用的网络，也看不出文件里存过什么。

我能核到这两条在新表里，但在该次提交的 [Claude 样本目录](https://github.com/dontflashatnight/ClaudeWilson/tree/addbe721835a724d4a36fc996a3b82bc905aa3c1/tools/target_watch/baselines/claude)里只找到一个 `latest.json`，它的[上一个公开版本](https://github.com/dontflashatnight/ClaudeWilson/blob/66be42081b13412aa90edd784beacb56826c4861/tools/target_watch/baselines/claude/latest.json#L8)写的是 `1.261211.19`。所以「增二减二」是作者的对照结果，无法像旧版的 49 条一样独立复算。

## 先把三份材料分开

1. **12 月中旬的说法。** [12 月 13 日的汇总帖](https://github.com/Link2theWorld/Myntra/issues/121)收录了多条 X 转述。此前手册引用过[传播帖](https://x.com/nic0203/status/2131912909072802176)和 [Mashiro 的分析](https://x.com/Mashiro_0619/status/2131827677065789722)，记录的权限数是 67 到 69。本次没能重新打开这两条 X 正文，无法核对双方用的安装包和统计方法。本文的 **68 到 69** 只指上面两份文件中的权限名称数。
2. **ClaudeWilson 的材料。** [项目说明帖](https://linux.do/t/topic/3338953)、作者追更和仓库文件合算一个来源。[相关 X 原帖](https://x.com/2WalterW/status/2131674228193996935)及更正本次也未能核实。本文只重算公开数据，没有运行该项目、独立拆包或抓取新版流量。
3. **更早版本的实测。** [B1anYu 团队的独立审计](https://github.com/B1anYu/claude-telemetry-audit)在 `1.260930.20` 做了真机和模拟器抓包，报告在发往第三方反欺诈服务 Sift 的请求中看到了 Android ID、网卡地址、设备型号和运营商信息。它能说明部分遥测早就存在，不能证明 12 月的几个版本也发了同样的信息。

## 哪些说法容易被传偏？

| 传言 | 现阶段能说到哪 |
| --- | --- |
| 网络和 SIM 信息都是新版才开始查的 | 旧版抓包已有运营商等信息。新清单里的网络接口没法说明哪些值曾经随请求发出。 |
| 手机完整的 IMEI 被传走了 | 49 条中能对到的是 [getTypeAllocationCode](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L640)。[Android 定义的 TAC](https://developer.android.com/reference/android/telephony/TelephonyManager#getTypeAllocationCode()) 是 [IMEI 的前八位](https://imeidb.gsma.com/imei/resources/documents/GSMA_TAC_Allocation_Training_Module_1_Programming_Rules.pdf#page=3)，用于识别设备型号。[取完整 IMEI](https://developer.android.com/reference/android/telephony/TelephonyManager#getImei())是另一个受限接口。 |
| 清数据、换号以后一定能识别并封号 | Android 的设备标识、Google 的 [App Set ID](https://developer.android.com/identity/app-set-id) 和服务端账号判定不是同一个东西。App Set ID 有自己的作用域和重置条件。即使证明某标识被上报，也没有证明它单独触发封号。 |

[Anthropic 的隐私政策](https://www.anthropic.com/legal/privacy)列了移动网络、运营商、设备和标识符等类别，没列出逐版的 49 项清单。要说运行时读过某个值，需要调用记录。要说发出过，需要能对应上版本和场景的脱敏请求。接收方收到什么、有没有把它用于账号处罚，还要分别举证。

## 如果这影响你要不要用

打开 Google Play，点头像 → 管理应用和设备 → 有可用更新 → 查看详情，找到 Claude，按[商店的更新步骤](https://support.google.com/googleplay/answer/113412?hl=zh-Hans)操作。开了自动更新的，也可以先查手机上实际装的版本，不必为了一张旧表去找来路不明的安装包。

想问自己这段时间的数据，按[隐私政策第 4 节](https://www.anthropic.com/legal/privacy)私下说明安卓版本、使用日期和当时看到的提示，询问有没有与自己关联的测试记录、收过哪些信息、是否还在保留。如果另有账号暂停通知，保留原文，按[官方复核与数据导出说明](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)处理。现有资料没有把某一次停用和这个测试联系起来。

[停用后怎么备份聊天](claude-data-export.md) · [返回手册](../README.md)
