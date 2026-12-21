---
title: "iPhone 上用 Apple 登录 Claude 失败，网页版怎么还能进？"
description: "Claude 确认 iOS 客户端的 Apple 登录出现故障，网页版同一入口不受影响。找回原账号前，先核对登录方式、Apple 隐藏邮箱和订阅收据。"
---

# iPhone 上用 Apple 登录 Claude 失败，网页版怎么还能进？

**2026 年 12 月 21 日核查 · 适用于在 Claude iOS 客户端点「使用 Apple 继续」时登录失败的用户。以下时间均为北京时间。**

在 iPhone 上点「使用 Apple 继续」登不进去，换到 Safari，用同一个 Apple 账户却能看到以前的对话？先别急着写申诉。

[Claude 的故障公告](https://status.claude.com/incidents/km1ylh66ddcx)明确说，部分用户在 iOS 客户端用 Apple 登录会失败。**在浏览器里打开 claude.ai，同样用 Apple 登录，不受这次故障影响。** 只凭客户端登录失败，不能断定账号被封。

## 官方说可以重试，修好了吗？

- **12 月 20 日 01:55**，Claude 首次通报，点明受影响的是 iOS 客户端里的 Apple 登录。这是发公告的时间，实际从哪一分钟开始出错，公告没说。
- **03:56**，官方补充，有些登录请求仍会失败，再试一次往往能进去。
- **12:11**，官方再次确认仍有失败的情况，调查还在继续。

截至 **12 月 21 日 09:50**，[状态页](https://status.claude.com/)仍把这起故障列在调查中。公告没列出具体的客户端版本，也没给出恢复时间。

## 网页版找不到 Apple 按钮，或者进去后聊天全空了

**用 Apple 买过 Pro，就一定要用 Apple 登录吗？** 不一定。App Store 收据能告诉你谁收了钱，却没写当初点的是哪个登录按钮。

1. **当初用 Apple 注册。** 在浏览器打开 [Claude 登录页](https://claude.ai/login)，先别填邮箱。如果先看到账号列表，点「使用其他账户」，再选「使用 Apple 继续」，用注册时的 Apple 账户登录。[Claude 登录说明](https://support.claude.com/zh-CN/articles/13189465)写明，浏览器和 iOS 有这个按钮，Desktop 和 Android 没有。
2. **还记得选过「隐藏邮件地址」。** 在 iPhone 打开「设置 → 你的姓名 → 通过 Apple 登录」，选中 Claude，看看当时给它的地址。按 [Apple 的说明](https://support.apple.com/zh-cn/105078)，这个地址可以把邮件转到你常用的收件箱。收到邮件的邮箱和 Claude 账号里显示的地址可能不同。
3. **当初用 Google 或邮箱注册，只是在手机上付费。** 继续用原来的方式登录。Claude 特别提醒，这种情况下改点 Apple，可能会进到一个全新的空账号。先看原来的聊天和套餐还在不在，别在空账号里又买一次。

## 卡在登录、看到停用、扣了款还显示 Free，分别找谁？

**卡在登录这一步，手里还有订阅。** 记下出错时间、客户端版本和网页端的结果。打开 [Claude 帮助中心](https://support.claude.com/zh-CN/articles/9015913)，点右下角消息图标，选「我无法登录」，请支持人员帮你查找登录信息。公开求助时遮住邮箱、验证码和登录链接。

**已经看到「访问权限已暂停」或收到了停用通知。** 这次公告解释不了那张通知。用受影响的账号登录，按[官方申诉说明](https://support.claude.com/zh-CN/articles/8241253)申请复核。弹窗上写着「1 个组织」的，可以[对照这篇个人订阅案例](claude-personal-access-paused.md)。

**已经扣了款，原账号仍显示 Free。** 先查 [Apple 购买记录](https://support.apple.com/zh-cn/118212)。确认款项由 App Store 收取、又想退款的，按 [Apple 的流程](https://support.apple.com/zh-cn/118223)提交。登录故障公告没有承诺自动退款。

[按收据查订阅和退款](payment.md) · [返回手册](../README.md)
