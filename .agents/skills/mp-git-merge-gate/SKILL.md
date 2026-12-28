---
name: mp-git-merge-gate
description: "Use for marketplace PR merge readiness / 合并门禁: verify CI, independent approvals, resolved threads, current base and any unresolved publish authorization."
---

# mp-git-merge-gate

先判别 PR 目标及实际 rulesets，读取 current head/base SHA、checks、reviews、threads 和候选合并树，确认最新可合并。按[执行规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)，短期分支 PR 指向 main。独立审查、验证、Harness、A6、真实 CI 与线程检查绑定当前候选，变化后复验。现行保护要求的当前 head 非作者、最新推送者以外及适用 CODEOWNER 批准仍须满足，禁止绕过。个人零人工互审目标尚未生效。VERSION 变化合 main 需已明确发布授权及专门恢复条件。满足后按工作授权使用 Merge commit 并核对实际 SHA/tree 与复验；缺条件说明具体约束和最小参与，延期留原 Epic。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
