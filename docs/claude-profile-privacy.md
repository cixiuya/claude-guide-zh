---
title: "Claude 主页设成私密，为什么别人还能打开我的作品？"
description: "Claude Max 开放用户名。看懂 X 或 GitHub 验证提示，分清个人主页和 Artifact 的公开范围，检查旧链接、共享数据和降级后的可见性。"
---

# Claude 主页设成私密，为什么别人还能打开我的作品？

**2026 年 12 月 16 日核查 · 适用于 Claude 个人 Max、Ultra 用户在网页版和 Desktop 上创建的主页，以及添加到主页的 Artifact。**

如果你曾经把用 Claude 做的任务看板放上个人主页，后来又把主页调成了私密，**拿到看板链接的人可能照样能打开它。** 想收回链接，得去看板自己的 `Share` 菜单里改。只在主页上点 `Remove from profile` 也不够。

这件事现在和 Max 用户也有关系了。12 月 10 日，[LINUX DO 的楼主](https://linux.do/t/topic/3335438)晒出选用户名的经历，[二楼提醒当时只有 Ultra 能用](https://linux.do/t/topic/3335438#post_2)。[12 月 15 日，Claude 宣布](https://claude.com/changelog/claude-profiles-on-max-plans)这项功能也向 Max 开放，可以创建主页、选 `@用户名` 了。功能还在测试，开了 Max 不会自动把你的主页公开。

## 看板改过了，别人看到的是哪一版？

拿一张带共享存储的任务看板举例。你往里填了三条任务，把它加到主页，后来又改了看板的排版，顺手添了第四条任务。打开原链接的人，**可能看到旧排版和新的第四条任务**。

原因在 [Claude 主页说明的 Add artifacts to your profile 一节](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)。

- **作品版本。** 普通作品改完后，要在 `Share` 里选 `Update to latest version`。更新通过检查前，访客通常还看到上一版。用模板做的演示文稿、设计稿等有例外，更新通过前会先从主页下架。
- **共享数据。** 已登录 Claude 的访客可以看到这份作品当前保存的共享数据，甚至可能包括界面没显示的内容。没登录的访客看不到这些数据。用无痕窗口看一眼空看板，容易漏掉这一点。[官方也用任务看板解释了访客和副本的区别](https://support.claude.com/en/articles/18944521-use-explore-to-find-and-make-your-own-artifacts)。

比如，跟客户核对进度的看板，即使隐藏了联系人那一列，名字和电话也可能还在共享存储里。要公开展示，建议单独用样例数据做一份演示版。

## 想收回分享，要改哪一处？

个人主页默认私密，除非创建时主动公开。公开后，头像、简介和链接等资料可能被其他人看到，具体范围看[主页设置](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)和[隐私政策](https://www.anthropic.com/legal/privacy)。

把作品加到主页时，Claude 要求先选 `Anyone with the link`。即使主页保持私密，这一步也会让作品可以通过链接访问。

| 你想达到的效果 | 在网页版或 Desktop 上怎么做 |
| --- | --- |
| 隐藏整个主页 | 左下角头像 → `Profile` → `Public` 或 `Private`，关掉 `Public profile`。 |
| 只从主页撤下一件作品 | 在作品的三点菜单里选 `Remove from profile`。旧链接仍可能有效。 |
| 让旧链接不再对外开放 | 打开作品本身 → `Share` → `Who has access` → `Only you`。如果曾单独邀请过别人，再核对访问名单，按需点 `Remove`。 |

[官方停止共享步骤](https://support.claude.com/en/articles/9547008-share-artifacts)还提醒，删掉当初制作作品的聊天，也可能没关掉分享。收回后，用没有受邀权限的账号复查原链接。别人之前另存的副本，以及聊天软件缓存的主页预览，仍可能保留。

**发的是文档链接，还得看文档是哪天建的。** 按[官方分享说明](https://support.claude.com/en/articles/9547008-share-artifacts)，如果选了 `Anyone with the link`，北京时间 2026 年 12 月 15 日 08:00（美西时间 12 月 14 日 16:00）之后创建的大多数文档，访客不登录也能打开。更早创建的文档和所有电子表格仍要求访客登录。这里看的是创建时间，转发旧链接不会让老文档变成新文档。

**降级也要自己检查。** 按[官方换套餐说明](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)，换套餐会保留用户名，已公开的主页仍保持公开。降到 Free 后，原先添加的作品会从主页消失，作品链接可能失效。想让主页也不再公开，记得自己关掉开关。

## 选用户名时让我登 X 或 GitHub，是要做 KYC 吗？

如果只是在选名字时让你登录 X 或 GitHub，先对照[用户名帮助页](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)看提示原文。

- `Verify @username is yours` 查的是某个名字的归属。只有部分名字需要用 X 或 GitHub 核验。大多数名字不需要这一步。要复核本名或品牌名，可以从[官方支持入口](https://support.claude.com/en/articles/9015913-how-to-get-support)提交目标名字、页面提示和能说明归属的公开链接。这个复核不收证件或截图，也不会预留名字。
- `Too many tries` 出现在查询用户名时，可能要等最多一天才能再试。这个时限只适用于这里的重试提示。
- 如果出现的是 [Persona 身份验证](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)，个人验证可能要求本人有效证件和自拍。主页上 X 或 GitHub 链接旁的小勾不能替代这一步。

在网页版或 Desktop 点左下角头像，选 `Create Claude profile`。手机端暂不支持创建。[原帖第 16 楼](https://linux.do/t/topic/3335438#post_16)说自己随手起了一个名字，想改才发现改不了。确认前看清邮箱和拼写，选定后不能自行改名或转让。选错了可以找支持复核，官方不保证能改。

能在[当地使用 Claude](https://www.anthropic.com/legal/supported-regions)，也未必能把主页设为公开。看到别人主页链接打不开，可能只是对方设了私密，不能据此认定对方被封。

如果看到 `Anthropic has turned off your profile for now`，官方指的是主页被停用。先查通知是否提到冒充、侵犯他人权益或公开他人个人信息，按[主页规则](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)和[使用政策](https://www.anthropic.com/legal/aup)核对，误判可回复通知邮件或联系支持。收到整号停用通知，再走[账号申诉流程](appeal.md)。

[返回手册](../README.md)
