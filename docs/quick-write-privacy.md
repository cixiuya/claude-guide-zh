---
title: "Claude 听写没进聊天记录，为什么还占额度？窗口里的字也会发过去吗？"
description: "Claude Desktop 新增 Quick write。分清原样听写、整理和代写，查窗口文本授权、用量和单独保存的请求。换 Claude 账号前还要核对本机设置。"
---

# Claude 听写没进聊天记录，为什么还占额度？窗口里的字也会发过去吗？

**2026 年 12 月 18 日核查 · 适用于Claude Desktop 19.28495.0 及以上版本的 Quick write 测试功能，限 macOS 14 及以上、Windows 和 Linux X11，暂不支持 Wayland。**

在邮箱里按住快捷键说一句“周四有空”，松开后，回复已经写好了。切回 Claude，左边连一条新聊天都没有。这次算不算用过 Claude？

**如果让 Claude 整理了口述内容，或者让它代写，就会占用额度。** [12 月 17 日推出的 Quick write](https://claude.com/changelog/dictate-with-quick-write) 默认打开听写整理。这些操作不会新建聊天，记录在隐私设置里另有一份。

这项功能正分批向 Free、Pro、Max、Ultra 用户开放。用公司管控的电脑，即便版本对得上，也可能得等管理员启用。以下按[官方功能说明](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop)核对，没做本机抓包。

## 同一句“周四有空”，有三种发法

| 你想做什么 | 会发过去什么 |
| --- | --- |
| 原样打出“周四有空” | 关掉 `Clean up dictation` 后用普通听写。按住语音快捷键时，自定义识别词最多先发 30 个，0.7 秒后开始发送音频，身边人说话也可能录进去。 |
| 把“周三，哦不，周四有空”整理成一句话 | 打开听写整理后，转出的文字、识别词和当前应用的类型也会发给 Claude。整理过的听写会占用额度。 |
| 让 Claude 按来信写一封回复 | 使用 `Write for me`。除了你的要求，还可能带上选中的文字或上次插入的内容、你粘进输入框的东西，以及你允许读取的窗口文字。 |

[帮助页](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop)明确计入用量的是代写等请求和整理过的听写，没有给出一段原样听写折合多少额度的换算表。用量变化本身也不能证明银行卡多扣了一笔钱。

## 点了一次 Always，下封邮件也算吗？

假设你没选中任何一句话，直接让 Claude “照着这封邮件回”。这时它可能会询问能否读取窗口文字。[官方对读取范围的说明](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop)里有个容易漏看的细节，**选 `Always`，授权范围是这个应用的所有窗口，或者这个网站的所有页面。** 换到同一邮箱网站的另一封邮件，别指望每次都重新弹窗。

Quick write 不截屏。允许读取的文字里仍可能有对方发来的消息。只想改一句时，可以先选中这句话再发请求，窗口读取权限设为 `Never`。选中的内容仍会随请求发出。

还有一种情况值得留心。两个人在同一台电脑、同一个系统用户下轮流登录各自的 Claude，Quick write 的设置、窗口授权选择和自定义识别词会共用。切换 Claude 账号后，先检查上一次留下的授权。不能由这些本机设置推断两个账号的聊天记录互通。

## 聊天栏找不到，去哪里删？

打开 `Settings → Privacy → Your data → Quick write → Manage`。这里能看到代写请求和整理过的听写，包括原文、结果和日期。只想停用的话，去 `Settings → Desktop app → Quick write` 关闭 `Dictate anywhere`。只关 `Clean up dictation` 会保留原样听写。

[Quick write 的数据说明](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop)把音频、列表和后台记录分开讲了。

- **音频**按 Quick write 的说明不保存。[12 月 10 日生效的通用隐私说明](https://privacy.claude.com/en/articles/10301952-updates-to-our-privacy-policy)写的是听写音频默认在转写后删除。普通听写的文字也不保留，除非交给 Claude 整理或继续处理。
- **自己能查的列表**会保留到你删除。这份列表不保存剪贴板内容、图片和窗口文字。
- **后台的完整请求**可能包括粘贴的内容和授权读取的窗口文字。删掉列表项后，后台仍会限时保留。取消的请求也可能已经保存，触发安全标记的记录可能保留更久。[通用保留说明](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)里的聊天删除期限，不能直接套到每一条听写上。

至于训练，Quick write 有自己的说明。无论模型改进开关怎么选，听写和请求通常不用于训练，官方列出的例外是被标记进行安全审查的内容。[隐私中心](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)说明，这类材料可能用于改进识别违规内容的能力。被标记并不等于账号已经停用。

[返回手册](../README.md)
