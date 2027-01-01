---
type: project
scope: marketplace
summary: "产品边界、工程环境与本期治理交付"
owner: marketplace-maintainers
created: 2026-12-28
updated: 2027-01-01
state: active
version: v1.9
layer: canonical
---

# MJ AgentLab Marketplace · 项目定义

个人公开项目，由仓库 Owner 负责。这里维护项目范围和本期选择。[工程宪法](CONSTITUTION.md)说明决策责任，[文档索引](INDEX.md)按用途指向各领域正本。

**采用状态**　[#308](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/308) 已合入 main。MGA 5.03 后，main 是唯一集成主线。远端 develop 及其专属保护规则已移除，main 现为唯一长期分支。Owner 已审定 [MGA V0.2 的范围和验收条件](../plans/MGA-marketplace-governance-alignment/INTENT.md)，[#307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 的最终接受待 Owner 决定。

## 为谁交付什么

ChatGPT 桌面端和 Codex 本地用户通过[已注册的市场](../.agents/plugins/marketplace.json)发现并安装插件，用于架构图、概念解释、学习记录、HTML 学习材料和沟通改写。入口、用法与兼容限制见 [README](../README.md)。安装包自含运行资源，仓库工程技能只供维护者使用。市场不要求另建 MCP 服务。

MRG 核定的公开基线为 [v8.4.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.4.0)，六包九技能。市场版本取 [VERSION](../VERSION)，各包独立取根 `plugin.json`。此前 [v8.3.5](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.5) 的五包八技能见[发行记录](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)。develop 中的 8.3.6 仅为历史预升，未发布。

## 本期范围与接续

[MPU](../plans/MPU-spe-update/INTENT.md) 随 [v8.5.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.5.0) 公开 SPE 0.4.0。[MPU-02](../plans/MPU02-spe-update/INTENT.md) 准备市场 8.6.0 候选。SPE 0.5.0 支持跨工作树复用项目本地配置，保持六包十技能。公开基线与候选分别核验。

[MRG 需求](../plans/MRG-merge-governance/INTENT.md)覆盖个人项目的合并与发布治理。[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)规定同一候选的独立审验、实际保护与 Owner 委托。普通 PR 和另获明确发布授权的版本 PR 均无默认真人非作者批准要求，A6 专项例外保留。仅普通、低风险、同范围工作可复用 Owner 明确的合并委托。Codex 核齐门禁并绑定准确 head 执行普通 Merge commit。实施与验收范围见[方案](../plans/MRG-merge-governance/DESIGN.md)和[计划](../plans/MRG-merge-governance/PLAN.md)。

纳入 [MGA 原意](../plans/MGA-marketplace-governance-alignment/INTENT.md)及[审定方案](../plans/MGA-marketplace-governance-alignment/DESIGN.md)。沿用现有仓库、安装入口和证据，按放行范围处理项目文档、Work ID、历史工作、单主线及本地资产。MGA 不改产品，不发版，不安装或复测插件功能。后继 SPE 插件接入归 SPD。

文档采用 [SPE 文档管理标准](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/README.md)，在[本仓文档框架](rule/[STANDARD]_Documentation_Framework.md)中落实新工作格式。旧任务和独立 INTENT 原位接续。2.01 仅覆盖项目入口、MGA 三份工作文档及原集合的结构回归，当时未改造工程技能、工作流或归档历史。2.02 原位整理历史索引。2.03 调整了本地工程指令和工作流，当时未变更远端保护。

## 开发与交付条件

| 对象 | 可依赖的条件与限制 |
|---|---|
| 托管与协作 | [GitHub 公共仓库](https://github.com/MJ-AgentLab/mj-agentlab-marketplace)，Windows 本地共用裸仓和独立工作树。采用 [SPE 单主线策略](https://github.com/MJ-AgentLab/spe-framework/blob/94285c3151506db0b81b4d7cf16eb0b5e9f41f11/standards/version-control/workspace-policy.md#模型-a-的交付)，从默认分支 main 派生[短期任务分支](../CONTRIBUTING.md)。main 的保护范围、平台批准数和四项必需检查见[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)。 |
| 工具 | Codex 工程技能见 [AGENTS](../AGENTS.md)。Node.js / npm 命令和依赖见 [package.json](../package.json) 与[锁文件](../package-lock.json)。Codex CLI 验收基线 0.147.0。保留 Windows、Linux 检查与原有 Python 验证。 |
| 门禁与发行 | [CI](../.github/workflows/ci.yml) 与[发行工作流](../.github/workflows/release.yml)仍按实有配置运行。维持原安装、品牌、清单与版本契约。治理候选仅对比插件文件和 Git 对象，常规 CI 的自然检查保留。 |
| 资源 | 复用本机与现有 GitHub 服务。权限以实际账号和授权为准。不新建远程 EAC、Runner、Harbor 或 Gitee。本期 Local 资产按下述单次授权办理。 |

## 授权依据

2026-12-28，按 [SPE 个人凭证规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/execution/secrets-management.md)在此维护无值登记。Owner 决定操作范围，Main 在依赖步骤前按主体、目标、通道和动作核对现有授权及有效期。范围变化时重核，未就绪只暂停相关操作。

| 资源与层级 | 执行角色、通道与最小用途 | 来源、核验依据及缺口 |
|---|---|---|
| MGA 本地 · 工具与项目 | Implementation 经当前 Codex 会话及本地 Git 读写指定任务树、定向检查和提交 | 本期本地授权与提交 `059cc08` 支持上述动作，已就绪，无需额外凭证。沿用受控的本地提交配置，提交署名不证明远端认证。 |
| Marketplace · GitHub 仓库 | Main 通过 Git 读取引用，通过 GitHub API 核对仓库状态。按任务授权办理 Issue、推送与 PR | [MGA 计划 1.01–1.02](../plans/MGA-marketplace-governance-alignment/PLAN.md)记录了基线读取和 #307 建单。回执仅证明当时相应操作。后续读写、合并及规则管理逐项核对实际权限与授权。复用授权方保管的既有连接，不为核权试写。 |
| GitHub Actions · 工作流与作业 | 作业使用平台签发的 `GITHUB_TOKEN`，按 [CI](../.github/workflows/ci.yml) 和[发行配置](../.github/workflows/release.yml)分别核读取、取消运行及发行写入范围 | Main 核对配置与历史执行记录。历史 CI 和发行回执仅对应原候选。新候选按实际作业核验权限和结果，调度或发行须另核授权。 |

秘密只留在受控来源。当前无需新增本地凭证文件。[忽略规则](../.gitignore)覆盖各层 `.env*`、原秘密配置及其后缀备份。每个工作树独立核对忽略来源、索引与暂存范围。已跟踪或疑似敏感时停止相关提交和传播，交 Owner 处置，不展示内容或改写历史。仅在确需并确认无值后例外跟踪具体模板。

## 本地工程资产

2026-12-28，Owner 在 MGA 3.02 选定 Local，根别名 `MGA-LOCAL`。配置来源为本机受控的项目记录，由 Main 负责复核。Owner 已就本项目的父级替换风险单独作出决定，授权仅限本次核定根的一份非敏感文件清单样本。风险仍在，不延伸至其他材料、批次或项目。

每次使用前按 [Local 资产规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/local-assets.md)与 [EAC 规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/engineering-assets.md)逐项核定。

1. 对照独立记录和 Git 登记核实专属本地根，与所有工作树、Git 管理区、待回收区和其他项目相互隔离。排除链接、联接点、网络位置及路径歧义。
2. 分别核实根的身份、有效读写权限和父级删除、替换风险。权限未知、条件变化或超出明确授权时停止写入，优先另选合格位置。
3. 获准准备后复核实际边界与权限。按实测可用量和批准上限取小，扣除保留余量并受剩余配额限制。覆盖新增材料、清单、暂存及核验副本峰值后才能申请绑定。每批写前复核，未知或不足即停。

获准绑定后才可按批次封存。读回核对清单及材料，在原任务登记别名、相对回执和结果。历史证据原位保留，工作树清理授权不覆盖资产。

## 验收与未决事项

Main 统筹并核收，Implementation 实施，Review 与 Validation 分别独立审查、验证。Owner 决定范围、重大风险和最终接受。MRG 按[阶段计划](../plans/MRG-merge-governance/PLAN.md)核对 AC01–08，MGA 按[原实施计划](../plans/MGA-marketplace-governance-alignment/PLAN.md)核对其方案第 5 节 AC01–06。工程候选、远端生效和最终接受分别记录。实时进度归各自主跟踪项。

- 2.04 已完成无值登记与 Git 排除。3.02 已按单次授权准备并复核实根。批次引用、封存与读回结果以[原任务 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307)的本地 Main 签件 `MGA/307/3.02` 为准，AC05 按实际回执核验。
- main push 涉及 VERSION 或手动调度可能触发真实发行。首次公开推送前由未参与实施者独立核对提交、文件和说明的去标识结果，再由 Owner 单独确认精确候选、目标和公开内容。候选或披露范围变化须重新审查并确认。权限与保护变更、关单、清理及删除分别核权。
- 每次调整范围、资源或验收条件，原位更新本页，链接决定和可恢复版本。既有失败、延期和未获批准的环节继续按原记录解释。
