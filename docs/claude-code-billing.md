# 已经买了 Max，Claude Code 为什么又花掉 101.86 美元？

12 月 4 日美西时间 18:31 到 22:13，一台 Windows 电脑上的脚本执行了十次 `claude -p`。机主当时没守在屏幕前。提醒他出事的，是一封 API 访问已关闭的邮件。

按他第二天提交的 [GitHub Issue #114168](https://github.com/anthropics/claude-code/issues/114168)，三个小时四十二分钟里，100 美元的月度 API 赠额消耗完，又用掉了 1.86 美元预付余额。**101.86 美元是他报告的 API 消耗总额，银行卡新增扣款不能按这个数算。**

他已经登录 Max。电脑上还留着一把给另一个工具配置的 `ANTHROPIC_API_KEY`。这次排查最要紧的线索，就藏在命令最后两个字符里。

## 为什么手动打开没事，一进脚本就变了？

`-p` 是非交互模式。用这个案例里的两种凭据来做对照，假设本地命令行没有配置优先级更高的网关、云服务或其他认证。

| 运行方式 | 同时有订阅登录和环境变量里的 API Key |
| --- | --- |
| 手动启动 `claude` | 交互模式会询问是否使用这把 Key，并记住选择。变量存在时，可在 `/config` 查看 `Use custom API key`。 |
| 脚本启动 `claude -p` | 非交互模式下，环境里的这把 Key 优先于普通订阅登录。脚本不会停下来等你选。 |

[Claude Code 认证顺序](https://code.claude.com/docs/en/authentication) 能解释为什么会走这条计费路径。至于那十次请求用了多少，来自用户的账单描述。不要按平均每次十美元给自己的脚本估价。

## 在花钱之前，先做一次不发请求的检查

先暂停要排查的自动任务。把下面这段检查临时放在原来运行 Claude 的那一步，**替换掉实际调用**。它只输出变量有没有值，不打印密钥。检查完再决定要不要恢复任务。

**macOS、Linux、WSL**

```sh
if [ -n "$ANTHROPIC_API_KEY" ]; then
  printf '%s\n' 'ANTHROPIC_API_KEY is set'
else
  printf '%s\n' 'ANTHROPIC_API_KEY is empty or missing'
fi
```

**Windows PowerShell**

```powershell
if ([string]::IsNullOrEmpty($env:ANTHROPIC_API_KEY)) {
    Write-Output 'ANTHROPIC_API_KEY is empty or missing'
} else {
    Write-Output 'ANTHROPIC_API_KEY is set'
}
```

为什么必须在原来那一步查？终端、IDE、计划任务、CI 作业拿到的环境变量可能不同。在 Mac 的新窗口里检查一次，证明不了昨晚服务器上的任务继承了什么。

- **结果为 set。** 对照项目启动配置和运行时注入的变量，确认这把 Key 属于哪个工作区。只给确实要调用 API 的应用注入密钥。公司统一下发的配置，请管理员处理。
- **结果为空。** 继续查启动器、`apiKeyHelper`、云服务或组织配置。空值只排除这一项。查看交互会话时用 `/status`，别把当前终端的结果当成昨晚脚本的执行记录。

最后把任务开始与结束时间换成账单时区，对照 Console 的工作区、模型和用量变化。若无法排除泄露，按 [官方应急流程](https://support.claude.com/en/articles/8384961-what-should-i-do-if-i-suspect-my-api-key-has-been-compromised) 撤销对应密钥，再给依赖它的服务更换密钥。只改网页登录状态，API Key 还能继续工作。

## 第三方客户端说“支持 Claude 登录”，还要问哪一句？

直接问维护者，**这次请求最后记在个人套餐、用量点数，还是 Console 工作区？**

[关联计费说明](https://support.claude.com/en/articles/18467110-offer-linked-billing-in-your-platform) 有个很具体的区别。支持 linked billing 的应用可以关联符合条件的 Console 组织，用户可以给应用设月度上限并解除关联。个人 Pro 或 Max 订阅本身不能拿来做这种关联。

[第三方工具规则](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account) 还允许部分工具在特定条件下使用用量点数，但禁止冒充其他客户端，或试图把第三方流量计入订阅限额。这类行为可能引来账号处置。工具如果要求把浏览器 Cookie、登录链接或整个凭据文件交给运营者，先停下来。

上面这位开发者收到的是 API 访问通知。如果你的原文写着 `organization has been disabled`，请接着看 [网页能用、终端却报错时怎么查](claude-code-login.md)。

## 值班时怎么止损，再把任务安全开回去

1. **先停入口，不急着用真请求复现。** CI 就暂停该工作流的定时触发，服务器就暂停对应任务。已经运行的实例另外检查，别只关未来日程。
2. **对三个时间点。** 写下任务开始、账单用量抬升、最后一次用量变动的时间，统一到一个时区。在 Console 里按实际工作区和模型看同一时间段；多任务并行时，不把整段用量认成一个任务的开销。
3. **把每种用途分开。** 为确实走 API 的任务明确指定工作区和凭据来源；从只该走订阅的启动环境里移除不需要的 API Key 注入。别把“这个变量为空”当成订阅路由的验收结论，还要核对启动器和网关配置。
4. **重开前设停机条件。** 先做一次本文的零请求检查。确需发真实请求时，用一条非敏感短提示、一次调用，并记录 Console 对应时间段的变化；认证、权限或消费上限报错直接暂停，不让队列自行重复提交。

---

[全部文章](../README.md)　·　2026-12-12 更新　·　以下两个入口均前往同一个非官方 Telegram 群。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
