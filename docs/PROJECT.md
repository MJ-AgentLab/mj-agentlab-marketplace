---
type: project
scope: marketplace
summary: "产品边界、工程环境与本期治理交付"
owner: marketplace-maintainers
created: 2026-12-28
updated: 2026-12-28
state: draft
version: v1.2
layer: canonical
---

# MJ AgentLab Marketplace · 项目定义

个人公开项目，由仓库 Owner 负责。这里维护项目范围和本期选择。[工程宪法](CONSTITUTION.md)说明决策责任，[文档索引](INDEX.md)按用途指向各领域正本。

**采用状态**　这是 [#307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 的首次本地接入稿。Owner 审定的是 [MGA V0.2 的范围和验收条件](../plans/MGA-marketplace-governance-alignment/INTENT.md)，本稿尚待独立审验及接受。切换前仍按[现行执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)、实际保护和各项明确授权执行。

## 为谁交付什么

ChatGPT 桌面端和 Codex 本地用户通过[已注册的市场](../.agents/plugins/marketplace.json)发现并安装插件，用于架构图、概念解释、学习记录、HTML 学习材料和沟通改写。入口、用法与兼容限制见 [README](../README.md)。安装包自含运行资源，仓库工程技能只供维护者使用。市场不要求另建 MCP 服务。

公开基线为 [v8.3.5](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.5)，五包八技能。市场版本取 [VERSION](../VERSION)，各包独立取根 `plugin.json`。公开事实以标签、Release 与[发行记录](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)核对。develop 中的 8.3.6 仅为预升意图。

## 本期范围与接续

纳入 [MGA 原意](../plans/MGA-marketplace-governance-alignment/INTENT.md)及[审定方案](../plans/MGA-marketplace-governance-alignment/DESIGN.md)。沿用现有仓库、安装入口和证据，先接入项目文档与 Work ID，再按放行范围处理历史工作、单主线及本地资产。MGA 不改产品，不发版，不安装或复测插件功能。后继 SPE 插件接入归 SPD。

文档采用 [SPE 文档管理标准](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/README.md)，在[本仓文档框架](rule/[STANDARD]_Documentation_Framework.md)中落实新工作格式。旧任务和独立 INTENT 原位接续。2.01 仅覆盖项目入口、MGA 三份工作文档及原集合的结构回归，当时未改造工程技能、工作流或归档历史。2.02 原位整理历史索引。2.03 的本地候选已调整仓库工程指令和工作流，真实保护仍生效。

## 开发与交付条件

| 对象 | 可依赖的条件与限制 |
|---|---|
| 托管与协作 | [GitHub 公共仓库](https://github.com/MJ-AgentLab/mj-agentlab-marketplace)，Windows 本地共用裸仓和独立工作树。main 为默认分支，main 与 develop 现有保护继续适用。[单 main 候选](../CONTRIBUTING.md)采用短期分支 PR 和 Merge commit。零人工互审要求尚未生效，独立 Review、Validation 和真实 CI 保留。 |
| 工具 | Codex 工程技能见 [AGENTS](../AGENTS.md)。Node.js / npm 命令和依赖见 [package.json](../package.json) 与[锁文件](../package-lock.json)。Codex CLI 验收基线 0.147.0。保留 Windows、Linux 检查与原有 Python 验证。 |
| 门禁与发行 | [CI](../.github/workflows/ci.yml) 与[发行工作流](../.github/workflows/release.yml)仍按实有配置运行。维持原安装、品牌、清单与版本契约。治理候选仅对比插件文件和 Git 对象，常规 CI 的自然检查保留。 |
| 资源 | 复用本机与现有 GitHub 服务。权限以实际账号和授权为准。不新建远程 EAC、Runner、Harbor 或 Gitee。尚无获准绑定的本地资产根，不引用其他项目的风险例外。 |

## 验收与未决事项

Main 统筹并核收，Implementation 实施，Review 与 Validation 分别独立审查、验证。Owner 决定范围、重大风险和最终接受。按[实施计划](../plans/MGA-marketplace-governance-alignment/PLAN.md)分阶段取证，逐项核对方案第 5 节 AC01–06。工程候选、远端生效和最终接受分别记录。实时进度归主 Issue。

- Main 在资产使用前核定本地路径、权限、容量及恢复条件。绑定与凭证登记尚未实施。严禁提交秘密值。
- main push 涉及 VERSION 或手动调度可能触发真实发行。首次公开推送前由 Owner 确认精确候选和公开内容，实证新门禁前保留旧保护。Ruleset 修改、删除及收尾须另核具名授权。
- 每次调整范围、资源或验收条件，原位更新本页，链接决定和可恢复版本。既有失败、延期和未获批准的环节继续按原记录解释。
