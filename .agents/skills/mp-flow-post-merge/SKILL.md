---
name: mp-flow-post-merge
description: "Use after marketplace PR merge / 合并后验证 to verify target branches, release state, version preparation and safe cleanup within authorization."
---

# mp-flow-post-merge

获取实际 merge SHA/tree 和目标分支，确认 diff 和 VERSION；按[执行规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)核对 main 保护合入并复验受影响范围。Work ID 在 PLAN 或按需建立的 REPORT 追加证据，原制沿用主 REPORT，Issue 维护进度；延期留原 Epic，核心交付/全计划/Owner 接受分开，后续批次复用目录且同时一个主 PR。完成不搬迁/删除文档。正式发布之后核对标签绑定、Release 正文、published 状态与 immutability；不覆盖已发布版本或旧资产。不回同步或预升，后续发行须有明确授权。获得清理授权后使用 mp-git-cleanup 仅清理本任务已合并且无保留需求的工作树。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
