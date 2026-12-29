---
name: mp-flow-post-merge
description: "Use after marketplace PR merge / 合并后验证 to verify target branches, release state, version preparation and safe cleanup within authorization."
---

# mp-flow-post-merge

按[主线门禁](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)读回 main 实际 merge SHA、父提交及 tree，与已签回的 base/head/合并树比对。核对实际保护、四项指定来源检查成功、讨论解决、合并委托及适用的发行授权。核实 main 历史包含实际合并，按该提交核收适用的主线 CI，保留平台回执。未获关单委托时核实 Issue 仍开放。发现偏差立即上报并暂停后续操作。

核对 diff 并复验受影响范围。普通 PR 确认 VERSION 和 badge 未变、未新增 tag/Release。正式发行按[验证与发布](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#verification-and-release)及其引用的发布操作核对实际 SHA、标签绑定、Release 正文与 CHANGELOG、产物、published 状态、immutability 和安装复查。不覆盖旧版本或资产，不回同步或预升，后续发行另核授权。

Work ID 在 PLAN 或按需建立的 REPORT 追加证据，原制沿用主 REPORT，Issue 维护进度；延期留原 Epic，核心交付/全计划/Owner 接受分开，后续批次复用目录且同时一个主 PR。完成不搬迁/删除文档。Owner 明确委托关单且关闭条件全部满足后才可关单。获得清理授权后使用 mp-git-cleanup 仅清理本任务已合并且无保留需求的工作树。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
