---
name: mp-git-merge-gate
description: "Use for marketplace PR merge readiness / 合并门禁: verify the exact candidate, independent review and validation, CI and delegation before merging the reviewed head with a merge commit."
---

# mp-git-merge-gate

按[主线门禁](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)核对实际权限、Rulesets、目标 main、严格同步、无冲突、非草稿、无阻断意见及讨论全部解决。develop 只读。

1. 固定 base SHA、head SHA 和候选合并树 SHA。核对 Harness、A6、独立 Review 和 Validation 通过、Main 对同一候选签回，以及 Owner 明确覆盖本次操作的合并委托。普通和获准发行的版本 PR 均按平台人工批准数 0 办理。[A6 例外](../../../docs/rule/[STANDARD]_Documentation_Framework.md)仍须当前 head 的合格非作者专门签核。VERSION 变化须先按[验证与发布](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#verification-and-release)及其引用的发布操作另核发行授权、适用验收及恢复条件。
2. 逐项核实四项必需检查的名称、来源、PR 事件和候选覆盖。只有四项实际成功才可合入，只用 Merge commit，不绕过。缺失、等待、跳过、neutral、失败、取消或不明均停止。
3. 仅普通、低风险、同范围工作可复用明确委托。未获关单委托时只用 `Refs`，排除自动关单关联。按[受委托合并流程](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#codex-受委托合并)重读最新 main、base/head/合并树和全部门禁。候选漂移、保护或授权变化、意外自动合并请求、证据不全时停止。重验受影响范围并重新签回。
4. 条件全部满足后，Codex 用完整 head SHA 作为 `sha` 前置条件，指定 `merge_method` 为 `merge`。保留调用回执。结果不明先回读 PR 和目标历史，不盲重试。合入后交 [mp-flow-post-merge](../mp-flow-post-merge/SKILL.md) 复验。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
