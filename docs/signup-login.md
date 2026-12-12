# 两个人先后被封，都在当天打开过 Claude Desktop。卸载就安全了？

12 月 3 日，一个用了半个月的 Claude 账号直接被暂停，申诉没通过。四天后，同事那个快满一个月的账号也出了问题。两个人一对时间，发现自己出事那天都用过桌面版。

这是 [LINUX DO 上一位开发者的复盘](https://linux.do/t/topic/3316651?tl=zh_CN)。楼下很快有人补了一条相似经历，也有人说自己一直用桌面版。帖子里最容易被跳过的，恰好是两个人经历**不同**的那一段。

| 当事人 | 屏幕上最先出现的提示 | 后续 |
| --- | --- | --- |
| 发帖人，12 月 3 日 | 账号被置于 `hold` 状态 | 提交申诉，未通过 |
| 同事，12 月 7 日 | 要求 `verify` | 验证失败，随后被要求申诉，最终停用 |

如果你现在卡在第二行的第一步，照着第一行去写申诉，就跳过了眼前还能处理的验证。需要证件时，直接看 [身份验证要求](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)。已经出现 `on hold`，再去 [核对限制对象和申诉入口](appeal.md)。

## 同一天开了桌面版，能说明多少？

两人还有一个共同点，之前都在另一个客户端里通过第三方服务使用 Claude。哪一次请求用了哪里的凭据、通知对应哪段活动，原帖没有完整记录。当天打开 Desktop 又正常使用的人有多少，帖子也没统计。凭这两例算不出桌面端封号率。

12 月 12 日，[X 上的 @AyakaAteliers](https://x.com/AyakaAteliers/status/2131606312949891295) 又提出一个相反方向的猜测，人在美国校园里用自己的订阅，会不会受同一网络上其他人的行为影响？这个问题值得问，但帖子没有给出某个账号因此被停用的复核结果。把“同一个网络”直接写成封号原因，同样缺了一环证据。

我会优先核对以下三件事。它们都能在自己手上找到证据。

### 1. 登录页多出来的城市，能和哪台设备对上？

在 Claude 网页点左下角头像，进 `Settings → Account → Where you're logged in`。旧界面叫 `Active sessions`。打开可疑记录，先读操作系统和浏览器，再看最近活动。

[官方对这几个字段的定义](https://support.claude.com/en/articles/13124001-manage-your-active-sessions) 很容易被忽略。城市按 IP 估算，`Last active` 还可能因为策略调整而更新。**“凌晨三点，邻市”这两个字段加在一起，也不能单独证明凌晨三点有人登录。**

你只用过 Mac 和 iPhone，记录里却出现 Windows，聊天列表还多了陌生项目，这就有理由马上收回访问，并检查登录邮箱的安全记录。

### 2. 点了退出，那台电脑上的 Claude Code 还在吗？

这一步最容易漏掉。按 [会话管理](https://support.claude.com/en/articles/13124001-manage-your-active-sessions) 和 [全部退出说明](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions)，三个按钮影响的范围不同。

| 你想收回的访问 | 要做的操作 |
| --- | --- |
| 借用电脑上的某个浏览器 | 在那条会话旁点 `⋮ → Log out`。这不会连带退出 Claude Code。 |
| 那台电脑上的 Claude Code | 在会话列表下方找对应的 Code 授权，单独退出。找不到时检查 `Settings → Claude Code`。 |
| 已无法判断有多少登录凭据外泄 | 从可信设备保护邮箱，使用网页版 `Log out of all devices`。它会让部分 CI 登录令牌失效，独立 API Key 仍须[另外撤销](claude-code-billing.md)。 |

### 3. 人换了地方，还是账号换了使用人？

[登录文档](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account) 支持本人跨设备使用。[地区政策](https://www.anthropic.com/legal/supported-regions) 会看使用者的实际所在地。出差前先查目的地，到了不支持的地方应暂停使用。换一张当地银行卡也改变不了人在哪里。

同事坐在你旁边、连着同一个 Wi-Fi，用你的个人账号跑一晚上任务，又是另一件事。[个人条款第 2 节](https://www.anthropic.com/legal/consumer-terms) 限制把账号交给他人使用。团队协作请分配独立席位。

## 下次复盘，留住第一条提示

在重装或退出之前，先记下出错时间和时区、客户端、第一句提示、同一时刻其他端能否工作。建议把这行记录存在本地。截图公开前遮住邮箱、位置、组织名和令牌。

> 12 月 7 日 16:20（北京时间）｜Desktop 提示 verify｜网页能打开旧对话｜尚未提交验证材料

这是记录格式示例。它比“下午开了桌面版，晚上号没了”多保留了一个最能决定下一步的信息。

---

[全部文章](../README.md)　·　2026-12-12 更新　·　以下两个入口均前往同一个非官方 Telegram 群。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
