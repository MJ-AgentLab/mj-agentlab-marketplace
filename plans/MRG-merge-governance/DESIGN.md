# MRG · 个人项目合并与发布治理方案

[主任务 #312](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312) · [原意](INTENT.md) · [计划](PLAN.md)

## 范围与取舍

2026-12-30 策略修订（V0.2）。#312 原述的 GitHub 原生自动合并仅属历史范围。沿用 [#313](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/313)，由 Codex 按[执行规范](../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)受委托合并。新候选披露、公开说明修订与合并分别核权。保留历史审批条件与失败记录，最终接受另核。

依据 SPE [个人单主线的工作委托](https://github.com/MJ-AgentLab/spe-framework/blob/94285c3151506db0b81b4d7cf16eb0b5e9f41f11/standards/collaboration/README.md#个人单主线的工作委托)、[同步与共享写入](https://github.com/MJ-AgentLab/spe-framework/blob/94285c3151506db0b81b4d7cf16eb0b5e9f41f11/standards/version-control/README.md#3-同步与共享写入)和[分支与工作区策略](https://github.com/MJ-AgentLab/spe-framework/blob/94285c3151506db0b81b4d7cf16eb0b5e9f41f11/standards/version-control/workspace-policy.md)。

| 决定 | 依据 |
|---|---|
| 普通 PR 能否合入 | VERSION 不变。仅普通、低风险、同范围工作可复用 Owner 明确的合并委托。独立 Review 和 Validation 对同一 base、head、预期合并树通过，Main 签回。与最新 main 严格同步、非草稿、无冲突、讨论全解、无阻断意见，四项指定来源检查均须在本次 PR 上实际成功。 |
| 版本 PR 能否合入 | 叠加独立的正式发行授权、适用验收、版本与恢复检查。按[发布操作](../../docs/runbook/[RUNBOOK]_Release_Operations.md)核收 Tag、Release、CHANGELOG 和实际制品。 |
| 能否关单 | 关单另核委托及全部关闭条件。本次仅用 `Refs #312`，排除自动关单关联并核实 #312 仍开放。 |

## 影响与风险

平台批准下限为 0，普通路径同步根 AGENTS.md，保留[文档框架](../../docs/rule/[STANDARD]_Documentation_Framework.md)的 A6 例外签核。独立 Agent 结论不能充当 GitHub 批准。首次公开前由未参与实施者对提交、文件和说明去标识独审，再由 Owner 单独确认精确候选、目标与披露范围。候选或范围变化须重新审查和确认。权限变更、发行和清理另核授权。

Codex 按[受委托合并流程](../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#codex-受委托合并)重读候选和全部门禁，以签回的完整 head SHA 为前置条件执行普通 Merge commit。该条件不锁定 base。发现漂移、保护或委托失效、意外登记或证据缺失即停。响应不明先回读 PR 和主线，不盲重试。实际结果有偏差时保留证据、暂停并报告。

## 验收策略

| 项目 | 应取得的证据 |
|---|---|
| AC01 基线 | 保留原基线核定结果，包括 main、develop、v8.4.0、当时的两条保护规则、四项检查来源及 #311 实际合并记录。远端 develop 及其专属规则已移除，AC05、AC07 核对清理前后未变的 main 保护。 |
| AC02–03 规则与委托 | 对照正本及调用入口。普通同版审验完备且有委托可走正常路径。缺任一独立结论、委托或有效检查时禁止合入。 |
| AC04–05 发布与隔离 | 用 #311 和离线正反例核发行条款，缺发布授权即停。比较版本、产品树、工作流及 A6 例外，保留专项签核。 |
| AC06–07 真实交付 | 在 #313 核实正常 A6、同版签回、有效委托、四项 PR 检查成功及绑定精确 head 的合并回执。核对实际 merge SHA、双亲、树、main 历史和适用 CI。main 保护不变，不启用原生自动合并，#312 保持开放，不改 VERSION 或正式包，不新增 Tag/Release。 |
| AC08 收尾 | 独立签回、Main 复盘、Owner 接受与具名资源回收记录。缺证项保留未验状态。 |
