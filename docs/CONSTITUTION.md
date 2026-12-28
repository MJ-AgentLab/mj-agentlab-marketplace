---
type: constitution
scope: marketplace
summary: "工程原则、决定权、独立验证和规范入口"
owner: marketplace-maintainers
created: 2026-12-28
updated: 2026-12-28
state: active
version: v1.1
layer: canonical
---

# MJ AgentLab Marketplace · 工程宪法

适用于本市场的维护、验证和交付。首次整理依据见 [MGA 需求及审定记录](../plans/MGA-marketplace-governance-alignment/INTENT.md)。当前主线和保护要求见[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)。规则生效与 Owner 最终接受分别记录。[PROJECT](PROJECT.md)维护本期需求、环境、分工和完成条件。

## 工程原则

1. 只建立当前交付所需的能力。保留用户安装入口、包的独立边界和有效检查。改动前核实真实配置、使用者与风险。
2. 同一范围的一项事实由一处维护。需求保留可恢复的接受版本，工作方案引用领域正本。只有确已接受的长期结论才写回相应正本。
3. 未参与实施的人或 Agent 对准确候选独立审验。证据绑定实际版本、输入、结果及未覆盖项。保留失败和复跑记录，分别报告工程通过、发布事实与人的接受。
4. 隔离工作树和验证环境。保护凭据、原件及未提交成果。不可逆或可能对外生效的动作先核授权、影响和恢复条件，缺项时停止依赖动作。

## 决策与授权

提出者或有依据的代表核对原意。Owner 或明确授权的代表决定范围、重大取舍、风险接受、操作授权和交付接受。记录决定人、时间、对象、准确版本、适用范围及未决部分。默认选项、沉默、机器通过和历史例外均不授予权限。

Agent 在实际授权内选择技术实现，执行、自查并如实报告限制。复用同范围授权前核对目标、对象、环境、权限和风险。公开推送、合并、规则变更、发行和删除分别核实适用授权与真实门禁。不得绕过保护。

## 适用规范

| 责任域 | 适用入口 |
|---|---|
| PM 项目与需求、EG 工程治理 | [原意与接受](rule/[STANDARD]_AI_Engineering_Intent.md)、[文档框架](rule/[STANDARD]_Documentation_Framework.md)、[工程执行](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md) |
| VC 版本与配置、DE 开发环境 | [提交约定](rule/[STANDARD]_Commit_Message_Convention.md)、[贡献入口](../CONTRIBUTING.md)、[工作区约束](../AGENTS.md) |
| ER 外部资源、SR 安全与风险 | [工程执行中的权限与恢复](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)、[项目资源边界](PROJECT.md) |
| SI 软件实现 | [市场清单](spec/[SPEC]_Marketplace_Json_Schema.md)、[插件清单](spec/[SPEC]_Plugin_Json_Schema.md)、[品牌](rule/[STANDARD]_Brand_Identity.md)及[各产品规范](INDEX.md) |
| QV 验证与确认、DO 交付与运行 | [验证与发布](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#verification-and-release)、[发布操作](runbook/[RUNBOOK]_Release_Operations.md) |

## 修订

长期原则、决策职责或适用规范入口有实质变化时，由 Owner 确认差异和生效范围。原位修订，保留前版 Git 提交、路径和决定依据，复核关联入口与执行结果。普通产品变更、阶段安排和领域规则细节分别回写其正本。
