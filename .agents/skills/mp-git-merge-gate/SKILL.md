---
name: mp-git-merge-gate
description: "Use for marketplace PR merge readiness / 合并门禁: verify CI, independent review and validation, resolved threads, current base and applicable release approvals."
---

# mp-git-merge-gate

先判别 PR 目标及实际 rulesets，读取 current head/base SHA、checks、reviews、threads 和候选合并树，确认最新可合并。按[执行规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)确认 PR 指向唯一集成主线 main，develop 只读。核对与最新 main 严格同步、四项必需检查的名称和来源、实际结果及讨论全部解决。平台要求的人工批准数为 0，独立 Review、Validation 和 Harness 仍须绑定当前候选，变化后复验，禁止绕过。A6 例外须专门签核。VERSION 变化合 main 须按[执行规范的验证与发布要求](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#verification-and-release)核实当前 head 非作者批准、明确发布授权及恢复条件。满足后按工作授权使用 Merge commit 并核对实际 SHA/tree 与复验；缺条件说明具体约束和最小参与，延期留原 Epic。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
