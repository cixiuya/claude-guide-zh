---
title: "Claude Code 插件统计里有 email，登录邮箱就发出去了吗？"
description: "从 GitHub 问题单 #121642 指出的 email 字段往回查，核对 Claude Code 插件统计的赋值条件、序列化和外部用户测试，分清邮箱、账号 ID 和错误报告。"
---

# Claude Code 插件统计里有 email，登录邮箱就发出去了吗？

**2026 年 12 月 31 日核查 · 适用于关心 Claude Code 内置及官方插件使用统计的用户。以问题单引用的源码为准，时间为北京时间。**

12 月 31 日 07:17，一位用 Windows 桌面版 Code 标签页的用户[在 GitHub 提了个问题](https://github.com/anthropics/claude-code/issues/121642)。插件统计的说明里只提到账号 ID，翻开代码，设备标识下一行却明明白白写着 `email`。那我用插件的时候，登录邮箱也跟着发给 Anthropic 了？

**按他引用的那版源码，标为 `external` 的这条统计记录会省掉邮箱，设备标识仍然可以跟着发出。** 这位用户在复现步骤里写得很清楚，他读了代码，没抓网络请求。问题单给了源码版本 `705f5bd`，没给自己装的桌面版构建号。下面就按同一份代码往回查。

## 第 22 行确实写着 email，值从哪来？

[第 22 行](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/hooks/entries/event-data-of/event-data-of.ts#L17-L25)把 `stamp.context.identity.email` 填到事件里。读到这里还缺两步。

1. [准备身份信息时](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/hooks/context/probe-of/probe-of.ts#L43-L45)，程序先判断用户类型是不是 `ant`，再把判断结果交给下一个函数。源码用它区分内部和外部环境。这里没拿 Pro、Max 或 Ultra 做条件。
2. [读账号配置时](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/hooks/context/identity/identity-of.ts#L36-L53)，程序确实读了邮箱。要把它留下来，程序要求上一步判定为内部环境，还要求邮箱是非空字符串。缺了任何一个条件，返回的邮箱值就是 `undefined`。

那服务端会收到一个空的 `email` 吗？看[字段名转换](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/hooks/entries/wire-of/wire-of.ts#L10-L24)和[整批事件转成 JSON 的地方](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/hooks/entries/batch-of.ts#L14-L23)。这里用的是 `JSON.stringify`，对象里值为 `undefined` 的属性会省略，连字段名都不会写进这段 JSON。

## 测试里会不会刚好没填邮箱？

[模拟账号配置](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/tests/fixtures/global-config.ts#L8-L16)里专门填了测试邮箱，[模拟会话](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/tests/fixtures/first-party-session.ts#L35-L43)也接上了这份配置。再看[外部环境的测试用例](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/tests/register.test.ts#L200-L225)，它把用户类型设为 `external`，记一次插件事件，等到批量发送，再检查第一条记录。

| 检查什么 | 测试要求 |
| --- | --- |
| 用户类型 | 为 `external` |
| 设备标识 | 能对上测试设备的 ID |
| 邮箱 | 整条记录里没有 `email` 这个属性 |

所以，不能从那一行代码推断普通用户的邮箱随插件统计一起发出。也别把「没有邮箱」理解成「完全匿名」。[同一版说明](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/README.md#L40-L62)还列了登录账号的标识。再往前翻到 [9 月 20 日的代码](https://github.com/anthropics/claude-code/blob/4564326dcaa6d0c2d0b70a01905dee351e1d418a/mods/telemetry/hooks/context/identity/identity-of.ts#L36-L53)，保留邮箱的条件当时就有。不能把 12 月 31 日的发帖时间当成客户端开始读取邮箱的时间。

## 我想关掉使用统计，去哪儿看？

先确认你关心的是哪一种数据。上面跟的是[内置和官方插件发往 Anthropic 的统计事件](https://github.com/anthropics/claude-code/blob/705f5bd48dadf27760f57b10db3c4b70f8691dc7/mods/telemetry/README.md#L3-L26)。公司另配的收集器、其他插件自己发的请求、网页登录和出错时提交的报告，都得分别看。这次核对的是公开源码和测试用例，没在当事人的电脑上实测。

[Claude Code 的数据使用说明](https://code.claude.com/docs/en/data-usage#telemetry-services)把两个设置分开列了。

- **想退出使用统计。** 在运行 Claude Code 的环境里设 `DISABLE_TELEMETRY=1`。官方提醒，这也会停用功能开关的判断，Remote Control 可能用不了。
- **想关掉错误报告。** 对应的是 `DISABLE_ERROR_REPORTING=1`。文档里说会在发出前过滤邮箱等信息，讲的是错误报告。前面核对插件事件，用的是插件自己的代码和测试。

想查 Anthropic 以前收到了哪些数据，可以按[隐私政策第 4 节](https://www.anthropic.com/legal/privacy)私下提交请求，写明使用时间、时区、版本和插件名，问清账号关联数据的范围。别把登录配置、授权头或完整请求贴到公开问题单里。

[模型改进和反馈](claude-feedback-privacy.md) · [桌面版设备检查](claude-desktop-device-check.md) · [返回手册](../README.md)
