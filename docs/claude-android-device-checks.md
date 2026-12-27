---
title: "Claude 安卓版的「49 项」怎么算出来的？为什么新表又写着 224 和 265？"
description: "复算 Claude Android 两版公开清单的差集，区分锁屏复杂度权限、录屏状态和设备型号。再核对 1.261224.19 的两套计数，说明这些记录能证明到哪一步。"
---

# Claude 安卓版的「49 项」怎么算出来的？为什么新表又写着 224 和 265？

**2026 年 12 月 27 日核查 · 适用于 Claude Android。本文只核对公开文件，不涉及网页版、iOS、Desktop 或 Claude Code。时间为北京时间。**

12 月 26 日晚，ClaudeWilson 作者在 [LINUX DO 第 32 楼](https://linux.do/t/topic/3338953?page=2#post_32)说又核对了新版客户端。翻开这次公开的表，同一个 Claude 安卓版 `1.261224.19`，一处写着 224，另一处是 265。那前阵子传的「新增 49 项」又是怎么算的？

**12 月 13 日写这篇核查时，还缺能逐条比对的清单。这次在两份历史文件里对上了 49 条差异。** 多出来的是 48 条代码名称记录和 1 条权限声明。有人把它说成「手机多查了 49 样东西，还全发回去了」，但目前没有相应的运行记录和抓包，实际读取和上传了哪些都还不知道。

## 49 是两份清单的差，里面连字段名都算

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

北京时间 12 月 26 日 20:01，第三方项目发布 [v1.1.0](https://github.com/dontflashatnight/ClaudeWilson/releases/tag/v1.1.0)。20:24，作者在论坛跟进。**这是第三方发布材料的时间。** [Google Play](https://play.google.com/store/apps/details?id=com.anthropic.claude)也显示 12 月 26 日更新，但更新说明只提到修复问题和改善体验，无法用它给具体检测功能定上线日期。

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
3. **更早版本的实测。** [B1anYu 团队的独立审计](https://github.com/B1anYu/claude-telemetry-audit)在 `1.260930.20` 做了真机和模拟器抓包，报告在发往第三方反欺诈服务 Sift 的请求中看到了 Android ID、网卡地址、设备型号和运营商信息。它能说明部分遥测早就存在，不能替 12 月这两版作证。

## 哪些说法容易被传偏？

| 传言 | 现阶段能说到哪 |
| --- | --- |
| 网络和 SIM 信息都是新版才开始查的 | 旧版抓包已有运营商等信息。新清单里的网络接口没法说明哪些值曾经随请求发出。 |
| 手机完整的 IMEI 被传走了 | 49 条中能对到的是 [getTypeAllocationCode](https://github.com/dontflashatnight/ClaudeWilson/blob/178efa410c9db13715589a073a2d84a2e0a4223b/tools/target_watch/baselines/claude/latest.json#L640)。[Android 定义的 TAC](https://developer.android.com/reference/android/telephony/TelephonyManager#getTypeAllocationCode()) 是 [IMEI 的前八位](https://imeidb.gsma.com/imei/resources/documents/GSMA_TAC_Allocation_Training_Module_1_Programming_Rules.pdf#page=3)，用于识别设备型号。[取完整 IMEI](https://developer.android.com/reference/android/telephony/TelephonyManager#getImei())是另一个受限接口。 |
| 清数据、换号以后一定能识别并封号 | Android 的设备标识、Google 的 [App Set ID](https://developer.android.com/identity/app-set-id) 和服务端账号判定不是同一个东西。App Set ID 有自己的作用域和重置条件。即使证明某标识被上报，也没有证明它单独触发封号。 |

[Anthropic 的隐私政策](https://www.anthropic.com/legal/privacy)列了移动网络、运营商、设备和标识符等类别，没列出逐版的 49 项清单。要说运行时读过某个值，需要调用记录。要说发出过，需要能对应上版本和场景的脱敏请求。接收方收到什么、有没有把它用于账号处罚，还要分别举证。

## 如果这影响你要不要用

先核对自己手机里的版本号。担心这类遥测，可以暂不使用安卓客户端，不必为了这张表去安装来源不明的旧包。收到账号限制时，把提示原文、日期和版本留好，按[官方复核与数据导出说明](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)处理。

[停用后怎么备份聊天](claude-data-export.md) · [返回手册](../README.md)
