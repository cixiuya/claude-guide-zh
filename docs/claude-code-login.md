---
title: "Claude Code 重新登录成功，手机怎么还连不上原来的 13 个会话？"
description: "一位 Mac 用户贴出 Remote Control 收到 401 后退出的日志。按启动方式查本地改动、账号和旧会话，读懂约四小时的重连条件。"
---

# Claude Code 重新登录成功，手机怎么还连不上原来的 13 个会话？

**2026 年 12 月 28 日核查 · 适用于 Claude Code Remote Control、终端、VS Code、GitHub Actions 和后台任务。网关部分适用于自定义接入地址。**

Claude Code 已经重新登录了，手机点开原来的会话，怎么还说连不上电脑？[12 月 27 日一位 Mac 用户贴出日志](https://github.com/anthropics/claude-code/issues/120811)，一条 401 后面紧跟着 `Shutting down 13 active sessions…`。他说，约 80 分钟后在原目录重启，手机上的旧会话一个也没接回来，电脑上的代码和对话记录却都还在。

**先回电脑看改动，再处理登录。** [Remote Control](https://code.claude.com/docs/en/remote-control) 让你从手机或浏览器操作本机上运行的 Claude Code。登录成功后，旧链接能不能接回原来那份工作，还要看重启时连到了哪个环境。

## 13 个会话同时下线，日志里还有一行好消息

12 月 27 日 12:09 是发帖时间（北京时间）。原日志只有钟点，没标时区，不能拿发帖时间当作掉线时间。还有一个很容易看错的地方，报告表格填了 **2.1.358**，作者紧接着注明，最初出事的是 **2.1.346**。

- 日志显示 15:37:08，轮询返回 401，提示 `OAuth access token has been revoked`。同一秒，服务开始关闭 13 个活跃会话。作者说同一台 Mac 上至少两个 Remote Control 进程在四秒内先后退出。
- 往下还有一行 `kept worktree`，其中一份工作目录标了 85 次提交。作者随后确认工作目录和对话记录还在。这里没有证据表明这些提交已经推到远端。
- 重登后，原目录旁出现了新环境。旧环境仍显示 `active`，旧会话却标为 `disconnected`，错误为 `computer_unreachable`。环境还在列表里，不能说明点开原链接就能接着聊。

作者在测试仓库里正常退出后，特意移走了记录旧环境的本地文件，重启时也出现了新环境。保留记录那组能接回来。这个对照能解释丢了记录会怎样，**他没能复现令牌被撤销的过程**，也没证实是那次 401 删了记录。

[当天 19:58 的跟帖](https://github.com/anthropics/claude-code/issues/120811#issuecomment-8119750862)怀疑多个进程同时刷新凭据时，写入 Mac 钥匙串出了问题。原帖缺少当时的写入记录。看到这条 401，还不能断定钥匙串出了错、有人改了登录，或账号被停用。

## 都不到四小时，为什么还连不上？

[官方重连说明](https://code.claude.com/docs/en/remote-control#resume-sessions-after-stopping-the-server)讲的是用 `Ctrl+C` 停下独立运行的 `claude remote-control`。当时同一目录里没有另一个这样的进程，启动时也没用 `--no-create-session-in-dir`，才符合这里的条件。约四小时从服务停止时算起。遇到鉴权失败直接退出，不能拿这段说明保证一定能恢复。

1. **先保住没交出去的改动。** 在电脑上找到原工作目录。用了多个 Git 工作树，可以用 `git worktree list` 确认各自的位置，再去对应目录看 `git status` 和最近的提交。未提交的文件另存一份，先别清配置、删目录或重置分支。
2. **看当前登录。** 在原来的终端用 [`claude auth status --text`](https://code.claude.com/docs/en/cli-reference) 看登录状态。如果提示已经失效，到 Claude Code 交互界面执行 `/login`，用原来的账号登录。检查结果留在本机。
3. **回想当时怎么启动的。** 正常停掉的独立服务，想接回它原来服务的全部会话，在原目录运行 `claude remote-control`。加上 `--continue` 只接回启动时那一个。只想指定某一条，官方另有 `--session-id` 选项。打开后先核对最后一条消息和工作目录，再让它继续改文件。
4. **原来在终端聊天中开的 `/remote-control`？** 回到原终端，用 `claude --resume` 选原对话，或用 `claude --continue` 续上最近那条。恢复后检查远程连接。若从桌面端或 VS Code 恢复，远程连接仍关闭，可以在那条对话里再运行 `/remote-control`。

这位用户后来补充，约五个半小时后，他通过手动改动未公开说明的本地记录接回了旧会话。这个结果只适用于他的经历。正常重连后仍然只见新环境，保留旧目录，向[官方支持](https://support.claude.com/zh-CN/articles/9015913)说明故障时版本、启动方式、退出到重登相隔多久，以及本地文件是否还在。公开贴日志前去掉账号、路径、会话网址、环境标识和令牌。

之前也有人遇到过[远程会话中途报 401](https://github.com/anthropics/claude-code/issues/90697)，还有一份报告写的是[网络中断后重启出现新环境](https://github.com/anthropics/claude-code/issues/114050)。结尾都是手机接不上旧会话，往前翻，退出前的第一条报错却不一样。

## 登录过期后每条消息都报 401，2.1.354 修了什么？

上午同一个终端还能聊，登录过期以后，发什么都回 401。碰到这种情况，先查出错的那份 Claude Code 更新到了哪个版本。

北京时间 12 月 22 日 03:35，[Claude Code 2.1.354 发布](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)。官方确认了一种具体故障，旧的 `.oauth_refresh.lock` 目录还在，里面还留着文件，登录过期后每条消息都可能报 401。**新版修复了这种情况。单凭 401 这个状态码，还不能确定原因。**

## 是过期后才报错，还是一启动就进不去？

| 第一次出问题的时间 | 这版提到了什么 | 先核对哪一项 |
| --- | --- | --- |
| 原来能聊，登录过期后每条请求都失败 | 上面这项刷新故障 | 出错环境的版本、登录状态和凭据来源 |
| 合上电脑一阵子，回来发现退出了 | 笔记本睡眠中短暂唤醒，空闲会话恰好在刷新登录状态，可能意外退出。2.1.354 也修了这一种情况 | 重新登录后账号、组织和模型有没有变化 |
| 公司电脑更新后，连新会话都启动不了 | 同时配置 `forceLoginOrgUUID` 和 `forceRemoteSettingsRefresh` 时，部分使用其他组织登录的会话现在会被拦下 | 请管理员确认要求登录哪个组织，再核对当前所选组织 |

[官方变更记录](https://code.claude.com/docs/en/changelog)把前两项列为修复，第三项列为行为调整。公司要求登录指定组织的，先保存手头工作，确认有权使用的账号。按发布说明在终端依次运行 `claude auth logout`、`claude auth login`，选择公司要求的组织。仍进不去就请管理员核对成员资格和[登录要求](https://code.claude.com/docs/en/authentication)，不用改公司的设置。

## 先查版本，别急着清空配置

1. 在报错的窗口用 `/status` 看 `Login` 和组织。回到同一个终端，运行 `claude --version` 和 [`claude auth status --text`](https://code.claude.com/docs/en/cli-reference)。只在 CI 里失败的，查运行任务的那台机器。
2. 如果符合第一种情况，按[原安装渠道](https://code.claude.com/docs/en/setup)更新到 2.1.354 或后续版本，重开会话确认版本。看到 `Expired — log in again`，按[认证文档](https://code.claude.com/docs/en/authentication#after-the-login-expires)用 `/login` 重新登录。再发一条不涉及业务数据、无需调用工具的短消息。
3. 仍然报错就记录时间、时区、版本、错误第一行和请求编号，交给[官方支持](https://support.claude.com/zh-CN/articles/9015913)。不要贴令牌、凭据文件或完整环境变量。自定义网关从第一条请求起就报错，往下看网关那一节。

搜这个目录名，还能找到 [5 月 26 日的一份 Windows 工单](https://github.com/anthropics/claude-code/issues/62600)。报告人说，在 2.1.91 和 2.1.150 上，进程异常退出后，登录窗口显示成功，终端却马上回到未登录。同一账号在另一台电脑正常。工单里出现过同名目录，但它描述的是登录状态存不下来。2.1.354 的说明没有确认两者同源。

如果错误里写着 `data retention enabled`，先查[Opus 5.6 的模型和工作区要求](opus-data-retention.md)。下面这个 GitHub Actions 案例连错误正文都没有，而且早于 5.6 发布。

## Claude Code 能正常对话，GitHub Actions 换了新令牌就报 400？

北京时间 12 月 19 日 11:01，[一位开发者在 Claude Code 仓库提交了工单 #118645](https://github.com/anthropics/claude-code/issues/118645)。他说同一个账号能正常使用 Claude Code 的交互模式，GitHub Actions 里换上 `claude setup-token` 刚生成的令牌，第一条消息就报 `API Error: 400 status code (no body)`。同样的命令用旧令牌就能收到回复。

**碰到这个报错，先查失败的那次任务实际用了哪份凭据。** [Claude Code 的 GitHub Actions 文档](https://code.claude.com/docs/en/github-actions#manual-setup)仍把订阅生成的 OAuth 令牌列为可用方式。到这次核查时，工单里还没有维护者确认原因，也没有证据表明这个账号被停用。

## 同一条命令，为什么还有一次报了 401？

发帖人用的是 Claude Code 2.1.353。他在同一天用同一个账号，在 GitHub 托管的 `ubuntu-latest` 环境里跑同一条命令，只让 Claude 回一个 OK。[工单里的三条记录](https://github.com/anthropics/claude-code/issues/118645)值得分开看。

| 任务用的令牌 | 发帖人看到的结果 |
| --- | --- |
| 11 月 9 日生成的旧令牌 | 收到 OK |
| 12 月 19 日生成的新令牌 | 第一条请求就报 400，客户端没显示错误正文 |
| 保存时在换行处截断的新令牌 | `401 OAuth access token is invalid` |

发帖人根据后两行推测，完整的新令牌已经通过认证，后续校验才失败。**只凭两个状态码，定位不到服务端的哪一步。** [官方 API 错误说明](https://platform.claude.com/docs/en/api/errors)列出的 400 就有好几种情形，包括请求格式或内容有误、触及部分支出上限。这条报错没带具体说明，不能挑一条当作原因。

相似报错早于 2.1.353。[8 月 15 日的工单 #86986](https://github.com/anthropics/claude-code/issues/86986)提到了 2.1.232 和 2.1.233。[9 月 1 日另一位用户补的对照](https://github.com/anthropics/claude-code/issues/86986#issuecomment-5489185189)更直观，在 2.1.252 上，`claude auth status` 显示 `loggedIn: true`，认证方式是 `oauth_token`，真正发消息还是报 400。[11 月机器人关闭旧工单](https://github.com/anthropics/claude-code/issues/86986#issuecomment-6643461419)的理由是长期没有新回复。这两次报错的原因是否相同，还没有结论。

## 在出错的任务里，先查哪三处？

1. **看工作流把凭据交给了谁。** 用官方 Action 时，订阅令牌对应 `claude_code_oauth_token`，API Key 对应 `anthropic_api_key`。直接跑 CLI 的脚本则要核对 `CLAUDE_CODE_OAUTH_TOKEN`。[认证说明](https://code.claude.com/docs/en/authentication#generate-a-long-lived-token)特别提到，`--bare` 模式不读取这个变量。
2. **看 CLI 实际选了什么。** 在相同运行环境核对 [`claude auth status` 的 `authMethod`](https://code.claude.com/docs/en/cli-reference)。普通直连脚本还要留意[凭据优先级](https://code.claude.com/docs/en/authentication#authentication-precedence)，环境里另有 API Key 时，任务可能先用它。只记录认证类别，别打印令牌或整份环境变量。
3. **能登录，发消息仍失败。** 保留时间、时区、版本、报错原文和能拿到的请求编号，交给[官方支持](https://support.claude.com/en/articles/9015913-how-to-get-support)。要验证修复，用一条不含业务数据、不会写入下游的短消息。别为了试错直接把订阅令牌换成 API Key，[费用可能会走另一份账单](claude-code-billing.md)。

## Claude Code 升到 2.1.353，公司网关怎么突然报 401 了？

如果你用的是公司网关，脚本一发请求就回 401，**先看网关从哪个请求头读凭据。**

[12 月 18 日的 2.1.353 发布说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)写明，同时使用 `ANTHROPIC_AUTH_TOKEN` 和自定义 `ANTHROPIC_BASE_URL` 时，客户端不会再单凭这个令牌就带上 `x-api-key`。如果网关只读这个请求头，就可能收到 401。用个人订阅直连 Claude、没有配置自定义网关的用户，可以跳过这一项。

## 我明明配了令牌，网关为什么说没收到？

比如管理员给你的接入说明写着 `x-api-key`，你却把凭据放在 `ANTHROPIC_AUTH_TOKEN` 里。新版仍会发 `Authorization: Bearer`，但只读 `x-api-key` 的网关在它要找的位置看不到这份凭据。这时候再去网页上登录一次，也改不了网关读哪一栏。

按[官方网关接入说明](https://code.claude.com/docs/en/llm-gateway-connect)核对三件事。

1. **在哪台机器升级的？** 在出错的终端或 CI 里运行 `claude --version`。交互会话里看 `/status` 的 `Anthropic base URL` 和 `Auth token` 或 `API key`，确认实际用的地址和凭据来源。
2. **谁退回了请求？** 请管理员按时间查这一条请求有没有被转给上游。网关自己回的 401，先对照它要求的认证方式。若由官方 API 返回，按[错误说明](https://platform.claude.com/docs/en/api/errors)核对凭据是否过期、撤销或格式不对。
3. **网关读哪一栏？** 要求 Bearer 令牌的用 `ANTHROPIC_AUTH_TOKEN`，要求 `x-api-key` 的按公司说明使用对应的 `ANTHROPIC_API_KEY`。这版里，`apiKeyHelper` 或自定义请求头也能设置 `x-api-key`。只核对名称和有无，不要把个人密钥填给陌生网关，也别把完整请求头发到群里。

改好后，在原环境用一条不带业务数据、无需调用工具的短消息验证。别直接重跑会写文件、发消息的整批任务。

**如果连 HTTP 状态码都没收到**，先看错误是不是出在建立连接时。Claude 在[12 月 18 日的平台发布记录](https://platform.claude.com/docs/en/release-notes/overview)里预告了 API、Console 和 claude.ai 的证书调整。遇到 `wrong curve` 等握手错误，让管理员按[官方兼容性说明](https://platform.claude.com/docs/en/api/errors#tls-handshake-errors)检查客户端和代理对 TLS 1.3 或 P-384 的支持。多数用户无需修改设置。

## 消息能发，自动模式却换了模型，和 401 是一回事吗？

[2.1.353 修复的另一个问题](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)只提到自托管运行器。2.1.352 里，自动模式的安全检查被网关以 **403** 拒绝时，会话可能切到更旧的模型。升级可以修正意外切换，网关为什么拒绝检查仍要单独查。

如果看到 `Auto mode can't check actions in this session`，可以按[网关排查说明](https://code.claude.com/docs/en/llm-gateway-protocol#debug-auto-mode-checks)在测试会话里看两次 `/status`。发消息前看一次。请 Claude 执行一条只读命令，收到答复后再看一次。看的是 `Auto mode server` 这一行。

- 一开始就是 `Disabled`，先核对客户端和组织设置。
- 开始是 `Enabled`，答复后变成 `Disabled` 或 `Not reaching this session`，让管理员核对网关有没有改写请求、返回结果或工具调用编号。
- 两次都显示 `Enabled`，但检查没有给出结果，先查响应有没有被截断或超时。

### 2027 年 2 月 16 日才生效的变化

[12 月 18 日的公告](https://claude.com/changelog/auto-mode-changes-february-16)说，从 **2027 年 2 月 16 日**起，自动模式必须由服务端做安全检查，客户端不再接手。需要更新的是实际跑任务的那一份。只更新自己的电脑，不能替 CI 更新。

| 哪里用自动模式 | 公告列出的最低版本或要求 |
| --- | --- |
| 终端、脚本里的 `claude -p`、自托管运行器 | Claude Code 2.1.345。使用网关的还要确认请求和响应能原样通过，并且路由到 Claude 模型。 |
| Claude Desktop | 19.9903.1 |
| Agent SDK | TypeScript 0.3.345，Python 0.2.192 |
| GitHub Actions | `@v1` 或 v1.0.298 及以上 |

[自托管运行器还有单独的检查步骤](https://code.claude.com/docs/en/self-hosted-environments-deploy)。如果以前设置过 `CLAUDE_CODE_AUTO_MODE_SERVER=0`，管理员需要移除它，先用一台测试。这里的版本下限只针对自动模式的这次调整。上面提到的 2.1.352 换模型问题，修复版仍然是 2.1.353。

## 同一台电脑上，怎么又说会话属于另一个账号？

恢复昨天的会话，Claude Code 突然说 `This session belongs to another account`。先别急着删配置。**有时账号真的换了，有时只是登录过期，两种问题都出现在 2.1.352 的修复记录里。**

[12 月 17 日的发布说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)把两件事分开写了。用过同一台电脑上的 Claude Desktop，桌面会话可能改写 `~/.claude.json` 保存的账号，让终端或 VS Code 切到另一个账号或组织。另一种情况是 claude.ai 登录过期，电脑里还存着 Console 密钥或 `ant auth login` 的登录资料，客户端却把过期报成了会话属于别人。

## 先看账号变没变，再看登录还剩多久

1. **在出问题的窗口查。** 还在 Claude Code 里就输入 `/status`，对照当前身份、组织和 `Login` 一栏。回到同一环境的终端，用 `claude --version` 和 [`claude auth status --text`](https://code.claude.com/docs/en/cli-reference) 查版本和登录状态。别把整份输出或配置文件贴到群里。
2. **账号或组织确实不对。** 先暂停会读写项目或产生费用的任务。按[安装渠道](https://code.claude.com/docs/en/setup)把出错的 Claude Code 更新到 2.1.352 或后续版本，重开终端，再确认选择的是哪个账号、哪个组织。若还发现自己不认识的登录记录，另查[设备和会话](signup-login.md)。
3. **账号没变，但显示 `Expired — log in again`。** 按[官方认证说明](https://code.claude.com/docs/en/authentication)用 `/login` 重新登录。续的是登录状态，不需要因此再买一次会员。无人值守的脚本还要单独查，原登录过期又无法刷新时，请求可能失败，也可能改用另一份已保存的凭据，算到对应组织的账上。

这里还有个容易看反的地方。[2.1.352 也修复了部分订阅登录被显示为 `Claude API` 的问题](https://code.claude.com/docs/en/changelog)，以及把个人消费上限或用量点数设置说成组织限制的问题。只看这个标签，不能断定已经扣了 API 余额。如果涉及费用，按[这笔 101.86 美元的案例](claude-code-billing.md)对照任务时间、凭据来源和 Console 用量。

## 明明是个人订阅，为什么让我找管理员？

[11 月 12 日的一份个人 Pro 工单](https://github.com/anthropics/claude-code/issues/109155)里，发帖人用的是 2.1.322，自述没加入 Team 或 Enterprise，终端仍提示组织禁用了订阅访问。他在[同日追更](https://github.com/anthropics/claude-code/issues/109155#:~:text=Update%3A%20after%20this%20was%20filed)里说，客服机器人指向了申诉表，自己登录受限页看到的却是 `This account isn't on hold`。这是当事人自述，不能确认这张旧工单就是本次修复的问题。

12 月 17 日的 [2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352) 明确了一个可以先查的原因。**订阅已经结束**时，旧版可能显示 `Your organization has disabled Claude subscription access`，也可能在 `/model` 里显示 `OAuth authentication is currently not allowed`。先回[原购买渠道查本期结束日期](payment.md)。已[取消下期续费](https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription)的用户，本期仍可能有效。

[12 月 16 日的 2.1.349 发布说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)确认，Team 和 Enterprise 成员遇到**账单逾期、套餐已结束，或没有能用 Claude Code 的席位**时，客户端曾把这三种情况都说成组织禁用了 Claude Code。更新能纠正提示，账单、套餐和席位仍得分别处理。

## 都写着 disabled，被停用的是订阅访问还是整个组织？

先对照[官方错误参考](https://code.claude.com/docs/en/errors#your-organization-has-disabled-claude-subscription-access)。看到 `Your organization has disabled Claude subscription access for Claude Code`，先在 Claude Code 里用 `/status` 核对账号和组织，再回到终端用 `claude --version` 查版本。还在用旧版就[按安装渠道更新](https://code.claude.com/docs/en/setup)，重开终端，再看提示有没有变。

确认自己走的是 Team 或 Enterprise 订阅，再查下面三项。

1. **请账单负责人核对组织套餐。** 最近一期付款是否逾期，套餐是否已经结束？同一天好几个同事都用不了，也值得先查这两项。
2. **请管理员看你分到的席位。** [官方席位说明](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan)写明，Team 每个席位都含 Claude Code，无需专门为了开通它升级到 Premium。新版 Enterprise 和自助开通的 Enterprise 也都包含 Claude Code。部分旧版 Enterprise 则要核对自己拿到的是不是含 Code 的 `Chat + Claude Code` 或 `Premium` 席位。
3. **账单和席位都正常，仍然提示订阅访问被禁用。** 请管理员确认组织是否允许用订阅登录 Claude Code。管理员找不到开关，可以[联系官方支持](https://support.claude.com/en/articles/9015913-how-to-get-support)。

如果写的是 `This organization has been disabled`，要查的是组织本身的状态。这和组织不允许使用订阅登录是两条不同的提示。2.1.349 的说明只提到 Team 和 Enterprise，2.1.352 列出了到期时可能出现的两句报错。两版都没说所有 403 都是误报。

## 网关每次都报 403，为什么重新登录也没用？

刚把 Claude Code 升到 2.1.347，通过公司网关用较新的模型，每发一句都报 403，重新登录也没用？如果报错里还点名拒绝了一个新的 beta 请求头，**先看出错的那台机器装的是哪一版。**

[12 月 15 日的 2.1.348 发布说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)确认，这种每条消息都失败的情况是 2.1.347 引入的问题，已在 2.1.348 修复。本文版本日期沿用[官方日志](https://code.claude.com/docs/en/changelog)的标注。

**公司代理还有一条预告。** [2.1.352 的变更记录](https://code.claude.com/docs/en/changelog)写的是 **2027 年 1 月 5 日或之后**。届时，经过代理或使用自定义 CA 的付费订阅，部分请求会发往 `/v1/messages/` 下的子路径。请网络管理员核对代理规则是否按 `/v1/messages` 前缀匹配。这个时间还没到，不能用它解释今天的 403。

### 2.1.347 刚修过 403，怎么又修了一次？

[2.1.347](https://github.com/anthropics/claude-code/releases/tag/v2.1.347) 修的是提示。防火墙、代理或组织策略拒绝请求时，老版本会叫你去 `/login`。这次 [2.1.348](https://github.com/anthropics/claude-code/releases/tag/v2.1.348) 修的是在特定网关下消息发不出去。下面三个条件一起出现时，优先核对这次修复。

- 实际发请求的 Claude Code 是 **2.1.347**。本机、远程服务器和 CI 可能各装了一份。
- 请求经过网关或云代理，使用较新的模型时每条消息都失败。
- **403 正文明确说拒绝了某个新加的 beta 请求头。** 发布说明没有列出具体模型和请求头名称。只有一个 403 数字，或只看到请求里有 beta 字段，还不能认定是这个问题。

先用 `claude --version` 查版本。如果正好对上，按[安装渠道](https://code.claude.com/docs/en/setup)更新，重开终端确认已用上 2.1.348 或后续版本。保留同一账号、模型和网关，发一句不涉及业务数据、也不需要调用工具的测试消息。如果仍然失败，把脱敏后的拒绝原因、时间和版本交给网关管理员核对。不要把带有凭据的完整请求头贴出来。

同一版还修了另一个容易看错的现象。在自动模式下，会话进行到后面，网关返回没有说明原因的 400 或 422 时，同一条消息可能被发送多达 13 次。这个数字只适用于[这条自动模式修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)，不能用来推算 403 的重试次数或实际扣费。

## 他没重新登录，一分钟后请求却成功了

11 月 13 日，一位在 macOS 上使用 Claude Code 2.1.323 的开发者在 [Issue #109521](https://github.com/anthropics/claude-code/issues/109521) 贴出了下面这行报错。

```text
Please run /login · API Error: 403 Attention Required! | Cloudflare
```

[同帖另一位开发者的记录](https://github.com/anthropics/claude-code/issues/109521#:~:text=A%20minute%20later,without%20a%20re-login)更能说明为什么容易误判。他的后台任务收到 `authentication_failed`，大约一分钟后，用原来保存的凭据发了一条简短请求就成功了。中间没重新登录。

如果脚本一收到 `authentication_failed` 就清掉登录信息，就可能把还在用的凭据删掉。先保留完整报错，再决定要不要重新认证。

回到这类误导人重新登录的提示，12 月有两版各修了一处。

| 版本 | 修正了哪条提示 |
| --- | --- |
| [12 月 11 日 · 2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) | API 因其他原因拒绝请求，例如 IP 被拦截时，客户端曾错误建议执行 `/login`。 |
| [12 月 14 日 · 2.1.347](https://github.com/anthropics/claude-code/releases/tag/v2.1.347) | 明确提到防火墙、代理或组织策略返回 403 时，客户端可能错误地要求重新登录。 |

两条更新都针对客户端的报错提示，未提及账号停用规则有变。发布说明没有点名上面那张工单，两者只能对照报错现象。

## 第一现场，在报错的窗口里查

先记下时间、时区和报错原文。在出错的终端或 CI 运行环境里，用下面两条命令看版本和登录状态。

```sh
claude --version
claude auth status --text
```

如果还在交互会话里，输入 [`/status`](https://code.claude.com/docs/en/commands) 看当前账号、版本和连接情况。[`claude auth status`](https://code.claude.com/docs/en/cli-reference) 显示已登录，也可能没有访问某个资源的权限。不要把完整输出贴到公开群里。

| 报错里还有哪句话 | 先做什么 |
| --- | --- |
| `Login expired · Please run /login` | 提示明确写着登录过期。使用 Claude 账号登录的交互会话，可按提示重新登录。 |
| `Request blocked before it reached Anthropic's API (HTTP 403)` | 请求在到达 API 前就受阻了。核对[官方支持地区](https://www.anthropic.com/legal/supported-regions)，在公司网络下请管理员确认代理或防火墙记录。 |
| `403 Request not allowed` | 如果是个人订阅，核对套餐是否有效。使用 Console 时，请管理员核对你是否有 `Claude Code` 或 `Developer` 角色。公司代理也可能影响请求。 |
| 2.1.347 通过网关调用较新模型，403 点名拒绝 beta 请求头 | [2.1.348 已修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)。更新后先核对执行任务的实际版本。 |
| `403 permission_error` | 若确认由 Anthropic API 返回，检查这份 API Key 所属组织、工作区及目标资源的权限。 |
| `This organization has been disabled` | 查当前凭据所属的组织。受限页若列出了该组织，点对应的 `Request a review` 申请复核。 |
| `Your account is on hold` | 用受影响的账号打开[受限页面](https://claude.ai/restricted)，看清列出的是个人还是组织。个人停用按[申诉步骤](appeal.md)处理。 |

表中只保留了方便比对的关键词。完整提示可查 [Claude Code 错误参考](https://code.claude.com/docs/en/errors)、[登录后仍报 403 的排查说明](https://code.claude.com/docs/en/troubleshoot-install#403-forbidden-after-login)、[API 错误说明](https://platform.claude.com/docs/en/api/errors)和[个人与组织的复核入口](https://support.claude.com/en/articles/8241253-safeguards-warnings-and-appeals)。

**先别急着敲 `/logout`。** [2.1.347 还改了退出时的处理方式](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)。`/logout` 和 `claude auth logout` 会尝试让最近用过的 MCP 服务器撤销登录授权，有些服务还会让你在其他电脑上退出。未能撤销的登录会有提示。

如果还在用旧版，按[安装方式](https://code.claude.com/docs/en/setup)更新。原生安装可用 `claude update`，通过 Homebrew 等包管理器安装的按对应渠道升级。重开终端再核对一次版本，尤其要留意 CI 与本机可能各装了一份。

## 网页还能聊，怎么会提示组织已停用？

在 [Issue #107563](https://github.com/anthropics/claude-code/issues/107563) 里，一位开发者说自己的 Console 组织在 11 月 5 日被暂停，组织复核也被驳回了。同一邮箱的个人 Claude 仍能使用。后来他联系支持，又被引导到个人账号的受限页。

如果错误里直接写了 `Your ANTHROPIC_API_KEY belongs to a disabled organization`，先查项目里是否还在用旧组织的密钥。[这份检查清单](claude-code-billing.md)可以帮你确认凭据来源，不用打印密钥。此时把本机配置全删了，反而难以查清任务当时用了哪个组织。

## 429 最容易被误修。加一秒重试，可能一整晚都在失败

做 Agent 的人经常把所有 429 都塞进重试队列。拿官方 Messages API 的两种 429 举例，最外层都写 `rate_limit_error`，下一步却完全不同。

| 继续展开 `error.details.error_code` | 含义 | 任务怎么处理 |
| --- | --- | --- |
| `enforced_spend_limit_reached` | 已触及相应用量层级的消费上限 | 暂停受影响任务，通知账单负责人。等待一秒不会恢复消费权限。 |
| `ramp_limit_exceeded` | 负载增长太快 | 降低并发，按 `retry-after` 等待，再逐步恢复。 |
| 字段为空或不认识 | 接口或错误类型可能没有这个细分字段 | 结合状态码、错误类型和响应头处理，限制重试次数，保留请求编号。 |

[官方限流文档](https://platform.claude.com/docs/en/api/rate-limits) 还提醒，Claude Code 工作区自己的消费上限也可能返回带 `retry-after` 的 429。只看有没有这个响应头，仍可能误判。上面的细分字段以 Messages API 为例，其他 API 未必返回。

顺手把另外三个常见错误记在一起。`401 authentication_error` 先查认证，`402 billing_error` 查账单，`529 overloaded_error` 看服务负载。具体例外以 [API 错误参考](https://platform.claude.com/docs/en/api/errors) 为准。

## 同事也报错了，怎么排除服务故障？

对照[官方状态页](https://status.claude.com/)时，先查报错当时的记录，再看受影响的产品和操作。以下均为北京时间。

- [12 月 27 日 18:40–19:30](claude-cloud-session-files.md) 是官方建议检查云端文件的时段，涉及 Claude Code 网页版和 Cowork。上面那位 Mac 用户在这次故障前就已提交了 Remote Control 报告。
- [12 月 18 日 23:08–23:27](https://status.claude.com/incidents/2bh29nlrjdcv)，Mythos 5.2 和 Fable 5.2 错误率升高，涉及网页、API、Claude Code 和 Cowork。23:59 是发布恢复公告的时间。实际影响持续 19 分钟，公告没有把账号停用或网关认证列为原因。
- [12 月 11 日 08:26–08:48](https://status.claude.com/incidents/ny2cxjf1b0hr)，恢复公告给出了 Mythos 5.2 和 Fable 5.2 的影响时段。最初的调查还提到 Opus 5.5 快速模式，恢复公告没有单独确认该模式的影响时段。
- [12 月 7 日 15:16–16:09](https://status.claude.com/incidents/ghh37vs48662)，多个模型错误率升高，影响网页、API、Claude Code 和 Cowork。整整 53 分钟，重装本地客户端也修不好上游。

## 发给技术支持，保留这几行就很有用

```text
发生时间和时区 / 客户端版本
出错范围 / 网页、终端、CI 哪些正常
认证方式 / 订阅、Console Key 或组织网关
HTTP 状态码 / error.type / error.details.error_code
目标模型 / 最近一次正常时间 / request_id
```

官方 API 返回的 `request-id` 响应头和错误体里的 `request_id` 可以帮支持人员定位同一个请求。完整编号只交给官方支持。公开求助时，把邮箱、组织标识、路径、密钥和业务内容都遮掉，保留判断问题所需的几项即可。

## 网页能用、CI 不能用：按这个顺序查一遍

1. **核对执行环境。** 用失败的那一份 CI 作业记录版本、模型、目标服务的域名和认证类别。只记录变量是否存在，不打印值。参考[零请求凭据检查](claude-code-billing.md)。
2. **找出谁返回了错误。** 自建或公司网关就先找网关日志和出错请求。官方 API 就留 `request-id` 给官方支持。如果报错明确说组织禁用，就查对应组织，不去对个人 Web 账号做无关的重装或重绑。
3. **不要让重试掩盖根因。** 对权限或支出问题暂停该批任务。对短时限流，降并发并遵守 `Retry-After`。恢复时先放行一个不会写入下游的检查任务，再决定是否放开队列。如果上一次是否执行成功不明，先查自己的任务结果，不要盲目重放会写文件或发消息的整条工作流。

---

[全部文章](../README.md)　·　2026-12-28 更新　·　以下两个入口均前往同一个非官方 Telegram 群。

**[Claude 账号购买](https://t.me/+KQzKhDI0DC1iMDFl)**　·　**[技术交流群](https://t.me/+KQzKhDI0DC1iMDFl)**
