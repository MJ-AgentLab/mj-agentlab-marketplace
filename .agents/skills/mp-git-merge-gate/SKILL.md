---
name: mp-git-merge-gate
description: "Use for marketplace PR merge readiness / 合并门禁: verify the exact candidate, independent review and validation, CI and delegation before merging or requesting GitHub auto-merge."
---

# mp-git-merge-gate

按[主线门禁](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)核对实际权限、Rulesets、目标 main、严格同步、无冲突、非草稿、无阻断意见及讨论全部解决。develop 只读。

1. 固定 base SHA、head SHA 和候选合并树 SHA。核对 Harness、A6、独立 Review 和 Validation 通过、Main 对同一候选签回，以及 Owner 明确覆盖本次操作的合并委托。普通和获准发行的版本 PR 均按平台人工批准数 0 办理。[A6 例外](../../../docs/rule/[STANDARD]_Documentation_Framework.md)仍须当前 head 的合格非作者专门签核。VERSION 变化须先按[验证与发布](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#verification-and-release)及其引用的发布操作另核发行授权、适用验收及恢复条件。
2. 逐项核实四项必需检查的名称、来源、PR 事件和候选覆盖。只有四项实际成功才可合入，只用 Merge commit，不绕过。缺失、跳过、neutral、失败、取消或不明均停止。
3. 如获准使用[原生自动合并](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#native-auto-merge)，先确认仓库已单独获批启用。满足全部非 CI 条件，四项均为成功或真实等待且至少一项仍在等待，才可对指定 PR 用 `enablePullRequestAutoMerge`、`expectedHeadOid` 和 `MERGE` 登记并读回 `autoMergeRequest`。无法保证仅已签回候选在四项成功后合入时 HOLD。不制造等待，不以普通即时合入代替原生实证。
4. 请求不锁定后续候选。变更前先撤回并确认。发生漂移或门禁异常即暂停，撤回待合并请求并读回状态，重验受影响范围并重新签回。合入后交 [mp-flow-post-merge](../mp-flow-post-merge/SKILL.md) 复验。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
