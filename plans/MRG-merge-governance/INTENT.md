# MRG · 个人项目合并与发布治理需求

[项目](../../docs/PROJECT.md) · [主任务 #312](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312) · [方案](DESIGN.md) · [计划](PLAN.md)

## 问题与现状

本市场需要由 Codex 在明确委托、独立审验和检查齐备后执行普通 PR 合并。此前主线规范记录的平台人工批准数为 0，正式发行条款却仍要求当前 head 获得非作者批准。

[#311](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/311) 的四项检查通过，批准记录为空。该 PR 合入 main 后，[v8.4.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.4.0) 随之发布。保留当时的批准缺口，不追认合规。

## 期望结果

普通 PR 和另获明确发行授权的版本 PR 共用个人单主线门禁。Owner 决定公开范围、合并委托、发行及关单权限。独立审查、独立验收和真实 CI 继续约束每个候选。仅普通、低风险、同范围工作可复用明确委托，关单须单独委托。

## 成功判断

按[方案的验收策略](DESIGN.md#验收策略)逐项取证。普通工作不改变版本。缺委托、缺独立结论或候选漂移时停止。以 Codex 绑定准确 head 执行普通 Merge commit 的回执、实际双亲与合并树、主线历史及适用 CI 核收。

## 范围与约束

仅调整本市场的现行工程文档和相关仓库 Skill。保留 A6 专项例外、main 分支保护、六包九技能、发行工作流和既有历史。不得为验证额外发版、放宽检查或改动 SPE-Framework。团队和多长期分支策略不变。

## 来源与接受基线

公开需求依据见 2026-12-29 建立的主任务 #312。项目 Owner 提出本次需求，负责确认需求范围和最终接受。MRG V0.1 的公开基线为 v8.4.0，核定时 main 与该标签均指向 `60a04b0de37309af3f500f087abe9cece70721d9`。#311 仅为历史案例。本次治理调整尚未获得最终接受。

2026-12-30 策略修订（V0.2）。Owner 将合并方式改为 Codex 受委托合并。#312 原述的 GitHub 原生自动合并仅属 V0.1 历史范围，不再要求原生等待或独占窗口。保留原有记录，未取得的实证不追认为通过。

## 未决项

沿用主任务 #312 和唯一 [#313](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/313)。新候选须重新去标识独审，并由 Owner 单独确认精确 SHA、目标和公开范围。续推、修订公开说明及合并分别核权，原授权不自动延伸。未获关单委托时仅用 `Refs #312`，保持任务开放。
