# MPA · 工程能力增量采用方案

[主任务 #318](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/318) · [原意](INTENT.md) · [计划](PLAN.md)

## 范围与取舍

方案 A 的本地候选以 [SPE 0.5.0](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.5.0) 的 [固定来源](https://github.com/MJ-AgentLab/spe-framework/tree/7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b) 为比较目标。采用工具与市场分发包只证明可用的工具版本。工程生效值从下列记录恢复。

- [MGA #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 及 [#309 合入结果](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/a1f053c77c3bce14c44a65efd4152872aaa7d9dc) 对应 [35d49be](https://github.com/MJ-AgentLab/spe-framework/tree/35d49be572eda3f496e04ee84fb327c4c2b9c323) 的项目文档、无值登记及限定样本。以原审验和收尾记录为界。
- [MRG #312 最终验收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8199773831) 及 [合入核收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8194089437) 对应 [94285c3](https://github.com/MJ-AgentLab/spe-framework/tree/94285c3151506db0b81b4d7cf16eb0b5e9f41f11) 的单主线、委托及公开边界。后续治理取代的旧分支安排只作历史依据。

按[市场核验说明](../../README.md)独立取得包外回执和上游同提交验证器，校验实际安装副本。用显式 `project-adoption` 的官方预览脚本比较 7 项已验输入和 14 项目标，结果为增量采用。脚本只比较输入，表中处置另据规范原文、运行入口及接受记录判断。

## 能力与材料

下表是本次核对范围。生效清单只在 [PROJECT](../../docs/PROJECT.md) 维护。序号 01–07 为核对变更，08–14 为首次核对。没有可恢复的 SPE 接受记录时，保留可证的自有实现及其限制。

| 编号与能力 | 适用材料和处理依据 |
|---|---|
| 01 项目定义与导航 | 原位区分分发责任、使用者可依赖的结果、当前建设和历史。校准正式版与已结束任务。 |
| 02 工作记录 | 新复杂工作用三正本，简单工作沿 Issue。旧任务从原目录查证，有效在途工作按原约定接续。[已停止的路线](../../docs/INDEX.md#已停止的工作路线)保留原意及证据，新问题从当前 main 另立项。 |
| 03 个人凭证与授权 | 沿用无值引用、逐树忽略与索引检查。主体、环境、目标和权限变化时复核。 |
| 04 Local 证据 | 原授权只覆盖 MGA 的单份样本。新写前核对根级风险决定、边界、容量和配额，禁止把单批接受扩大到后续批次。 |
| 05 单主线工作区 | 工作区策略与 MRG 来源内容相同。沿用 main 和独立短期分支，旧树原位保留。 |
| 06 个人单主线委托 | 协作规范与 MRG 来源内容相同。保留同版审验、Main 签回、合并委托及独立关单条件。 |
| 07 首次公开推送 | 增补核对全部拟推历史、实际写入地址与引用、PR 文本和披露范围。保留逐候选独审及 Owner 单独确认。 |
| 08 Agent 指令与退出 | 根指令保留五类阅读入口。临时限制退出前核对原依据、有效期和在途依赖，避免按任务状态批量删除。 |
| 09 能力采用清单 | 根指令直达项目定义内的唯一清单。分列正式目标、当前来源、适用范围、状态限制、验证和接受依据。 |
| 10 责任与消费者范围 | 新需求沿 INTENT 核对责任、实际使用方、影响与成功条件，任务和成果双向可追溯。 |
| 11 项目本地配置 | 现有 Git 管理的 CI 基线留在原位。未查到必须共享的新配置，不建根。未来按消费者核对同一文件身份及缺失、无效和越界行为。 |
| 12 工作批次与同批证据 | 仅有获准产出时建批。过程材料用 `runs/<环境>/<工作标识>/<批次>/`，必要证据同身份封存到 `evidence/`，原任务保留安全索引与回执。 |
| 13 制品交接 | 复用独立上游取件、包外摘要、原字节镜像和市场校验。上游构建、代封存、镜像生产及部署不适用。 |
| 14 GitHub Release | 保留本仓先建草稿、安装核验和正式读回的顺序。记录与通用先建 Tag 流程的差异。已有正确发行只读回，禁止重复触发。 |

## 七份现役文件的修改边界

| 路径 | 修改及保留内容 |
|---|---|
| [AGENTS.md](../../AGENTS.md) | 更新首读摘要、实际执行边界、采用清单和临时指令退出指引，保留手写限制及有效历史入口。 |
| [docs/PROJECT.md](../../docs/PROJECT.md) | 维护 14 项清单、当前建设和历史依据，明确版本来源、分发职责及配置和资产适用条件。 |
| [docs/INDEX.md](../../docs/INDEX.md) | 校准现役导航并链接本工作及唯一清单。保留历史快照原有时点。 |
| [市场索引规范](../../docs/spec/[SPEC]_Marketplace_Json_Schema.md) | 对照实际登记说明六包十技能。修订时按领域正本补齐元数据，兼容清单仍指向旧版。 |
| [插件清单规范](../../docs/spec/[SPEC]_Plugin_Json_Schema.md) | 对照实际 manifest 和显式策略校准现役集合。保留各版行为合同及历史限制。 |
| [文档框架](../../docs/rule/[STANDARD]_Documentation_Framework.md) | 说明清单维护、按需更新、临时指令退出、新材料与旧入口的分界。 |
| [工程执行规范](../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md) | 明确公开前复核、批次与制品责任，沿用已有强制门禁及发行手册。 |

## 影响与风险

两份规范调整会触发 A6，根指令须实质同步。不得修改检查器、兼容来源、工作流或登记来消除差异。更强的逐候选确认和现役发行顺序继续生效，未来如需改变，另立决策。

原任务、旧发行账本、[MPU](../MPU-spe-update/DESIGN.md) 和 [MPU-02](../MPU02-spe-update/DESIGN.md) 的包外回执、MGA 证据保留原版本、路径和原工具。活动依赖若无法取回，先查来源、权限和指针。修正指针仍无法恢复时暂停该项，另报受影响对象和恢复依据，本任务不迁移。

## 验收策略

从维护者和插件使用者的真实入口分别核对，按[验收计划](PLAN.md)验证正反例。保持原有效值和可恢复的 Git 基线。未通过项记录影响、证据缺口和下一步。若实际入口已损坏，明确不可用范围，保全现场后在获准范围内恢复。
