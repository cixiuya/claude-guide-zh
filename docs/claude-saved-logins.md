---
title: "删掉 Claude 保存的密码，为什么它还能打开我的订单页？"
description: "删掉 Claude 保存的密码，不会自动退出网站。对照 Ask every time 和 Always allow，核对 Claude Duet 共用的登录信息，以及验证码会不会留在聊天里。"
---

# 删掉 Claude 保存的密码，为什么它还能打开我的订单页？

**2026 年 12 月 19 日核查 · 适用于 Claude 和 Claude Duet 个人用户的浏览器任务。文末另列 Team 和 Enterprise 的验证码设置。**

在 Claude 里删掉某个网站的密码，再让它去查订单，它还有可能直接打开订单页。**只要上一次登录还有效，浏览器就用不着再填密码。** 要结束这次访问，得在那个网站里退出登录。

[12 月 18 日的公告](https://claude.com/changelog/saved-logins-for-browser-tasks)说，保存登录信息的测试功能正陆续开放给美国的 Pro、Max 和 Ultra 用户。这里存的是你让 Claude 代办任务时登录的第三方网站账号。Claude 和 Claude Duet 共用这份列表。

## 选了「每次询问」，为什么第二次没问？

假设你让 Claude 查一张发票，第一次登录时勾了 `Save for next time`，并选了默认的 `Ask every time`。五分钟后，你又让它下载同一网站的另一张发票。如果原来的页面还登着，第二次根本没用到保存的密码。

[帮助中心把两种授权分开列了](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)。选项管的是何时可以取用密码，不会让网站在每次任务结束时自动退出。

| 你选了什么 | 下次需要重新登录时 | 云浏览器的定时任务 |
| --- | --- | --- |
| `Ask every time`，默认选项 | 每次取用密码都要你用通行密钥确认。密码多一层加密，Anthropic 不持有解开这一层的密钥。 | 需要重新登录时得等你确认。 |
| `Always allow`，只针对这个网站 | Anthropic 持有可以解开密码的密钥。多数时候，Claude 能直接登录并代你操作。 | 每项任务第一次使用要单独批准，以后通常不用。改过任务或登录信息后会再问。 |

两种选项下，Anthropic 都能看到网站和用户名。用云浏览器时，填密码的浏览器运行在 Anthropic 服务器上。密码框会对 Claude 隐藏，但网站如果在页面上把密码显示出来，Claude 仍可能看到。登录后，它也能读取和操作页面内容。官方明确说[不会用保存的密码训练模型](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)。这句话只说了密码。

只打算用一次，可以选 `Sign in without saving`。很多银行和单点登录服务不提供保存选项。按[目前的支持范围](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)，可在网页版、Mac 版（macOS 15 起）、iOS 和相应的 Duet 客户端使用。Android、Windows 客户端和 Claude in Chrome 暂不支持这项保存功能。

## 90 天和 7 天，从哪一天算？

- **密码从上一次保存算 90 天。** 到期后不能再用，网站和用户名还留在列表里，直到你移除。官方说，已删除、替换或过期的密码仍可能在加密备份里保留约三周。
- **云浏览器从最后使用算，登录状态最多还可保留 7 天。** 网站可能提前让会话失效。Duet 的浏览器可以跨聊天、跨任务沿用登录。Mac 内置浏览器则可能在这台电脑的后续会话里继续保持登录，别给它套上云浏览器的七天期限。

[保存期限、登录状态和备份说明](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)

## 不想让它再去查订单，怎么收回？

1. **先停掉相应的定时任务。** 不再需要就删除任务。只想改成每次取用密码都要批准，进 `Settings → Capabilities → Saved logins`，选中网站，改回 `Ask every time`。做完通行密钥确认才算锁好。
2. **在执行任务的浏览器里退出那个网站。** 可以接管浏览器自己退出，也可以让 Claude 退出后再核对。删除聊天只会清掉这一条聊天的云浏览器，不会顺带退出 Duet 和 Mac 内置浏览器。
3. **要删掉密码，再到同一份列表点 `Remove`。** 这会从列表中一并删掉网站名和用户名，不能撤销。Duet 的 `Delete data` 会关掉这些登录的 `Always allow`，但[保存的登录信息还在](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)。

## 它从邮箱里找到的验证码，也会像密码一样隐藏吗？

这里最容易选错。按[内置浏览器说明](https://claude.com/docs/cowork/built-in-browser)，如果是 Claude 从已连接的邮箱等应用里找到的一次性登录码，**Claude 能看到，码也会留在聊天里**。点 `Fill in` 是同意填入。希望自己输入就选 `Type it instead`，用专门的表单，别把码发到聊天框里。已经找到的码不会因为改成手填就从聊天里消失。

[12 月 18 日的验证码公告](https://claude.com/changelog/claude-finds-verification-codes)说，这次正式开放给 Team，个人付费套餐之前已有。Team 默认开启，管理员可关闭。Enterprise 默认开启的日期是 **2027 年 1 月 19 日**。Team 和 Enterprise 均不含这里说的云浏览器。

同日发布的 [PIN 和 API 密钥安全表单](https://claude.com/changelog/secure-form-pins-and-api-keys)也在分批推出。它能让你直接在表单里填，仍要核对目标网站。页面自己把内容显示出来时，同样可能被读到。

[Duet 连接 Gmail 后能做什么](claude-duet-privacy.md) · [返回手册](../README.md)
