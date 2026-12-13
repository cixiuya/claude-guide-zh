---
title: "Claude 安卓版新增 49 项设备检测？拆开看证据"
description: "核对 Claude Android 的 49 项设备检测传言：旧版 Sift 遥测、录屏状态、锁屏等级、IMEI 与 TAC 有什么区别。"
---

# Claude 安卓版新增 49 项设备检测？拆开看证据

**2026 年 12 月 13 日核查 · 范围：Claude Android，不包括网页版、iOS、Desktop 或 Claude Code。**

有人说 Claude Android 从 `1.261207.19` 更新到 `1.261210.19` 后，一口气新增了 49 项设备检测，代理、DNS、Wi-Fi、SIM、基带和 IMEI 前八位都查。**旧版确实有涉及设备和网络信息的遥测；但现有公开证据不足以确认「新增 49 项」，也不足以证明这些项目都被上报或用于封号。** 两种说法不是一回事。

## 先把三份材料分开

1. **网传清单。** [最初的传播帖之一](https://x.com/nic0203/status/2131912909072802176)提出了 49 项说法。帖子能证明这个说法流传过，但没有给出一份可复核的逐字段版本差异和网络请求证据。
2. **本轮社区拆包。** [Mashiro 的公开分析](https://x.com/Mashiro_0619/status/2131827677065789722)称，清单里的权限声明从 67 增至 69，原生库从 10 增至 16；还报告了录屏状态、锁屏复杂度查询，以及 Sift 设备和状态字段的编码变化。这些是作者报告的静态比较结果，本文没有独立重做新版抓包。权限、原生库文件和实际上报字段是三套计数，不能互相替代。
3. **更早版本的实测。** [B1anYu 团队的独立审计](https://github.com/B1anYu/claude-telemetry-audit)针对 `1.260930.20` 做过拆包与真机、模拟器抓包。作者报告在发往第三方反欺诈服务 Sift 的数据中观察到 Android ID、网卡地址、设备型号和运营商相关信息。这份证据支持「部分设备和网络遥测早就存在」，不能替代对 12 月版本的复测。

## 哪些说法容易被传偏？

| 传言 | 现阶段能说到哪 |
| --- | --- |
| 新版才开始查网络和 SIM | 旧版审计已经报告过网络接口和运营商、SIM 相关字段。新版传言中的 `tun0`、DNS、路由、链路速度和 Wi-Fi 信号是否逐项读取、是否上报、是否为这个版本新增，尚未逐项证实。 |
| 会读取我的完整 IMEI | **TAC 不是完整 IMEI。** TAC 是 IMEI 的前八位，用来标识设备类型分配，不是单台手机的唯一编号。Android 提供[单独读取 TAC 的接口](https://developer.android.com/reference/android/telephony/TelephonyManager#getTypeAllocationCode())；[读取完整 IMEI](https://developer.android.com/reference/android/telephony/TelephonyManager#getImei())在现代 Android 上受到更严格的权限限制。目前没有可信的新版请求样本证实读取或上传了完整 IMEI，也不能把基带、主板、运营商等字段混称为 IMEI。 |
| App 在偷偷录我的屏，或者读取锁屏密码 | Android 15 的[录屏状态回调](https://developer.android.com/about/versions/15/features#screen-recording-detection)只通知应用自己的界面是否出现在录屏中，接口本身不给视频画面。[锁屏复杂度接口](https://developer.android.com/reference/android/app/admin/DevicePolicyManager#getPasswordComplexity())返回等级，不返回 PIN 或密码。两项都还需要新版运行证据，才能判断是否调用、何时调用、有无上报。 |
| 清数据、换号以后一定能识别并封号 | Android 的设备标识、Google 的 [App Set ID](https://developer.android.com/identity/app-set-id) 和服务端账号判定不是同一个东西。App Set ID 有自己的作用域和重置条件；即使证明某标识被上报，也没有证明它单独触发封号。 |

[Anthropic 的隐私政策](https://www.anthropic.com/legal/privacy)披露了设备、连接、运营商及标识符等数据类别，但没有给出这次版本的 49 项变更表。真正还缺的是：同一来源的新旧安装包及版本信息、新增字段的调用证据，以及在同一设备和相同使用场景下观察到的脱敏出站字段。只有安装包中出现的字符串、权限名或 SDK API，不能代替这些证据。

## 如果这影响你要不要用

在意这类遥测，可以先不使用 Android 客户端，不必因为一张清单去安装来源不明的旧 APK。需要留存对话时先备份；如果收到账号限制，保留通知和版本号，走[官方复核与数据导出](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)。换别的工具当然可以，但这个事件不构成对其他产品隐私表现的证明。
