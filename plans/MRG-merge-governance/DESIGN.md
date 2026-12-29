# MRG · 个人项目合并与发布治理方案

[主任务 #312](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312) · [原意](INTENT.md) · [计划](PLAN.md)

## 范围与取舍

V0.1 本地实施稿。由[执行规范](../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)统一规定个人单主线门禁，贡献、版本、发布及工程 Skill 从同一规则进入。保留历史时点的审批条件和失败记录。沿用 [SPE 个人项目委托原则](https://github.com/MJ-AgentLab/spe-framework/blob/29368cfc799f956d9dfd79a88daa8968e0e3057d/standards/collaboration/README.md#L15-L29)。

| 决定 | 依据 |
|---|---|
| 普通 PR 能否合入 | VERSION 不变。Owner 明确委托合并，同一 base、head 和预期合并树通过独立 Review、Validation 和 Main 复核。实际合入前还须满足全部主线门禁。 |
| 版本 PR 能否合入 | 叠加独立的正式发行授权、适用验收、版本与恢复检查。按[发布操作](../../docs/runbook/[RUNBOOK]_Release_Operations.md)核收 Tag、Release、CHANGELOG 和实际制品。 |
| 能否启用原生等待 | 仓库设置单独获准并生效。仅处理已签回的指定 PR，除真实必需检查仍在运行或排队外，其余条件均已满足。四项检查必须成功才可合入。 |

## 影响与风险

平台批准下限为 0，普通路径同步根 AGENTS.md，保留[文档框架](../../docs/rule/[STANDARD]_Documentation_Framework.md)的 A6 例外签核。独立 Agent 结论不能充当 GitHub 批准。首次公开、合并、变更设置、发行和关单分别核权。

GitHub 的[原生自动合并](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request)依据平台门禁执行。登记时的 [expectedHeadOid](https://docs.github.com/en/graphql/reference/pulls#enablepullrequestautomergeinput) 无法锁定后续推送或 base。登记前须能控制候选变更，计划变更先撤回并回读，意外漂移立即检查实际状态、撤回仍有效的请求并重新审验。若已合入，记录实际 SHA、树与偏差，暂停后续操作并报告。不能保证候选时不登记。

## 验收策略

| 项目 | 应取得的证据 |
|---|---|
| AC01 基线 | main、develop、v8.4.0、保护、检查来源、auto-merge 设置及 #311 实际合并记录。 |
| AC02–03 规则与委托 | 对照正本及调用入口。普通同版审验完备且有委托可走正常路径。缺任一独立结论、委托或有效检查时禁止合入。 |
| AC04–05 发布与隔离 | 用 #311 和离线正反例核发行条款，缺发布授权即停。比较版本、产品树、工作流及 A6 例外，保留专项签核。 |
| AC06–07 真实交付 | 唯一普通 PR 走正常 A6，留存必需检查待完成时的原生请求、检查成功记录、最终 SHA 与树、保护及零新增发行证据。全绿后直接合入不能替代原生等待。 |
| AC08 收尾 | 独立签回、Main 复盘、Owner 接受与具名资源回收记录。缺证项保留未验状态。 |
