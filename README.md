# MJ AgentLab Marketplace

<img src="assets/brand/marketplace/logo.svg" width="128" height="128" alt="MJ AgentLab Marketplace — MJ letters with connected modules">

![Version](https://img.shields.io/badge/version-8.6.0-blue)

**[Marketplace v8.6.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0)** 已发布，包含 [SPE Framework 0.5.0](plugins/spe-framework/README.md) 的[上游正式制品](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.5.0)。[首次安装](#codex)和[从旧版升级](docs/guide/[GUIDE]_ChatGPT_Codex_Upgrade.md)使用不同步骤。

使用 0.5.0 前，从已核实的市场提交取[包外回执](plans/MPU02-spe-update/evidence/sources/spc-receipt.json)，从[上游固定提交](https://github.com/MJ-AgentLab/spe-framework/blob/7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b/supporting-library/automation/verify-spe-plugin.mjs)取独立验证器。保留原始字节，按包内 README 用 Node.js 22 核对实际安装路径、八字段和上游公布的双摘要。取件或核验失败即停止。

| 文件 | SHA-256 |
|---|---|
| spc-receipt.json | `f0bd4c0cd0c8a116ef7897d7c11893023bf7911cc4f00fceeb42e7294db79d88` |
| verify-spe-plugin.mjs | `ceef3c46582e055cfba40bc8c429c2007355acc6ef028cc4331ea9b5baf0cf07` |

面向 ChatGPT 桌面端与 Codex 本地环境（CLI验收基线0.147.0）的插件市场，无需MCP服务。[Marketplace v8.3.5](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.5)已于2026-10-21经#303合入main并自动公开，发行时main/tag/Release同为8e90f560839eefd733ff47a9c7bb807c55b9387d。HTML Guide Kit0.1.40修复Windows自有浏览器进程回收；Communication Kit0.1.1正式发布新显示名和英文简介，标识与显式入口保持。五包八技能/五显式保持，实际main与真实tag资源树同已验候选，按Owner授权复用未变验收；发布身份核验与既有安装/Python运行分开记录。实际bypass/批准NOT_MET、历史FAIL、延期与Owner接受分别保留，见[8.3.5发布记录](docs/runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)。

历史[Marketplace v8.3.1](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.1) 已于 2026-10-16 经 #253 合入 main 并自动公开，main/tag/Release 同为 4e4d4172fb27c812d3be8847f792dae5313daec8，包含完整五插件、七公开技能、四显式入口。该维护补丁保留 v8.3.0 的全部插件运行内容与版本；发布后真实标签的十三安装、6 次 Diagram＋18 次 LEK 实际 Python 和 15 项清理通过，见[发布记录](docs/runbook/[RUNBOOK]_Marketplace_8_3_1_Release_Readiness.md)。

五包首次整体公开于 v8.3.0 / #241，实际发布源 ae2754dbae2a9acaedf6965ecc4a7b3df7dadd64；既有功能验收与限制保持其原始身份，不由维护补丁升级为新客户端或效果结果。

| 插件 / 公开技能 | 用途 | 版本与分发状态 |
| --- | --- | --- |
| **diagram-kit / arch-diagram** | 从源码事实生成七类 Mermaid 架构/UML 图，节点与边追溯到文件行号，实际运行 Python 校验器 | 0.3.1，已随市场 v8.1.1 发布 |
| **explain-kit / glossary、concept** | 陌生术语速解与机制、反例、边界深讲，遵从受众、语言和长度要求 | 0.1.1，已随市场 v8.1.1 发布 |
| **learning-evidence-kit / pop-quiz、learning-record-check** | 显式诊断并移交完整记录，保留本机原件；分开核验指定记录有效性与任务应用，按授权共享 | 0.1.0，已随市场 v8.2.0 发布 |
| **html-guide-kit / guide、site** | guide新建聊天指南；site按设计共识制作学习网页，按约定本地交付或Sites发布 | 0.1.40，已随市场v8.3.5发布；guide运行字节和已知限制保留 |
| **communication-kit / communicate** | 显式调用，沟通、编写与保义改写；关键缺口先问并等待，交付成稿和关键提示 | 0.1.1，已随市场v8.3.5发布；显示名为Communication Kit |
| **spe-framework / bootstrap-project、project-adoption** | 新项目显式调用 `$spe-framework:bootstrap-project` 起草或接续项目定义，已有项目用 `$spe-framework:project-adoption` 预览采用差异。写入另核授权 | 0.5.0，已随市场 v8.6.0 发布 |

历史 [Marketplace v8.1.1](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.1.1) 于 2026-10-10 随 #205 合入 main 自动发布，该历史版本包含 Understanding Kit 0.1.2 / pop-quiz，采用 A 仓库主标和 D 插件图标。该次发布后的四种隔离安装、图标内容比较与实际 Python 校验通过；Owner 截图、两端完整客户端记录缺项及未提供的 GitHub 独立批准见 [8.1.1 发布记录](docs/runbook/[RUNBOOK]_Marketplace_8_1_1_Release_Readiness.md)。这些历史结果不证明新候选的客户端或窗口通过。

### Codex

首次添加市场时使用下列命令。按需选择 `plugin add` 行。只装 SPE 时，执行添加市场、安装 `spe-framework` 和列出插件三条命令。末行调试命令仅适用于已安装 Diagram Kit 的用户。已固定旧标签或提交的用户请先按[升级指南](docs/guide/[GUIDE]_ChatGPT_Codex_Upgrade.md)切换来源。

~~~text
codex plugin marketplace add MJ-AgentLab/mj-agentlab-marketplace --ref v8.6.0
codex plugin add diagram-kit@mj-agentlab-marketplace
codex plugin add learning-evidence-kit@mj-agentlab-marketplace
codex plugin add explain-kit@mj-agentlab-marketplace
codex plugin add communication-kit@mj-agentlab-marketplace
codex plugin add html-guide-kit@mj-agentlab-marketplace
codex plugin add spe-framework@mj-agentlab-marketplace
codex plugin list --json
codex debug prompt-input '$diagram-kit:arch-diagram'
~~~

上面固定已发布的六插件集合，各插件可按需独立安装。调用 `$diagram-kit:arch-diagram` 或请求“给这个仓库画架构图”；Communication 和 HTML 使用下文的显式入口。开发测试使用独立候选目录或精确 SHA。

**历史示例，仅供复现 v8.3.0。** 安装或升级 v8.6.0 时请跳过下面的命令块。历史上，远端 develop 在 #241 合并后恢复原 head32e32c5，当时的同步记录见[8.3.0 账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)。

~~~text
codex plugin marketplace add MJ-AgentLab/mj-agentlab-marketplace --ref ae2754dbae2a9acaedf6965ecc4a7b3df7dadd64
codex plugin add learning-evidence-kit@mj-agentlab-marketplace
codex plugin list --json
~~~

历史 v8.3.0 发布后、v8.3.1 发布前快照：已发布 main/tag 仍为 8.3.0；本页 badge 跟随当前分支 VERSION，develop 的 8.3.1 仅表示预计下一补丁，尚无同号 tag/Release。五插件版本保持发布清单。发布后真实 v8.3.0 tag 的十三种 canonical 安装及六次 Diagram、六次 Learning 缓存 Python 检查通过；不代表完整客户端或现实效果通过。身份与限制见[8.3.0 账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)；[8.2.0 记录](docs/runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)保留历史。

### Explain Kit

安装 Explain Kit 后，调用 `$explain-kit:glossary` 或 `$explain-kit:concept`。默认中文、保留术语原文；骨架允许适应，深度模糊先速解，不抢占调试或审查主任务。范围见 [ADR](docs/adr/[ADR]_Explain_Kit_Addition.md)，实际证据见 [验收记录](docs/runbook/[RUNBOOK]_Explain_Kit_Acceptance.md)。

### HTML Guide Kit

安装后显式调用 `$html-guide-kit:guide` 并提供文档或明确对话快照。先获得 2–3 套读者、任务和理解问题选项；明确选择或修改确认后才编排。输出为聊天指南文本，篇幅按材料调整。技能能力 Read，不制作 HTML、代码或文件，不提供具体制作工具操作说明；只新建指南，既有指南修订、方案比较和 HTML 审查另属范围。使用方法见 [指南](docs/guide/[GUIDE]_HTML_Guide_Kit.md)。

上面的v8.6.0安装包含HTML Guide Kit0.1.40。guide四份运行资源保持0.1.36原字节，已知失败与未覆盖客户端结果仍保留，见下方验收边界；正式公开和真实入口资格分别记录。

HTML0.1.37已随Marketplace8.3.2公开，增加显式 `$html-guide-kit:site`：从材料、读者/任务和理解目标出发，用包内方法、主题和工具制作中文学习网页，再按当前 Sites 流程发布。guide 四份运行资源保持原字节；候选安装、真实 Sites 交付、受保护合并、插件公开和 Owner 体检分别记录，见[使用指南](docs/guide/[GUIDE]_HTML_Learning_Artifact.md)及[任务 #274](plans/274-html-learning-artifact/INDEX.md)。该公开标签包含site；实际合入、公开与发布后验证见[8.3.2 账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_2_Release_Readiness.md)。

### ChatGPT desktop

刷新桌面市场后，核对来源为 v8.6.0、SPE 已启用且版本为 0.5.0，再核验实际缓存和两个显式入口。若界面、登记与实际加载路径不一致，暂停调用，按[升级指南](docs/guide/[GUIDE]_ChatGPT_Codex_Upgrade.md)检查固定引用。CLI 发现与桌面界面、实际对话的验证范围分开记录。

### Learning Evidence Kit

包内提供 `$learning-evidence-kit:pop-quiz` 与 `$learning-evidence-kit:learning-record-check`，均显式启动。前者只读诊断并输出完整可移交记录；明确移交保存后结束诊断，由共用能力保存、关联并返回回执。后者先检查指定记录有效性，再根据本人解释和既有验证材料检查任务应用，两个结论分开。保存不自动发布，材料补齐不自动核验。见 [使用指南](docs/guide/[GUIDE]_Learning_Evidence_Kit.md)、[迁移 ADR](docs/adr/[ADR]_Learning_Evidence_Kit_Migration.md)和[验收账本](docs/runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)。

Codex 优先在 Side Chat 提供任务片段、职责与可定位的源码、规格或测试记录；ChatGPT 桌面端及普通会话采用明确的上下文快照。快照不会自动同步主会话后续变化。缺少职责时先提出暂定职责并等待确认；不会据此推断个人能力。

默认检查 1 个 KU，第二个 KU 需要明确继续；每轮最多 2 个 KU、5 道题。所有启用提问入口严格待答；未提交、默认项、超时或关闭不算回答。原生窗口提交前持续显示须单独验收，文字重述不算窗口通过；无法满足的入口延期，PR5 按实际证据列可启用入口。两个公开接口继续保留；核心交付、全部 Epic 完成和 Owner 最终接受分开记录。

完整原件默认保存于系统用户数据目录；worktree 清单只含引用且本地 Git 排除。共用能力提供恢复、完整导入导出、保留归档、授权普通 PR 评论共享及手动历史增量采集。更正/重测追加，跨 PR 复用不重复计为学习。技术运行不证明真实学习收益、长期保持或管理判断效果。

### Communication Kit

Communication Kit0.1.1已随v8.3.5发布；插件与技能共用显示名“Communication Kit”和英文简介“Draft clear messages and documents while preserving meaning.”。安装后显式调用 `$communication-kit:communicate`，处理沟通、文档编写与保义改写，保留事实、立场、条件、例外、责任和真实承诺。关键缺口先问并等待，默认聊天交付成稿＋关键提示，明确要求后才保存或编辑 Markdown/TXT 并回读。见[包说明](plugins/communication-kit/README.md)与[公开技能](plugins/communication-kit/skills/communicate/SKILL.md)。

包内原创 AICS 摘要冻结为 Lab Proposal / Informative，研究路径只供来源追溯，运行无需访问研究目录。实际CLI行为15项PASS、3项PARTIAL；另有工具角色三项限定功能PASS，身份和覆盖分开记录。同应用两入口的限定实际交互与未覆盖项按验收账本分别记录，完整验收与合并门禁仍须核对；本轮延期现实场景效果、九例个人试用、三稿对照、读者反馈、采用度和效率评价。基础功能通过不代表现实效果已验证。

### Upgrade and retirement

停止 Claude 支持，learn-kit 及 NotebookLM 集成退役；Learning Evidence Kit 直接替换候选 Understanding 注册，不恢复旧 NLM 运行链。已安装旧包不会因索引删除而自动卸载；确认来源和所需数据后按 [升级与卸载步骤](docs/guide/[GUIDE]_ChatGPT_Codex_Upgrade.md)处理。旧文档正文、版本、Git 来源、CHANGELOG、ADR 和公开资产保留，新结果不追认历史验收。

### Development

main 是唯一集成主线。短期任务分支向 main 提 PR，公开首推前由 Owner 确认精确候选。develop 只读保留历史。分支和比较命令见[贡献指南](CONTRIBUTING.md)，合并条件见[执行规范](docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)。

维护者从[项目定义](docs/PROJECT.md)了解当前范围，从[工程宪法](docs/CONSTITUTION.md)查决策责任。任务材料和规范见[文档索引](docs/INDEX.md)。

README badge 跟随当前 checkout 的 VERSION。默认安装固定已发布的 [v8.6.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0)。#305 同步与 #306 的 develop 预升记录见[MGA 实查](plans/MGA-marketplace-governance-alignment/PLAN.md)。8.3.6 仅为历史预升，未发布。普通 PR 保持 VERSION，发布后不再预升。

历史 Learning [8.2.0 Release](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.2.0) 于 2026-10-13 发布。#241 已将完整五包作为 v8.3.0 公开，Diagram 0.3.1、Learning Evidence 0.1.0、Explain 0.1.1、Communication 0.1.0、HTML 0.1.36 均保持实际版本。当时的同步与未发布补丁预升采用独立 PR 和实际门禁，见[8.3.0 账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)。共用 Learning 脚本归属安装包，不依赖仓库过渡路径。

开发技能 20 项，仅在仓内发现。候选全装原生清单共 10 项。arch-diagram、glossary、concept 支持普通发现。pop-quiz、learning-record-check、guide、site、communicate、bootstrap-project、project-adoption 需要显式调用。15 种安装组合、实际 Python 与客户端调用分别取证。

[Epic #222](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222) 管理 Communication PR1–PR5。PR1–PR4 已交付，原四包 PR5 #237 关闭且未合并，由实际五包发布 #241 替代。发布身份与上线后安装已核实；历史规则审计 bypass 与空 reviews、限定客户端覆盖和后续维护分别记录。项目指令见 [AGENTS.md](AGENTS.md)，规范和历史见 [文档索引](docs/INDEX.md)，贡献见 [CONTRIBUTING.md](CONTRIBUTING.md)。代理运行 npm ci、npm run validate、npm test、npm run check:baseline-tools 和 npm run smoke:codex。历史批准缺项保留，正式发行另按[发布操作](docs/runbook/[RUNBOOK]_Release_Operations.md)核验。

仓库主标与 D 插件图标遵循 [品牌规范](docs/rule/[STANDARD]_Brand_Identity.md)。新插件或图标修改可调用 `$mp-design-icon`，先展示候选再接入；当前批准与实际验收见 [记录](docs/runbook/[RUNBOOK]_Brand_Identity_Acceptance.md)。

### 沿用的 8.3.0 功能验收边界

Owner 于 2026-10-15 明确要求将 develop 整体发布为 Marketplace 8.3.0，并选择按当前实现发布 HTML 0.1.36：保留 #239 的已知自检前提缺陷和未覆盖项，只执行发布必需的 CI、安装与 Python 检查，不重启模型或桌面验收，也不继续功能修正。此决定取代此前 Communication 四包发行、HTML 另发的范围；旧失败不改写为 PASS。

HTML 已知问题是独立自检题缺少必要当前状态仍给出确定结论，见 [#239](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/239)。本版完整双客户端与扩展行为未完成，现实效果 NOT_MEASURED；既有安装和工程通过不证明这些项目通过。Communication 既有 CLI PARTIAL、限定本机客户端结果及其他插件延期项保留原身份。

发布准备已执行必要工程检查，发布后于 2026-10-15 07:55–07:56 UTC 从真实 v8.3.0 tag 完成十三组合复查与实际缓存 Python。先前整包发布任务在此停止；用户随后明确要求 #241 合并后的后续工作，本次按原授权补齐文档并准备常规维护。未覆盖客户端、HTML #239 与现实效果继续独立保留。
8.3.1 的新发布后技术复验于 2026-10-16 14:30:44–14:31:40 UTC 从真实标签执行；原客户端 FAIL/PARTIAL/未覆盖与现实效果边界保持。#253 的实际 Owner bypass 和非作者批准缺项仍为 NOT_MET，#245 的限定收尾例外不延伸到发布或后续 PR，见[发布后回执](docs/runbook/evidence/marketplace-8-3-1-postrelease.json)。
