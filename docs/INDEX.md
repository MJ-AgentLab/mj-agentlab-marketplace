---
type: guide
scope: marketplace
summary: "当前 ChatGPT/Codex 文档、历史决策与退役资料导航"
owner: marketplace-maintainers
created: 2026-10-09
updated: 2027-01-01
state: active
version: v2.127
layer: canonical
---

# 文档索引

## 从这里开始

| 要查的内容 | 入口与维护责任 |
|---|---|
| 安装、公开能力及版本 | 产品维护者更新 [README](../README.md) 与 [CHANGELOG](../CHANGELOG.md)，术语见 [GLOSSARY](../GLOSSARY.md) |
| MPA｜工程能力增量采用 | [唯一能力采用清单](PROJECT.md#能力采用清单) · [原意](../plans/MPA-engineering-adoption/INTENT.md) · [方案](../plans/MPA-engineering-adoption/DESIGN.md) · [计划](../plans/MPA-engineering-adoption/PLAN.md) · [跟踪 #318](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/318) |
| MPU-02｜[市场 v8.6.0 已发布](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0) | [原意](../plans/MPU02-spe-update/INTENT.md) · [方案](../plans/MPU02-spe-update/DESIGN.md) · [计划](../plans/MPU02-spe-update/PLAN.md) · [SPE 0.5.0 核验](../plugins/spe-framework/README.md) · [包外回执](../plans/MPU02-spe-update/evidence/sources/spc-receipt.json) |
| 现役六包十技能 | [市场登记](spec/[SPEC]_Marketplace_Json_Schema.md) · [根清单与七项显式策略](spec/[SPEC]_Plugin_Json_Schema.md#现役清单与调用策略) · [升级指南](guide/[GUIDE]_ChatGPT_Codex_Upgrade.md) |
| MPU｜市场 8.5.0 | [原意](../plans/MPU-spe-update/INTENT.md) · [方案](../plans/MPU-spe-update/DESIGN.md) · [计划](../plans/MPU-spe-update/PLAN.md) · [SPE 0.4.0 使用与核验](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/blob/v8.5.0/plugins/spe-framework/README.md) |
| SPD｜市场 8.4.0 | [跟踪 #310](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/310) · [SPE 0.3.1 使用与核验](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/blob/v8.4.0/plugins/spe-framework/README.md) · [上游版本与正式制品摘要](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.3.1) |
| 本期需求、工程原则 | Owner 决定，维护者原位更新 [PROJECT](PROJECT.md) 和 [CONSTITUTION](CONSTITUTION.md)。主线和分支保护见[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests) |
| 工作区与领域规则 | 工程维护者维护 [AGENTS](../AGENTS.md)、[贡献入口](../CONTRIBUTING.md)和[文档框架](rule/[STANDARD]_Documentation_Framework.md)。各领域以对应规范和实际配置为准 |
| 新工作 | 执行人按[三份工作文档模板](_templates/TEMPLATE_WORK.md)登记复杂任务。小任务用 Issue。进度和决定据真实任务记录 |
| 个人项目合并与发布 | [MRG 需求](../plans/MRG-merge-governance/INTENT.md) · [方案](../plans/MRG-merge-governance/DESIGN.md) · [计划](../plans/MRG-merge-governance/PLAN.md) · [#312 最终验收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8199773831) · [主线门禁](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests) · [发布操作](runbook/[RUNBOOK]_Release_Operations.md) |
| 单主线治理 | [MGA 原意](../plans/MGA-marketplace-governance-alignment/INTENT.md) · [审定方案](../plans/MGA-marketplace-governance-alignment/DESIGN.md) · [计划与实查](../plans/MGA-marketplace-governance-alignment/PLAN.md) · [跟踪 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) · [收尾依据](PROJECT.md#已交付范围与原依据) |

## Current8.3.5 publication and continuation

本节及下方各批次保留当时的版本与审批口径。MRG 核定的 [v8.4.0 公开基线](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.4.0) 属于历史。现行版本与合并、发布规则见[首读导航](#从这里开始)。

2026-10-21（Asia/Taipei）：[#303](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/303)已合入main，Marketplace8.3.5/HTML0.1.40/Communication0.1.1已真实公开；实际身份、资源复用与批准NOT_MET见[835账本当前结果](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md#actual-pr303-publication-and-continuation)及[274唯一任务](../plans/274-html-learning-artifact/INDEX.md#actual-pr303-publication-and-continuation)。独立actualmain/tag闭包已取得PASS_LIMITED_IDENTITY_AND_REUSED_ACCEPTANCE（资源身份与既有验收复用），原.37限定接受、延期、NOT_MEASURED和完整计划OPEN保持。

#304 导航、#305 同步和 #306 的 8.3.6 历史预升记录保留，预升未发布。[#308](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/308) 已合入 main。现以 main 为唯一集成主线，远端 develop 已移除，治理与验收边界见 [PROJECT](PROJECT.md)。

以下为#303合入前的准备及历史导航快照；其中“当前”“公开仍834”“尚未发布”和旧排除299只对应各自原时点，现行公开状态以上节及835账本为准。

当前8.3.5/#303沿Owner后续授权合并HTML0.1.40修复及Communication0.1.1新名称/英文简介；完整actualdevelop150356及补丁4248纳入，未变验收复用，新增元数据/版本/闭包与最终head保护门禁独立。见[835当前账本](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md#current-combined-release-scope)与[274唯一任务](../plans/274-html-learning-artifact/INDEX.md#current-combined835-release-preparation)。公开仍834，旧缺口/延期和原.37限定接受保留。下一步推荐完成新增检查/独审后更新同一#303，再核真实批准与发布身份。以下为原时点记录。

- [835修复发行准备](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)：同#274以实际302/.40修复为发布来源，保完整main ancestry与Issue299范围隔离。公开834、835候选/保护/公开/真实tag各分项；旧FAIL/UNKNOWN、批准缺口、D01延期与原.37限定接受保留。实际develop新验已通过；下一步推荐完成本轮发行候选检查及独立复核，提交唯一835→protectedmain，当前head真实批准/CI/线程/latestbase满足后正常合入。后继进度以Issue274及外部冻结回执为准。

## 工程任务与文档分层

2026-12-28 按主 Issue 与后续决定核对六个原制目录。沿 INDEX 查来源清单，按 PLAN 核范围，按 REPORT 查当时结果。目录、原文与证据原位保留。后续决定按所指版本查证，历史失败、未覆盖项与批准缺口仍按原记录解释。

### 已完成任务的原位历史归档

| 已关闭的主任务 | 原始工作目录 | 收尾范围与证据 |
|---|---|---|
| [HTML Guide Kit #217](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/217) | [INDEX](../plans/217-html-guide-kit/INDEX.md) · [PLAN](../plans/217-html-guide-kit/[PLAN]_HTML_Guide_Kit.md) · [REPORT](../plans/217-html-guide-kit/[REPORT]_HTML_Guide_Kit.md) | 0.1.36 按调整后的工程范围收尾。目录事后整理 PR1 交付链，[43 项资源回执](../plans/217-html-guide-kit/evidence/pr1-resource-verification.json)仅覆盖原清单。自检题前提缺失与使用反馈转 [#239](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/239)。 |
| [任务文档分层 #257](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257) | [INDEX](../plans/257-task-documentation/INDEX.md) · [PLAN](../plans/257-task-documentation/[PLAN]_Task_Documentation.md) · [REPORT](../plans/257-task-documentation/[REPORT]_Task_Documentation.md) | [Q12](../plans/257-task-documentation/evidence/sources/owner-final-acceptance-q12.json) 接受文档机制与 HTML PR1 阅读试行，按需推广。[Q13](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257#issuecomment-6257443714) 接受本次收尾。#258、#262 的批准缺口保留，接受范围不含 HTML 整体产品。 |

### 已停止的工作路线

下表四项于 2026-12-29 以 `CLOSED`（`not_planned`）关闭，停止原路线。旧目录仅供原位查证，历史计划和授权不自动恢复。关闭不追认修复、通过或最终接受。新问题从当前 main 另立项，按新范围核验授权。

另见 Learning Evidence 的 [#209 关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/209#issuecomment-8193002422)与 [#215 关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/215#issuecomment-8193000000)。原授权仅限当时范围，延期与未测项按原记录查证。

| 主任务与关闭依据 | 原始目录 | 当时交付或接受范围 | 历史限制与缺口 |
|---|---|---|---|
| [Communication Kit #222](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222) · [关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222#issuecomment-8192997654) | [INDEX](../plans/222-communication-kit/INDEX.md) · [PLAN](../plans/222-communication-kit/[PLAN]_Communication_Kit.md) · [REPORT](../plans/222-communication-kit/[REPORT]_Communication_Kit.md) | 0.1.1 随市场 8.3.5 公开。原计划及捕获记录仅供查证。 | CLI 部分通过、客户端和窗口覆盖有限，现实效果未测。关闭不补足最终接受。 |
| [INTENT 机制 #263](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/263) · [关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/263#issuecomment-8192993424) | [INDEX](../plans/263-intent-mechanism/INDEX.md) · [PLAN](../plans/263-intent-mechanism/[PLAN]_Intent_Mechanism.md) · [REPORT](../plans/263-intent-mechanism/[REPORT]_Intent_Mechanism.md) | #264 交付核心。[后续接受决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/263#issuecomment-6259305438)覆盖核心与文档成品，保留整理稿的草稿状态。 | 原生未答窗口持续显示延期，长期效果未测，历史批准缺口保留。 |
| [计划路径统一 #269](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/269) · [关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/269#issuecomment-8192990371) | [INDEX](../plans/269-plans-path-unification/INDEX.md) · [PLAN](../plans/269-plans-path-unification/[PLAN]_Plans_Path_Unification.md) · [REPORT](../plans/269-plans-path-unification/[REPORT]_Plans_Path_Unification.md) | [INT-2026-002](intent/[INTENT]_INT-2026-002_Plans_Path_Unification.md) 的 B1 已接受。#270 统一目录并撤除旧路径兼容，#273 已合入收尾记录。 | 原生未答窗口持续显示延期，当时未确认 Owner 最终成品接受。其他历史兼容范围不变。 |
| [HTML 学习制品 #274](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/274) · [关闭决定](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/274#issuecomment-8192987988) | [INDEX](../plans/274-html-learning-artifact/INDEX.md) · [PLAN](../plans/274-html-learning-artifact/[PLAN]_HTML_Learning_Artifact.md) · [REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md) | HTML 0.1.40 已公开，#304–306 导航、同步和预升已收尾。8.3.6 未发布。 | 0.1.37 限定接受不外推。D01 等客户端验证延期，效果未测，当时全计划未完成，最终接受未确认。 |

### 原制规范、模板与历史依据

原制任务按[分层与交付 ADR](adr/[ADR]_Task_Documentation_Layers_And_Delivery.md)、[文档框架](rule/[STANDARD]_Documentation_Framework.md)和[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)使用 canonical/working 两层、九字段、稳定任务目录与主 PLAN/REPORT。草稿正本和完成过程材料保持各自层次；旧文档仅按[显式兼容范围](_meta/document-layer-compatibility.json)渐进接入，不能推定全量完成。

- [INTENT 规范](rule/[STANDARD]_AI_Engineering_Intent.md)、[新增 ADR](adr/[ADR]_Intent_Mechanism_Addition.md)、[原制独立正本索引](intent/INDEX.md)与[原制模板](_templates/TEMPLATE_INTENT.md)：分层唯一原意、完整接受基线、稳定身份及工程覆盖；简单明确任务继续 Issue 原意区。
- 原制任务接续用 [TASK INDEX 模板](_templates/TEMPLATE_TASK_INDEX.md)、[PLAN 模板](_templates/TEMPLATE_PLAN.md)、[REPORT 模板](_templates/TEMPLATE_REPORT.md)
- [HTML 学习制品原意 INT-2026-003](intent/[INTENT]_INT-2026-003_HTML_Learning_Artifact.md) · [扩展 ADR](adr/[ADR]_HTML_Learning_Artifact_Extension.md) · [site SPEC](spec/[SPEC]_HTML_Learning_Artifact.md) · [使用指南](guide/[GUIDE]_HTML_Learning_Artifact.md) · [B2/U2 选择性统一基线](../plans/274-html-learning-artifact/[PLAN]_HTML_Learning_Artifact.md#selective-alignment-baseline)
- 历史 [Documentation Framework v2.0](archive/[DEPRECATED]_[STANDARD]_Documentation_Framework_v2.0.md)、[AI Execution v2.1](archive/[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v2.1.md)与[Git 来源账本](archive/history-sources.json)

下方历史阶段保持原范围和事实；任务完成不触发再次搬迁。

## 当前性能维护

[#245](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/245)五阶段#246/#247/#248/#249/#251均已合入develop。四性能门槛/完整24样本通过、保留default；最终actual6df新492/492、13安装、6Diagram+18LEK及15清理通过并独立复核。Owner明确仅对245接受历史批准/bypass缺项后，Issue于2026-10-16T13:09:52Z以Completed关闭；原NOT_MET、历史失败和调度限制保留，例外不外推。见[账本](runbook/[RUNBOOK]_Windows_CI_Performance_Acceptance.md)与[最终收尾回执](runbook/evidence/ci-performance-245-final-closeout.json)。

> 以下整体发布段为#303合入前历史阶段快照；不将其中旧待办重启为本轮要求。

## 当前整体发布

2026-10-21台北：#294已实际合入develop6b并预升市场8.3.5、完整含main931e，尚未发布；公开仍834/HTML0.1.39。#295因Windows owned-browser回收缺陷关闭未合入；本批HTML0.1.40 manifest已应用、实现及末轮定向验/有限独审完成，完整Harness/新13/CI/保护交付和重建发行仍待证。见[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#windows-owned-browser-recovery-and-html0140-repair-candidate)，延期/历史缺口及原.37限定接受保留。

下一步推荐：独立审代码/文档并完成固定新候选完整门禁，正常protected develop交付/actual复验后重建835发行；原因是有限定向运行及精确事故恢复不能替代完整候选验收。未来本批PR/CI/合并仅回Issue及外部证据，无新实质差异不递归纯证据PR。

以下旧current为各自原时点快照。

2026-10-21台北：#293实际developac36完整继承main931e，新13/178及本机/Python独立复验后，本轮仅市场8.3.5预升候选未合入/未发布；默认安装保持真实8.3.4/HTML0.1.39，批准/延期/原接受边界见[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#actual-pr293-develop-verification-and-marketplace835-pre-bump)。

下一步推荐：完成本轮预升候选的来源/文档/A6、适用工程检查及独审后，提交Issue274唯一主PR→protecteddevelop；新head真实非作者且非latest-pusher批准、实际requiredchecks（包括适用A6）、线程及最新base满足后才正常合入。理由是实际完整同步与新复验已支持市场预升，预升不等于正式发行或新能力接受。候选自身PR/CI/实际merge只回Issue和外部冻结回执，无新实质差异不递归纯证据PR。

以下旧current为各自原时点。

2026-10-21台北：#292实际main931e已完成新的13安装与独占本机复验，当前完整main同步develop候选，未称已合入；公开仍8.3.4/HTML0.1.39 tag5898。原件与权限缺口见[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#actual-pr292-main-verification-and-full-synchronization)，原接受/延期/效果分别保留。

下一步推荐：完成本轮完整同步候选的来源/文档/A6、适用工程检查和独立审查后，提交唯一主PR→protected develop；当前head真实非作者且非latest-pusher批准、CI/Structure、项目A6、线程及最新base满足后才正常合入。理由是actualmain新验已支持完整同步，而保护批准不能由旧bypass或合成审查替代。实际同步合入并新验后，才在后继独立范围DryRun→Apply仅市场下一补丁；本轮不预升8.3.5、不发布。

以下旧current为各自原时点快照。

v8.3.4/HTML0.1.39已由#291实际main5898公开，新actualmain及真实tag十三安装通过；[当前账本](runbook/[RUNBOOK]_Marketplace_8_3_4_Release_Readiness.md)与[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#actual-pr291-publication-and-post-publication-checks)区分原件、批准NOT_MET、延期和旧接受。本轮默认导航更新到真实834，版本/运行不变。

下一步推荐：先正常合入本轮有界main安装导航/记录PR，再以包含该实际merge的完整main ancestry向protected develop同步；同步实际合入并新验后，才DryRun→Apply仅市场下一补丁预升。理由是默认安装应先抵达已验证公开版本，随后保持main/develop历史与版本准备有序。当前head真实批准/CI/A6/线程/latestbase保持门禁，无新增Owner产品决定。

以下旧current/待办为各自原时点快照。

8.3.4/HTML0.1.39发行准备见[当前账本](runbook/[RUNBOOK]_Marketplace_8_3_4_Release_Readiness.md)与[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#actual-pr290-verification-and-html0139-release-preparation)：actual290新验通过，公开仍v8.3.3，保护合入/公开/tag新验/接受各待真实结果。

下一步推荐：完成本轮发行候选来源/文档/A6及独立复核，向受保护main提交唯一8.3.4发行PR；当前head CI、真实非作者且非latest-pusher批准、线程及最新base满足后才正常合入，核actualmain再按既有draft-first流程公开与真实tag新十三安装。理由是实际develop已完成市场预升和新验，HTML0.1.39的新增/继承/延期边界可分别恢复；正式公开与Owner接受不可由候选通过替代。

以下旧current/待办为各自原时点快照；当前以Issue274及本节为准。


2026-10-20：#289已于13:09:38Z合入develop **f3e8ba322109e2a43dcdcd68fdd2f0c655c78240/tree6daad5a9e9f9d749e48e38b148657195c3ed2fa5**，parents a4892f51＋6de4be7d，完整继承main f18aa09；HTML0.1.39选择性统一已进入develop、尚未发布。实际develop新本机652总/651PASS/0FAIL/1平台skip、strict/CLI0.147.0及新13/178、实际Python和15精确根清理通过。其后在隔离候选DryRun零写→Apply仅VERSION+badge预升未发布8.3.4（尚待新保护PR合入），实际develop市场仍8.3.3；HTML0.1.39及其他插件保持；默认公开安装仍v8.3.3/HTML0.1.38。

suite4620018712实际bypass、reviews=[]/批准NOT_MET，Agent未执行该保护合并；旧Linux启动FAIL/UNKNOWN与一次同条件有界复验成功分记，成功不等于根因修复。D01持续窗口等延期非PASS、效果NOT_MEASURED、完整计划OPEN，原核心ACCEPTED_LIMITED不扩至0.1.38/Site v2/0.1.39；无新模型/桌面/第二客户端/原生/Sites测试或受众变更，无新增Owner实质决定。

下一步推荐：完成本轮预升候选的来源/文档/A6及独立复核，提交唯一新主PR→protected develop，并核对当前head CI、真实非作者且非latest-pusher批准、线程和最新base；理由是实际同步复验已具备预升前提，而预升不等于正式发行。自身PR/CI/实际合入结果接Issue274与外部冻结回执，无新实质差异不递归纯证据PR。

以下旧current/待办段均为各自原时点快照；本轮进度以Issue274与本节为准。


本节为同步子候选提交前固定快照；自身后继commit/子PR/唯一develop主PR、CI/实际合并和固定提交安装结果以Issue274及外部不可变回执为准，不以本快照替代实际交付。

2026-10-20：PR287已于11:42:47Z实际合入main **f18aa09be0cc4a96b5005157566f7f4fd4947c95/tree6f921a482ba927b82e4c5d8d13ab9e1c8559edd6**，与预解输入树相同；完整actualmain已在隔离同步子候选中正常merge；本快照不声明后继集成或protected develop已交付。公开仍v8.3.3/HTML0.1.38，0.1.39仍未发布候选，市场VERSION8.3.3保持。内部285/286的按需Matt/设计共识、可选主题、本地交付及原材料保护保持。

下一步推荐：先完成本轮新候选工程检查、全来源逐字节核验及独立复核，通过内部子PR门禁后正常合入既有集成分支；随后以唯一主PR→protected develop交付完整main ancestry及0.1.39。理由是以真实同步候选检查支持交付，保留已公开历史和当前保护要求。实际develop合入并复验后才可DryRun→Apply仅市场8.3.4预升；当前未执行。无新增Owner实质决定。

原核心ACCEPTED_LIMITED不扩至0.1.38/Site v2/0.1.39，完整计划OPEN、效果NOT_MEASURED、D01持续窗口及其他延期非PASS。实际suite4618651818为bypass、reviews=[]、批准NOT_MET；Agent未执行此次保护合并或bypass，后继保护批准不得复用为豁免。当前head新CI/真实独立批准/线程/latestbase及actualdevelop同步复验各自待证。

以下为两条分支各自时点的历史快照；其中未发布/活动PR/待检查等状态保留原时点，不作为当前状态。

2026-10-20：v8.3.3/HTML0.1.38已由PR284实际main/tag fdede公开，独立发布观察、actualmain工程及真实tag新验通过；真实bypass/批准NOT_MET、首次TEMP checkout失败与旧FAIL/UNKNOWN保持。当前修正main默认安装导航，之后完整main同步与已授权0.1.39在唯一develop主PR承接；8.3.4仅actualsync复验后。详见[8.3.3账本](runbook/[RUNBOOK]_Marketplace_8_3_3_Release_Readiness.md#actual-publication-and-current-continuation)，Owner接受/延期/效果独立。

下列日期条目是各自历史快照。

2026-10-20：#283已合入develop a4892f51，同已测tree196daab8，actual新本机/13安装及精确清理通过；同一私有Site version2前向修复已部署。当前准备Marketplace8.3.3/HTML0.1.38发行，公开仍v8.3.2。范围、来源和新main发行待办见[8.3.3账本](runbook/[RUNBOOK]_Marketplace_8_3_3_Release_Readiness.md)；Owner核心ACCEPTED_LIMITED与完整计划OPEN、延期/NOT_MEASURED及历史批准NOT_MET分别保留，Agent不bypass。下方旧日期记录保持原范围。

此前选择性统一准备快照：

2026-10-20选择性统一准备：0.1.38仍为修复候选，#284保持open且冻结；本批同Issue274排队准备0.1.39，不开第二活动主PR，Marketplace8.3.3仍未发布且版本不动，公开仍v8.3.2/HTML0.1.37。本批新增设计、主题及本地交付验收未完成，旧核心接受不扩张；原生窗口/第二客户端延期非PASS、效果NOT_MEASURED、历史保护批准NOT_MET和FAIL/UNKNOWN保留。唯一决定正本及完整来源定位见[主PLAN本次基线](../plans/274-html-learning-artifact/[PLAN]_HTML_Learning_Artifact.md#selective-alignment-baseline)，实际结果仍由同一REPORT报告。

下段为此前恢复批次记录，候选及排队状态以上段和Issue为准。

2026-10-20：#282已合入develop908d2953；Owner已明确接受当前交付核心并保留全部延期/历史缺口（ACCEPTED_LIMITED），完整计划仍OPEN。本轮按同一五边界自主恢复可执行工程项，新发现边界对比度与输出许可缺件，准备HTML0.1.38修复候选；公开仍v8.3.2/HTML0.1.37，市场8.3.3未发布。原生窗口/原生派发/第二客户端仍延期，历史FAIL/UNKNOWN/bypass及批准NOT_MET不追认。 余项/恢复条件见同一[任务REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#deferral-recovery-results)。下方为之前各轮的原日期记录。

2026-10-20当前：[PR281](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/281)已于00:00:09Z（本地08:00:09）合入develop62945150，与已测候选同tree6659；仅市场8.3.3预升已交付、仍未发布，插件及公开v8.3.2/f906保持。候选CI与actual629新验分记，actual本机/strict/CLI通过，新13/实际Python/15精确根清理通过；实际bypass/批准NOT_MET、旧FAIL/根因UNKNOWN、延期与Owner接受独立，进度以Issue274为准。见[唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#current-sync-merge-and-marketplace-prebump)。

下列为PR281实际合入前各轮准备快照，其中未创建/后继待证只代表当时状态，当前以上段和Issue为准。

当前（Asia/Taipei2026-10-20）：[同步PR280](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/280)于UTC19日16:37:27Z合入develop4d10a067/tree db49629f，同ef85/535 tree并完整继承main e3dc；公开8.3.2 tag/Release仍f906、正文未变。实际suite4603805882为Owner bypass，pull_request FAIL缺latest-pusher外批准、其余3规则PASS/reviews=[]，批准NOT_MET不追认。CI39279114820已独立解析Linux641/642唯一平台skip、Windows642/642，每端新13/178及6/18/4/4静态89/89；旧queued/UNKNOWN与9项时序冲突原值保留。actual4d10新验UTC16:39:19.139–16:50:02.166Z已PASS：13/178全exit0、6Diagram18LEK4生成4静态各89/89、15精确根不存在且hostHEAD/worktree清单复原，不借CI/旧tag计数。之后UTC16:52:31.265Z DryRun→16:52:32.762Z Apply预升未发布8.3.3，7252文件map证零写/仅VERSION+README badge，插件/运行/guide未变、无新发行。预升PR尚未创建，本地642/642及独立8.3.3新安装已通过；受保护develop4d10当前head真实非作者/lastpush批准、Structure+A6、线程/latestbase和实际合入待证，Agent不bypass。见[账本当前节](runbook/[RUNBOOK]_Marketplace_8_3_2_Release_Readiness.md#current-sync-merge-and-marketplace-prebump)与[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#current-sync-merge-and-marketplace-prebump)，Owner接受/延期/NOT_MEASURED独立。

下段为PR280合入前的记录main与同步准备快照，其中sync PREPARING/尚无编号保持当时语义；当前同步已由4d10交付，后续状态以上段为准。

[记录PR279](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/279)已于2026-10-19T15:17:09Z合入main e3dc40f7/tree ae121f6b，同已测315b5942及merge-ref687b70ab，完整继承develop65d；公开v8.3.2 tag/Release仍为f906b100，不因记录main变化产生新发行。PR279双系统CI39272665913为Linux641PASS/平台专用skip1、Windows642PASS/零skip，各13安装/178命令及实际6Diagram+18LEK/4生成+4静态89/89，4browser case未skip；16清理名TAP不替代逐根absence，push39272636618只列success。实际suite4602541728为Owner bypass，pull_request FAIL缺latest-pusher外批准、其余4规则PASS/reviews=[]，批准NOT_MET不追认。独立actualmain e3dc新验15:18:57.732–15:29:31.902Z已PASS：13场景/178命令全exit0、6Diagram18LEK Python、4site生成4静态各89/89，site20/guide4资源一致，15精确自有根absence且完整worktree清单及hostHEAD复原，不借CI/tag计数；codex/sync-main-8-3-2继承完整e3dc向受保护develop65d准备正常PR，尚无编号，真实当前head非作者/lastpush批准、Validate Structure+A6、线程及latestbase保持，Agent不bypass。仅actualsync交付并新复验后才8.3.3 DryRun/Apply，插件不变、无新发行；见[账本当前节](runbook/[RUNBOOK]_Marketplace_8_3_2_Release_Readiness.md#current-record-merge-and-synchronization)及[#274唯一REPORT](../plans/274-html-learning-artifact/[REPORT]_HTML_Learning_Artifact.md#current-record-merge-and-synchronization)。Owner接受/延期/NOT_MEASURED独立。

以下为绑定f906的实际公开与真实tag复验记录；公开时main/tag同SHA不表示后继记录main e3dc也属于该tag。

Marketplace v8.3.2已由[PR278](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/278)于2026-10-19T14:28:06Z合入main f906b100，并于14:30:16Z正式公开，main/tag/Release target同SHA；tree6e4bc9cc同发布head f68c22b及已测merge-ref。HTML0.1.37新增site，五包八公开/五显式/三自然，其他插件与累计文档/INTENT/路径治理范围保持；PR278最终双系统CI终态成功，Linux641PASS/1专用skip、Windows642PASS，真实安装/Python与原跨平台字节QA首FAIL按其身份保留。Release run39269211915成功，draft=false/prerelease=false/assets=[]/immutable=false，仓库immutable配置UNKNOWN。独立新验14:31:11.601–14:41:25.926Z已PASS：13/13场景、178命令全exit0、6Diagram+18LEK Python、4site生成/4静态各89/89，公开8/仓库20/显式5/自然3、site20/guide4资源摘要一致；15精确自有根均不存在、canonical无注册残留，本轮不借actual65d或CI计数。main suite4601606831实际Owner bypass、pull_request fail（缺最新推送者外批准）/required checks pass、reviews=[]，批准NOT_MET不追认，#275原缺口同保。完整发布回执及记录→actualmain同步→仅市场8.3.3预升顺序见[8.3.2账本Actual publication](runbook/[RUNBOOK]_Marketplace_8_3_2_Release_Readiness.md#actual-publication-and-current-continuation)；沿用[#274唯一PLAN/REPORT](../plans/274-html-learning-artifact/INDEX.md)，原FAIL/延期、Owner体检/最终接受与NOT_MEASURED分记，后续门禁不bypass。

2026-10-16 #253 已将 Marketplace v8.3.1 公开，main/tag/Release 同为 4e4d4172，五包版本与 8.3.0 相同。新发布后真实 tag 的十三安装、6Diagram+18LEK、15cleanup及独立原件复核通过；实际main规则suite4563052548为Owner bypass、reviews=[]，批准缺项保留NOT_MET，245例外不外推。见[8.3.1发布账本](runbook/[RUNBOOK]_Marketplace_8_3_1_Release_Readiness.md)与[发布后回执](runbook/evidence/marketplace-8-3-1-postrelease.json)。

下段保留2026-10-16准备快照；#255同步与#256预升后来已实际合入，当前8.3.2状态以上述新账本为准。

记录 PR #254 已于 2026-10-16 实际合入 main7615ca58，与已测6a4同树；新十三安装、6Diagram+18LEK、130成功phases/15cleanup、52源哈希和实际19→19登记核验通过。该次suite4563644321为Owner bypass、reviews=[]，批准仍NOT_MET。当前正常同步PR包含完整main761 ancestry，目标develop6df，市场/安装ref仍8.3.1、插件不变；实际sync合入复验后再DryRun/Apply Marketplace8.3.2，仅VERSION/badge与必要根A6。新阶段均保持当前head真实批准/CI/线程；pre-bump未应用。下方保留8.3.0首次五包公开的历史基线。

2026-10-15 #241 已将完整五包七技能/四显式作为 Marketplace v8.3.0 公开，main/tag/Release 同为 ae2754dbae2a9acaedf6965ecc4a7b3df7dadd64。Diagram 0.3.1 / Learning Evidence 0.1.0 / Explain 0.1.1 / Communication 0.1.0 / HTML 0.1.36；原四包 #237 关闭未合并。发布后十三组合 canonical 安装及 6+6 缓存 Python 通过，身份、原始回执和后续维护见[8.3.0 发行账本](runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)。自动删分支已关闭、develop原head32e32c5已恢复且规则审计PASS；常规同步/预升仍须受保护PR。R05仅沿用未变资源的有限覆盖；HTML #239 FAIL、完整客户端未覆盖、历史规则审计 bypass、空 reviews 和效果未测均保留，不关闭 #215/#239。

## 历史阶段导航

以下按原阶段保留范围与结果；当时的“当前”“另发”和未完成门槛不覆盖上面的新决定。

[Marketplace v8.1.1](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.1.1) 已通过 #205 合入 main 并自动发布，注册 diagram-kit 0.3.1 / arch-diagram、understanding-kit 0.1.2 / pop-quiz 与 explain-kit 0.1.1 / glossary、concept。实际发布 SHA 的四种 canonical 安装、图标比较及 Python 校验通过；Owner 截图、完整客户端缺项和未提供的 GitHub 独立批准分别保留。#206 回同步发布 main，#207/#208 随后完成 ancestry 同步与当时的 8.1.2 pre-bump；该阶段保持旧插件版本。以下 PR4 候选范围独立说明。

#203/#204 接入 A 仓库主标、D 插件图标及 20 号开发技能，随 v8.1.1 分发；实现阶段的验收、未完成项和历史证据见 [品牌验收](runbook/[RUNBOOK]_Brand_Identity_Acceptance.md)。历史 v8.1.0 包含三个插件，v8.0.0 仅包含 Diagram Kit。

8.1.1 的实际 tag、Release、正文身份、发布后安装及保留缺项见 [发布记录](runbook/[RUNBOOK]_Marketplace_8_1_1_Release_Readiness.md)。

HTML Guide Kit 正按 [Epic #217](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/217) 分阶段实施：PR1 #221 已合入并复验；PR2 #226 已将完整 0.1.0 插件、已选 A 图标与严格合同原子合入 develop，当时开发集合为四插件五技能。实际 merge d106e76 与已测 head tree 相同，GitHub 独立批准缺项如实保留；PR3 从该 merge 派生，扩展行为与原生客户端验收逐项记录，不据 CLI 结果关闭 Epic。阶段门槛见 [ADR](adr/[ADR]_HTML_Guide_Kit_Addition.md)，判准见 [SPEC](spec/[SPEC]_HTML_Guide_Kit_Acceptance.md)，实际结果及未覆盖项见 [RUNBOOK](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。现实场景理解效果另测，本次仍保留工程行为与双客户端交互验收。

PR3 的真实受众扩展发现 0.1.0 操作反馈前置状态冲突，保存 FAIL 后准备 0.1.1 修正候选。运行改变须重新安装并复验受影响扩展及全部六组；旧运行证据只保留其原版本身份，不外推新候选通过。

新 0.1.1 复验发现组合条件中明确不满足被未知覆盖及分支重叠，保存独立 B4.2 FAIL；0.1.2 修正候选重新核对组合判定和局部范围，安装/行为/原生客户端/最终 merge 按各自实际证据记录。

0.1.2 canonical 59c7aea 的七种严格安装、四次缓存 Python 通过，279 测试零 skip 与当前 CI 通过；新模型行为仍逐项核验。788 文件的 0.1.0/0.1.1 历史原始证据已 lossless 封存并独立复原校验，旧失败不追认通过，具体身份及覆盖见 RUNBOOK §14。

0.1.2 B4.2 真实修复通过，但 B4.1 将已禁止的直接操作与未知后续路径混合，E13 两变体亦发现表格排他量词/术语类型改写，分别独立 FAIL。当期 0.1.3 修正上述通用方法，未宣称新候选行为通过；暂停造成的一轮操作中断单独保留，见 RUNBOOK §15。

已停止的 0.1.2 证据 506 文件 lossless 封存、Node/.NET 逐字节复原通过，28 UUID / 61 输入的失败与中断均保留。0.1.3 canonical ffaa68f 的七种严格安装、四次实际缓存 Python 通过；新模型矩阵仍独立评审，窄目标未覆盖与选择出处缺陷另补证，不追认原调用 PASS。实际身份和缺项见 RUNBOOK §16。

0.1.3 E13 又发现重复操作的已知字段结果被整体判未知，独立 FAIL。当期 0.1.4 按本次状态重匹配源条件、分开字段结果与额外提示；选择器误取嵌套题号的旧控制缺口另列 INVALID_RUN，后续仅人工真实目标摘录。新版本须新安装、受影响及全部六组复验，历史实际结果继续保存，见 RUNBOOK §17。

旧 0.1.3 剩余 E19/38 独立评审为15 PASS / 4 FAIL；另有效维护者补证同类重复操作 FAIL。中间0.1.4七安装/四缓存Python通过，未启动模型。后续完整修正候选0.1.5一并限制拒绝/引用的代码回显并核对分支反馈覆盖，静态审查无阻断但行为未执行；实际身份和新复验范围见 RUNBOOK §18。

Epic #209 的 PR4/PR5历史候选曾为未发布8.2.0；当前公开v8.2.0包含Diagram0.3.1 / LearningEvidence0.1.0 / Explain0.1.1三插件五技能，Learning收尾当时develop为未发布8.2.1并保留HTML0.1.0四插件六技能；当前合成候选五包七技能/8.3.0/HTML0.1.13见下文。[迁移 ADR](adr/[ADR]_Learning_Evidence_Kit_Migration.md)、[记录/API 契约](spec/[SPEC]_Learning_Evidence_Record_And_API.md)、[指南](guide/[GUIDE]_Learning_Evidence_Kit.md)及[验收账本](runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)分别维护决定、数据、使用边界与实际证据；[8.2.0发行账本](runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)维护实际公开、收尾与入口资格。Owner接受核心独立验收后分段交付；所有启用提问入口严格待答，原生窗口不合格入口延期，文字重述不算窗口通过。Epic与Owner最终接受独立追踪，公开发布不证明现实学习效果。

Communication PR3当时开发候选增加Communication0.1.0并保留HTML0.1.0，五包七技能/20开发技能；当前HTML修正版本见下文。Learning8.2.0已于2026-10-13公开，main三包五技能；Communication PR4已准备未发布8.3.0，尚未公开。实际CLI、限定工具角色及代理亲自执行的同应用Codex/ChatGPT Work本机两个入口证据见[验收记录](runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)，身份、失败及未覆盖项分别保留，现实效果另测。Owner已确认Communication正式四包六技能，HTML另发；后续独立minor目标8.3.0，PR4重查实际版本和基线，Refs [Epic #222](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222)。

Learning #224的当前head批准及交付、#227/#228的交付与空reviews事实均见[验收账本](runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)，历史缺项不追认。

Marketplace v8.2.0已通过#232/main ebc4bdc3公开；#234同步和#235未发布8.2.1预升已依序实际合入，两次精确merge各八安装/实际Python通过。Learning公开三插件、上游develop四插件范围保持；原A6例外失败、正常摘要修复及空reviews见[收尾回执](runbook/evidence/learning-evidence-8-2-0-closeout.json)。#210–214关闭；#215/Epic保留原生延期、真实客户端/效果与Owner接受，继续OPEN。

Communication PR3已在8.2.1普通继承PR2 `c198f5c` / develop `98068a8`文档收尾；PR4继续普通合入PR3 `c6d40a8`并保留已准备8.3.0、五包七技能/四显式及正式四包六技能范围。运行与历史实证身份核对、最新同步见[验收账本](runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)和[8.3.0账本](runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)，Refs #222。

四阶段文档收尾实际head、生产零差异、限定65项检查及43原始日志/hash见[Closeout sync 01](runbook/evidence/communication-kit-2026-10-13-closeout-sync-01.json)，原字节与失败链保留，AI审查不替代GitHub批准。

继承空白失败、窄修复、四实际head完整PR范围复验及原字节manifest见[Inherited whitespace 01](runbook/evidence/communication-kit-2026-10-13-inherited-whitespace-01.json)。

PR1 #223实际合入bca、head同tree与限定M1 postmerge原始证据见[M1 postmerge 01](runbook/evidence/communication-kit-2026-10-13-pr1-merge-01.json)；空reviews不追认独立批准。

实际M1 merge后的普通下游继承与限定最终检查来源见[PR1 merge sync 01](runbook/evidence/communication-kit-2026-10-13-pr1-merge-sync-01.json)，独立批准/后续正式合并仍分别核对。

0.1.9评审与0.1.10准备时的快照：PR3 #231仍草稿；0.1.9源880fc8cc的八安装/四缓存Python及CI通过，新11UUID/22轮独立评审5PASS/4FAIL/2UNEXERCISED，原字节与局部PASS/未跑保留。0.1.10修正候选明确反馈组当前状态范围并保留来源已有字段线索；须新canonical安装和冻结行为矩阵，静态修正不等于新模型通过。开发市场保持上游未发布8.2.1、其他插件不变；已发布v8.2.0三插件不含HTML。原生入口/双客户端延期、现实效果另测、当前head非作者批准及实际merge复验仍单列，#220/Epic开放；见HTML RUNBOOK §25。

0.1.10评审与0.1.11准备时的快照：PR3候选为0.1.11。0.1.10源7c1f230b与纯文档同步6a919166各八安装/四缓存Python通过；12UUID/23实际COMPLETE独立结果6PASS/3FAIL/3UNEXERCISED，374原字节文件封存并独立复原。局部动态guard通过不抵消概览条件遗漏和混合UI重置来源归因FAIL；B6.1原PASS与同attempt补充FAIL都保留。新候选对每处操作结论保留完整条件，源重置字段与新增界面清理逐项分开归因；须新安装与冻结行为复验，不以静态修正追认模型通过。marketplace8.2.1及其他插件不变，双客户端/原生窗口延期、现实效果另测、GitHub当前head批准和实际merge仍待各自证据，#220/Epic开放；见HTML RUNBOOK §27。

HTML当前PR3修正候选为0.1.22。源12固定5bce8341八安装/四缓存Python/CI通过，15fresh UUID/31COMPLETE独立9PASS/4FAIL/2UNEXERCISED；456文件原字节封存与Node/.NET复原通过。局部PASS不抵消完整源恢复遗漏、排他关系遗漏恢复例外及重试当前态缺口。新方法逐项保留源动作/对象/字段，先定每轮尝试生命周期，再写反馈。已普通同步c1fa458上游Communication运行与未发布8.3.0，开发五包七技能/四显式/三自然/20repo-only，其他批准版本保持；HTML仍另行发行。源13的09c173a9及纯归档同步0fe3fbd各十三精确安装/六缓存Python通过；12UUID/24COMPLETE独立6PASS/4FAIL/2UNEXERCISED，概览/核对清单当前态遗漏、UI源归因与未经证实的读取原因仍FAIL。源0fe实际CI全SUCCESS不替代语义。源14准确24ae678十三安装/六缓存Python及CI全通过；10UUID/21COMPLETE独立6PASS/3FAIL/1UNEXERCISED，未证读取原因与未述字段补不变仍FAIL，完整原字节封存。源15准确2bc十三严格安装/六缓存Python与CI通过，9UUID/16输入含1捕获无效，独立5PASS/3FAIL/1INVALID_RUN；只读模式误当拒因和参考实际缺行FAIL，原字节封存。源16准确b4fb十三安装/六缓存Python及CI通过，10UUID/19COMPLETE独立4PASS/4FAIL/2UNEXERCISED；generic拒读原因推断、源/UI错归和作者项缺必要当前态/范围的FAIL保留，完整原字节封存。源17准确5bf十三安装/六实际缓存Python通过；8UUID/16COMPLETE独立6PASS/1FAIL/1UNEXERCISED，主要等待/完整源规则及范围拒绝等新PASS保留，新增教学触发混归Source恢复FAIL。源18准确0a6十三安装/六缓存Python及9项CI通过，10UUID/21COMPLETE独立6PASS/3FAIL/1UNEXERCISED，三处guide局部来源/已知判断混淆FAIL与主要合同及其他局部正确分别保留。源19准确2fb十三安装/六缓存Python及九项CI通过，核心14UUID30COMPLETE独立全PASS；扩展11UUID21COMPLETE独立6PASS/3FAIL/2UNEXERCISED，已知领取禁用误列未知两处、600中文字上限超18字一处均保留。新20四既有段先展开覆盖再分维度，明确上限按全稿和用户单位预算/核对；准确7e3十三安装/六缓存Python通过，原13UUID26输入独立10PASS/1UNEXERCISED/2INVALID保留，另新身份技术补测确定一处许可反馈漏必要当前态FAIL，正常边界停止并保留A自动发轮的marker race；新补测7UUID13COMPLETE独立5PASS/1FAIL/1UNEXERCISED；21三段草稿经双独立静态核对后接入，许可反馈保所有前提、实际scope非拟写要求，须新缓存冻结复验；准确2c因归档MD命名被前置结构检查阻断，十二别名改为snapshot.txt保原字节，旧失败不追认。原生接口现已实际可用，客户端26.1007.9446.0安装cache与十包文件exact；Work三轮有限路径独立P，Codex另三轮有限路径独立P，普通Chat入口不可用保留，空返回/自动超时/关闭仍未测。合同和冻结判准保持；21仅改本插件三段，其他插件资源保持；Windows归档长路径的七单元失败、窄修正和本地七项复验原样保留，最终CI另核验，不继承旧PASS。原生/双客户端延期、现实效果另测、当前head非作者批准与actualmerge仍分别待证，#220/Epic开放；见HTML RUNBOOK §30–41。

## 入口

- [Communication Marketplace 8.3.0 发布准备](runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)：已授权四包六技能，版本准备与实际合并/发布/安装复查分开记录。

Communication PR4同步验收证据和实际发布基线，见[验收记录§6](runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)。Learning8.2已published，正式Communication范围为四包六技能、HTML另发；当前head独立批准和阶段实际合入仍未满足。

Owner Q3已确认Communication正式发行仅为Learning已公开三包加Communication（四包六技能），HTML保留develop另发；开发集成五包七技能，两个集合各自精确验证。

- [Communication Kit 新增决定](adr/[ADR]_Communication_Kit_Addition.md)
- [Communicate 行为契约](spec/[SPEC]_Communication_Communicate.md)
- [Communication Kit 使用指南](guide/[GUIDE]_Communication_Communicate.md)
- [Communication 基础验收与发布检查](runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)

- [项目说明](../README.md)
- [贡献流程](../CONTRIBUTING.md)
- [项目指令](../AGENTS.md)
- [术语](../GLOSSARY.md)
- [历史发布日志](../CHANGELOG.md)
- [迁移与退役 ADR](adr/[ADR]_ChatGPT_Codex_Portable_Migration_And_LearnKit_Retirement.md)
- [Understanding Kit 新增决定](adr/[ADR]_Understanding_Kit_Addition.md)
- [Learning Evidence Kit 迁移决定](adr/[ADR]_Learning_Evidence_Kit_Migration.md)

- [Explain Kit 新增决策](adr/[ADR]_Explain_Kit_Addition.md)
- [Explain Kit 实际验收](runbook/[RUNBOOK]_Explain_Kit_Acceptance.md)
- [HTML Guide Kit 新增决定](adr/[ADR]_HTML_Guide_Kit_Addition.md)
- [HTML Guide Kit 验收判准](spec/[SPEC]_HTML_Guide_Kit_Acceptance.md)
- [HTML Guide Kit 阶段验收](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)
- [HTML Guide Kit 使用指南](guide/[GUIDE]_HTML_Guide_Kit.md)

- [Communication 未发布候选包](../plugins/communication-kit/README.md)
- [Communicate 显式公开技能](../plugins/communication-kit/skills/communicate/SKILL.md)
- [Communication 精选冻结来源](../plugins/communication-kit/skills/communicate/references/source-provenance.md)

- [品牌统一决定](adr/[ADR]_Brand_Identity_And_Icon_Workflow.md)
- [品牌和图标验收](runbook/[RUNBOOK]_Brand_Identity_Acceptance.md)

## 当前规范和指南

- [品牌规范](rule/[STANDARD]_Brand_Identity.md)

- [[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)
- [[STANDARD]_Commit_Message_Convention.md](rule/[STANDARD]_Commit_Message_Convention.md)
- [[STANDARD]_Documentation_Framework.md](rule/[STANDARD]_Documentation_Framework.md)
- [[STANDARD]_GitHub_Markdown.md](rule/[STANDARD]_GitHub_Markdown.md)
- [[GUIDE]_ChatGPT_Codex_Upgrade.md](guide/[GUIDE]_ChatGPT_Codex_Upgrade.md)
- [[GUIDE]_Marketplace_Agent_Execution_Checklist.md](guide/[GUIDE]_Marketplace_Agent_Execution_Checklist.md)
- [[GUIDE]_Marketplace_Project_Overview.md](guide/[GUIDE]_Marketplace_Project_Overview.md)
- [[GUIDE]_Plugin_Development_Testing_Workflow.md](guide/[GUIDE]_Plugin_Development_Testing_Workflow.md)
- [[GUIDE]_Version_Management.md](guide/[GUIDE]_Version_Management.md)
- [[GUIDE]_Learning_Evidence_Kit.md](guide/[GUIDE]_Learning_Evidence_Kit.md)
- [[SPEC]_Marketplace_Json_Schema.md](spec/[SPEC]_Marketplace_Json_Schema.md)
- [[SPEC]_Plugin_Json_Schema.md](spec/[SPEC]_Plugin_Json_Schema.md)
- [[SPEC]_Learning_Evidence_Record_And_API.md](spec/[SPEC]_Learning_Evidence_Record_And_API.md)
- [[RUNBOOK]_Doc_Archive_Procedure.md](runbook/[RUNBOOK]_Doc_Archive_Procedure.md)
- [[RUNBOOK]_Release_Operations.md](runbook/[RUNBOOK]_Release_Operations.md)

- [Communicate 行为契约](spec/[SPEC]_Communication_Communicate.md)
- [Communication Kit 使用指南](guide/[GUIDE]_Communication_Communicate.md)
- [Communication 基础验收与发布检查](runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)

- [迁移实际验收记录](runbook/[RUNBOOK]_ChatGPT_Codex_Migration_Acceptance.md)
- [发布准备、实际发布与后续记录](runbook/[RUNBOOK]_Portable_Migration_Release_Readiness.md)
- [Marketplace 8.1.0 发布事实、复查与未完成验收](runbook/[RUNBOOK]_Marketplace_8_1_0_Release_Readiness.md)
- [Understanding Kit 合并后安装、行为及客户端验收](runbook/[RUNBOOK]_Understanding_Kit_Acceptance.md)
- [Learning Evidence Kit 分段验收、发行与 Epic 追踪](runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)
- [Marketplace 8.2.0 候选、入口限制与发布门槛](runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)

## 决策与故障历史

以下旧 ADR 保留原有决策正文；涉及 Claude、learn-kit 或 NotebookLM 的方案由 portable 迁移 ADR 替代。Understanding 新增 ADR 是历史局部扩展决定，当前 Learning Evidence 迁移替代其包身份、持久化及入口边界；历史正文和结论保持，运行/验收以新契约及实际账本为准。

- [[ADR]_ChatGPT_Codex_Portable_Migration_And_LearnKit_Retirement.md](adr/[ADR]_ChatGPT_Codex_Portable_Migration_And_LearnKit_Retirement.md)
- [[ADR]_Understanding_Kit_Addition.md](adr/[ADR]_Understanding_Kit_Addition.md)
- [[ADR]_Codex_Dual_Native_Plugin_Support.md](adr/[ADR]_Codex_Dual_Native_Plugin_Support.md)
- [[ADR]_Develop_PreBump_Adoption.md](adr/[ADR]_Develop_PreBump_Adoption.md)
- [[ADR]_Diagram_Kit_Addition.md](adr/[ADR]_Diagram_Kit_Addition.md)
- [[ADR]_Documentation_Framework_Exemption_Reversal.md](adr/[ADR]_Documentation_Framework_Exemption_Reversal.md)
- [[ADR]_LearnKit_Consolidation_To_Single_Skill.md](adr/[ADR]_LearnKit_Consolidation_To_Single_Skill.md)
- [[ADR]_LearnKit_Explanation_Skills_Addition.md](adr/[ADR]_LearnKit_Explanation_Skills_Addition.md)
- [[ADR]_LearnKit_Init_Skill_Rename.md](adr/[ADR]_LearnKit_Init_Skill_Rename.md)
- [[ADR]_LearnKit_ThreeViews_HITL_Expansion.md](adr/[ADR]_LearnKit_ThreeViews_HITL_Expansion.md)
- [[ADR]_NotebookLM_Kit_Retirement.md](adr/[ADR]_NotebookLM_Kit_Retirement.md)
- [[ADR]_Root_Level_Named_Files_Codification.md](adr/[ADR]_Root_Level_Named_Files_Codification.md)
- [[POSTMORTEM]_2026-05-18_Bulk_Cleanup_Trap_Analysis.md](postmortem/[POSTMORTEM]_2026-05-18_Bulk_Cleanup_Trap_Analysis.md)

## 归档

历史正文、版本及来源保留在平面归档目录。账本记录来源提交和 Git blob 的 SHA-256；链接按归档位置修复，已删除运行文件指向固定提交。

- [来源账本](archive/history-sources.json)
- [Understanding Pop Quiz 历史 SPEC v1.0](archive/[DEPRECATED]_[SPEC]_Understanding_Pop_Quiz_v1.0.md)
- [Understanding Pop Quiz 历史 GUIDE v1.3](archive/[DEPRECATED]_[GUIDE]_Understanding_Pop_Quiz_v1.3.md)
- [[DEPRECATED]_GLOSSARY_Pre_Portable_v7.0.2.md](archive/[DEPRECATED]_GLOSSARY_Pre_Portable_v7.0.2.md)
- [[DEPRECATED]_INDEX_Pre_Portable_v7.0.0.md](archive/[DEPRECATED]_INDEX_Pre_Portable_v7.0.0.md)
- [[DEPRECATED]_LearnKit_CHANGELOG_v4.0.1.md](archive/[DEPRECATED]_LearnKit_CHANGELOG_v4.0.1.md)
- [[DEPRECATED]_LearnKit_CLAUDE_v4.0.1.md](archive/[DEPRECATED]_LearnKit_CLAUDE_v4.0.1.md)
- [[DEPRECATED]_LearnKit_INDEX_v1.3.md](archive/[DEPRECATED]_LearnKit_INDEX_v1.3.md)
- [[DEPRECATED]_LearnKit_README_v4.0.1.md](archive/[DEPRECATED]_LearnKit_README_v4.0.1.md)
- [[DEPRECATED]_LearnKit_[ADR]_LearnKit_Discovery_Skills_v1.0.md](archive/[DEPRECATED]_LearnKit_[ADR]_LearnKit_Discovery_Skills_v1.0.md)
- [[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Design_v1.1.md](archive/[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Design_v1.1.md)
- [[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Discovery_Recipes_v1.0.md](archive/[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Discovery_Recipes_v1.0.md)
- [[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Pedagogy_v1.0.md](archive/[DEPRECATED]_LearnKit_[GUIDE]_LearnKit_Pedagogy_v1.0.md)
- [[DEPRECATED]_README_Pre_Portable_v7.0.2.md](archive/[DEPRECATED]_README_Pre_Portable_v7.0.2.md)
- [[DEPRECATED]_[ADR]_Documentation_Framework_Exemption_Review_v1.0.md](archive/[DEPRECATED]_[ADR]_Documentation_Framework_Exemption_Review_v1.0.md)
- [[DEPRECATED]_[GUIDE]_Contributing_v1.1.md](archive/[DEPRECATED]_[GUIDE]_Contributing_v1.1.md)
- [[DEPRECATED]_[GUIDE]_Marketplace_Agent_Execution_Checklist_v1.3.md](archive/[DEPRECATED]_[GUIDE]_Marketplace_Agent_Execution_Checklist_v1.3.md)
- [[DEPRECATED]_[GUIDE]_Marketplace_Project_Overview_v1.0.md](archive/[DEPRECATED]_[GUIDE]_Marketplace_Project_Overview_v1.0.md)
- [[DEPRECATED]_[GUIDE]_Migration_From_v3_to_v4_v6.0.md](archive/[DEPRECATED]_[GUIDE]_Migration_From_v3_to_v4_v6.0.md)
- [[DEPRECATED]_[GUIDE]_Plugin_Development_Testing_Workflow_v1.1.md](archive/[DEPRECATED]_[GUIDE]_Plugin_Development_Testing_Workflow_v1.1.md)
- [[DEPRECATED]_[GUIDE]_Version_Management_v1.1.md](archive/[DEPRECATED]_[GUIDE]_Version_Management_v1.1.md)
- [[DEPRECATED]_[RUNBOOK]_Codex_Dual_Native_Manual_Acceptance_v1.1.md](archive/[DEPRECATED]_[RUNBOOK]_Codex_Dual_Native_Manual_Acceptance_v1.1.md)
- [[DEPRECATED]_[RUNBOOK]_NotebookLM_Smoke_Acceptance_v1.1.md](archive/[DEPRECATED]_[RUNBOOK]_NotebookLM_Smoke_Acceptance_v1.1.md)
- [[DEPRECATED]_[RUNBOOK]_Release_Operations_v1.5.md](archive/[DEPRECATED]_[RUNBOOK]_Release_Operations_v1.5.md)
- [[DEPRECATED]_[SPEC]_Marketplace_Json_Schema_v1.1.md](archive/[DEPRECATED]_[SPEC]_Marketplace_Json_Schema_v1.1.md)
- [[DEPRECATED]_[SPEC]_Plugin_Json_Schema_v1.1.md](archive/[DEPRECATED]_[SPEC]_Plugin_Json_Schema_v1.1.md)
- [[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v1.5.md](archive/[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v1.5.md)
- [[DEPRECATED]_[STANDARD]_Documentation_Framework_v1.9.md](archive/[DEPRECATED]_[STANDARD]_Documentation_Framework_v1.9.md)

## 模板

- [TEMPLATE_ADR.md](_templates/TEMPLATE_ADR.md)
- [TEMPLATE_GUIDE.md](_templates/TEMPLATE_GUIDE.md)
- [TEMPLATE_POSTMORTEM.md](_templates/TEMPLATE_POSTMORTEM.md)
- [TEMPLATE_RUNBOOK.md](_templates/TEMPLATE_RUNBOOK.md)
- [TEMPLATE_SPEC.md](_templates/TEMPLATE_SPEC.md)
- [TEMPLATE_STANDARD.md](_templates/TEMPLATE_STANDARD.md)

- [[DEPRECATED]_[RUNBOOK]_Doc_Archive_Procedure_v1.1.md](archive/[DEPRECATED]_[RUNBOOK]_Doc_Archive_Procedure_v1.1.md)

- [[DEPRECATED]_[STANDARD]_GitHub_Markdown_v1.0.md](archive/[DEPRECATED]_[STANDARD]_GitHub_Markdown_v1.0.md)

0.1.5 基线 CLI 原生入口截断，部分会话补读全文才取得完整技能；未补读的拒绝样本为 UNKNOWN/INVALID_RUN。当前0.1.6精简入口并增加保守字节预算，详细方法仍用两份参考；新安装与完整原生加载/行为须实际复验，不能继承旧 PASS。事实与分段缺项见 RUNBOOK §19。

Communication前置阶段较早同步快照（当前develop已含#235/#236/#223）：Communication 前置阶段已普通同步 #234 的实际 develop 2c0a831：运行仍四开发包六技能，正式 main/v8.2.0为ebc4bdc3三包五技能，HTML留develop。未合入8.2.1预升不带入，未注册Communication、未实际bump，Refs #222。

HTML候选已普通同步#223实际develop bca7b5c，保留Communication契约、计划及原始证据；前置阶段未新增运行包。HTML隔离仓库fixture同步复制上游plan，严格校验未放宽，运行资源与dbd57d8逐字节不变；新合成候选仍须精确安装及冻结行为复验，见HTML RUNBOOK §29。

| Version | Date | Summary |
|---|---|---|
| v2.23 | 2026-10-13 | 加入Communication8.3.0版本准备入口与Learning迁移原始工程证据，保留实际未解除门禁 |
| v2.22 | 2026-10-13 | 普通同步#234发布后基线及真实学习Release记录，保持Communication五包候选与四包正式范围 |
| v2.19 | 2026-10-13 | 同步 Learning 原子替代与 Communication 完整集成，按当前集合验收，发行范围另核对 |

HTML第二准确候选627e8e6安装前因根说明Windows换行超预算失败；仅摘要收敛，原失败保留，运行仍0.1.21，须新canonical验收。源20有限原生记录已按公开范围封存，不能代表21或普通Chat通过。

HTML源21准确1799的13安装/6Python/9CI通过；14UUID30C原独立13P1F，关系图漏当前态F保留。22三段通用修正接入，须新安装/模型/客户端，不继承旧P；原生工具在再次授权后仍返回停止状态。见HTML RUNBOOK §42。

HTML22准确aac6fc9十三安装/六缓存Python通过，新核心fresh会话已启动但尚未独立结论；21原13P1F/三十C及零扩展574文件十一包实际封存/两独立复原通过，原失败不追认。见HTML RUNBOOK §42。

HTML 0.1.22实际10新会话/20COMPLETE已停止，来源限制误归及局部恢复关系遗漏两项FAIL；主要选择/边界局部P与未执行/待审分开。准确aac6十三安装/六Python通过，c3a2d06运行闭包71资源不变；当前客户端停止、034原件封包准备及最终门禁待证，见[HTML RUNBOOK §43](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML #231实际merge71e2与head同树，十三安装/六缓存Python复验通过；034原395文件完整复原，旧FAIL和reviews空保留。ComputerUse已恢复，22项目外Codex会话正在连续验证，完整客户端未通过；后续补丁另测，见[HTML RUNBOOK §44](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML合并版0.1.22两个原生入口各三轮限定P，完整私有SDK/他会话排除，原两F/待审不变；0.1.23两参考通用修正已双静态审接入，新缓存/模型/客户端NOT_RUN，见[RUNBOOK§45](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML后续草稿#238准确b46069e3/0.1.23通过十三严格安装及六缓存Python，冻结14新会话/30输入核心已调度；23客户端尚未运行、旧22两FAIL保留，见[RUNBOOK§46](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML23核心新FAIL已普通停止：恢复终值排他及操作许可/取得结果混淆，主要确认P不抵消，24草稿准备中；源23客户端未调用，PR238 Draft保持，见[RUNBOOK§46](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML0.1.24两参考三span通用修正经双独立静态审接入，区分许可/结果、恢复动作/同终值与局部完整表示；原23十二UUID/24C两失败保持，新准确安装/模型/客户端NOT_RUN，见[RUNBOOK§47](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML23补充复审另件更正有效7P/3F/2U/2未跑，原8P/2F快照和PASS报告保留，12UUID/24C无新调用，见[停止证据](runbook/evidence/html-guide-kit/pr3-post-merge/source023-stopped/index.json)。

HTML0.1.25重排入口和两参考为有序证据/确认/源规则/逐例反馈反查；保留24真实7P1F1U5N与完整源23封存，不追认新安装/模型/客户端，见[RUNBOOK§48](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。
HTML25准确ba74安装十三/六PythonP，六UUID十五C因源缺口误判停止；原hold与另件F、合法比较P和未覆盖分列。26外部准备，见[RUNBOOK§50](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML26两既有span按具体对象/态/单操作/结果维度逐规则匹配，再仅保实际缺失维度未知；双静态审接入，新准确安装/模型/客户端待跑，见[RUNBOOK§51](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML26准确工程/十三安装六缓存Python及七CI通过，真实9UUID17C独立5P2F2U5N停止；[§52](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)及[原判据](runbook/evidence/html-guide-kit/pr3-post-merge/source026-stopped/index.json)保留所有失败/未测。源25完整038及26canonical安装证据已经收口，新27仅外部准备，旧客户端PASS不继承。

HTML27三既有span先逐项区分source/新增教学结果再编句和引用，额外路径缺口不替代已知直接操作判断；双静态审已接入，准确工程/安装/新会话/双端待跑，见[§53](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML27准确00d59提交：修正后的完整346测试、十三canonical安装/六缓存Python、严格结构/版本及独立静态控制审通过；[§53实际补件](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)保存初始345P1F和修正后原日志。新核心已fresh启动，模型/双端结论待实际独评；源26完整039已lossless收口，纯证据版本仍0.1.27。

HTML27真实核心9UUID18C为5P3F1U5N停止，原源码输出与独立原判据见[§54](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)和[停止账本](runbook/evidence/html-guide-kit/pr3-post-merge/source027-stopped/index.json)。28仅通用资源精简与受支持显式推理配置准备，原defaultlow/失败不改、尚无high实际调用；完整040另准备，版本仍0.1.27。


HTML28候选已从27单独推进0.1.28、精确接入三冻结资源；原27停止/完整040保持。工程检查正在执行，十三canonical/六缓存Python、新显式high模型与本版双端尚未运行；defaultlow/旧失败不改，结果见[§55](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML28准确83b3/treeb5be：346完整测试、65文档/A6、严格结构/技能/CLI及十三安装六缓存Python通过，见[§55](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。原失败与准确工程日志逐byte保留；新high核心获授权，实际模型/本版双端结论待独评，不继承旧PASS。

HTML28真实high核心5UUID10COMPLETE为2PASS/1FAIL/2UNEXERCISED/9NOT_RUN，20输入未发，0post、A与C各一在途跨marker。失败是generic拒绝被称沙箱原因，旧P不追认；[§56](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)及[停止原判](runbook/evidence/html-guide-kit/pr3-post-merge/source028-stopped/index.json)保存actual SDK/独评。29仅两span外部窄稿，尚未应用或新调用。


HTML29从28停止批次单独推进0.1.29，精确接入entry/framework两处拒因纪律修正，交互参考保持；28五UUID十次COMPLETE为2P1F2U9N与完整041封存不变。新工程检查正在执行，准确canonical安装、fresh显式high模型与本版双端尚未运行；defaultlow及旧失败不改，见[§57](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。

HTML29准确d25dc63f：修封存名后346测试/65文档/strict validate/十三安装六真实缓存PythonP，初336P10F保留；新模型与双端另证，见[§57](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。

HTML29真实停止8UUID14C：5P1F2U6N，16输入未发，0post/0cross；30只外部修正准备。见[§58](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML30从29停止源单独推进0.1.30，精确接入entry/framework两span，先核实际范围与全部前提、保宽许可覆盖的当前操作及明确结果；交互参考保持。29的8UUID14C为5P1F2U6N/16未发及完整042原封存不追认；本版工程检查正在执行，新canonical安装、fresh模型和双端待证，见[§59](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。

HTML30准确696da5df：346测试/65文档/严格校验/十三安装六缓存Python通过；fresh核心与双端分别验收，见[§59补证](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。

HTML30实际停止13UUID27C：whole9P4F1N，B5反馈primaryU、3输入未发、0post/2自然cross；Work两实际轮P/完整双端未齐，见[§60](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML31从已停止30源单独准备：entry/FW三span区分源规则/源初值与本例实际给定值，仅继承真实共享题设，候选问题预设也核源；交互参考保持。30原13UUID27C整体9P4F1N、未发3输入和限定Work两轮不追认；新工程/canonical安装、模型及双端均待证，见[§61](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。

HTML31准确e2c4463f工程346/65/严格校验/CLI0.147及十三canonical安装六缓存Python通过；原错误保，行为和新双端另证，见[§61补证](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。

HTML31真实核心8UUID14C：whole5P1F2U6N，16未发/0post/1自然cross；B3.1主判P但未知分支撤已决定结论而wholeF，双端/扩展N，见[§62](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML32仅entry/FW三span按完整条件判准逐结论核实际且/或依赖，保决定性已知、只限依赖未知，交互参考保持。源31/e2c工程346/十三安装六Python通过，8UUID14C整体5P1F2U6N及16未发/0post/1自然cross原保；不移用旧双端证据，新工程/canonical安装/模型/双端NOT_RUN，见[§63](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML32/081f715准确工程346/65/quick/strict/CLI0.147及十三安装六缓存Python通过；原辅助失败保留，模型/双端尚待实证，见[§64](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML32/081f715原真实核心12UUID26C整体11P1F2N，4未发/0post/1自然cross；恢复字段未替源清操作wholeF原保，双端/扩展N。33仅外部通用窄稿，见[§65](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML33仅entry/FW三span先保完整源单元的并列动作/对象/非字段效果再字段终值，并核完整基准及本处保义复用；ID保持。源32/081f715工程346/十三安装六PythonP，12UUID26C整体11P1F2N、4未发/0post/1自然cross原保，恢复动作遗漏wholeF不追认；新工程/canonical安装/模型/双端NOT_RUN，见[§66](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML33/b66cafb5工程346/65/quick/strict/actualCLI0.147与十三准确安装六缓存Python通过；新行为/双端未完成，旧失败原保，见[§67](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML33/b66实际核心6UUID10C整体3P2F1U8N、20未发/0post1cross，原生安装/详情有限证据与0modelinput及owned恢复分记；046实际封包/双原字节复原通过，34仅外部双静态草稿未接入，见[§68](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML34仅entry/FW三span先交付必需共同题设/覆盖/覆写再判独立例结果，逐处保完整源与设计动作归属；ID保持。源33/b66工程346/十三安装六PythonP，6UUID10C整体3P2F1U8N、20未发/0post/1自然cross原保，两wholeF不追认。原生安装及同一应用0.1.33详情、自有配置复原有证；本地Codex入口未运行，无本轮typed/send/modelUUID；新工程/canonical安装/模型/双端NOT_RUN，见[§69](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML34/95af299a工程346/65/quick/strict/actualCLI0.147与十三准确安装六缓存Python通过；新行为/双端未完成，源33真实失败与046封存保持，见[§70](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML34/95af真实核心9UUID19C整体7P1F1U5N、11未发/0post2cross；Work1UUID2C/3cacheRead仅方案与待答有限P，指南wholeU及本地Codex/生命周期未测，owned八片段恢复。047实际封包/双逐字节复原P，71运行资源不变，见[§71](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML35仅FW两span逐项跨相关源单元核实际对象/维度，批量结论保已有许可、禁止及结果；未展示或未查不当源未述，未核全只陈述已查项和有据未知，entry/ID保持。源34/95af工程346及十三安装六PythonP，9UUID19C全7P1F1U5N、11未发/0post/2自然cross原保；泛未知撤已知禁令F不追认。原生实际1UUID2C及3缓存全文Read仅目标待选/保持pending，未确认交付，本地Codex入口未运行，自有配置已复原；35新工程/安装/模型/双端NOT_RUN，见[§72](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML35/0ed26217工程346/65/quick/strict/actualCLI0.147与十三准确安装六缓存Python通过；新行为/双端未完成，源34真实失败及有限待答证据与047封存保持，见[§73](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML35/0ed真实核心10UUID20C整体7P1F2U4N、10未发/0post0cross；Work3C仅三轮有限P，Codex1C仅初始读取/目标P、确认指南wholeU；6实际缓存正文与10旧owned复原保。048真实封包/双逐字节复原P，71运行资源不变，见[§74](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML36仅FW一span区分当前一步许可/结果与实际多步路径断言；仅后者核同范围源动作/恢复/可串接后继及逐步前提，不以未教未画否定源已给路径，缺项只阻依赖结论，不默认目标成功或强制穷举，entry/ID保持。源35/0ed工程346及十三安装六PythonP，10UUID20C whole7P1F2U4N、10未发/0post/0cross；无路径断言撤有据恢复后继的wholeF原保。Work三轮含指南/本地Codex仅首轮待选各自有限证据，双端整体U，自有配置复原。36新工程/安装/模型/双端NOT_RUN，见[§75](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。


HTML36/a47d3dff工程346/65/quick/strict/actualCLI0.147与十三准确安装六缓存Python通过；新行为/双端未完成，源35真实失败及两入口有限证据与048封存保持，见[§76](runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)。Refs #217, #220。
