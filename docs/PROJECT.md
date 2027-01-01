---
type: project
scope: marketplace
summary: "市场责任与分发范围、工程条件和能力采用清单"
owner: marketplace-maintainers
created: 2026-12-28
updated: 2027-01-01
state: active
version: v1.10
layer: canonical
---

# MJ AgentLab Marketplace · 项目定义

个人公开项目，由仓库 Owner 负责。这里维护项目范围和本期选择。[工程宪法](CONSTITUTION.md)说明决策责任，[文档索引](INDEX.md)按用途指向各领域正本。

**当前范围**　[市场 v8.6.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0) 已发布。[MPA #318](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/318) 核对工程能力的增量采用，当前依据与待验目标见[能力采用清单](#能力采用清单)。

## 为谁交付什么

**市场责任**　维护者负责登记、核验、分发插件及其安装入口，维护包的独立边界和可追溯版本。SPE 由上游构建和留存，市场核对独立来源与原始字节，按[取件说明](../README.md)分发。市场不代建、修补或部署上游制品，不要求另建 MCP 服务。

**使用者与限制**　ChatGPT 桌面端和 Codex 本地用户可从[市场登记](../.agents/plugins/marketplace.json)选择六包十技能，用于架构图、概念解释、学习记录、HTML 学习材料、沟通改写和 SPE 项目起草或差异预览。七项须显式调用，见[清单与策略](spec/[SPEC]_Plugin_Json_Schema.md#现役清单与调用策略)。运行资源随包提供，20 项工程技能仅供仓内维护。可安装、实际客户端行为与现实效果按各自证据判断。SPE 预览不授予项目写权限。

**版本与恢复点**　市场版本取 [VERSION](../VERSION)，插件各取根 `plugin.json`。v8.6.0 发行提交为 [`28f23936e34fedc16c7e78496ba5a6e76cb391ba`](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/28f23936e34fedc16c7e78496ba5a6e76cb391ba)。随后 [#317](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/317) 仅校准安装与升级说明。MPA 从该主线 [`dd6817a754cc668d0ede693de85fa4db401e4f9d`](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/dd6817a754cc668d0ede693de85fa4db401e4f9d) 恢复本仓治理原文和自有实现。

## 本期范围与接续

2027-01-01，Owner 批准 [MPA 原意](../plans/MPA-engineering-adoption/INTENT.md)所述范围，按 [V0.1 方案 A](../plans/MPA-engineering-adoption/DESIGN.md)准备本地候选和独立审验。为消除旧候选与现役指引的混用，只校准七份现役文档并维护三份工作文档。新增材料按适用条件办理，历史零迁移。保留插件、制品、保护和版本，不新建配置根或资产绑定。按[计划 AC01–07](../plans/MPA-engineering-adoption/PLAN.md)分别核对来源、入口、旧证据、反例、隔离和同版签回。文字、实施结果及各项目标待核收。

### 已交付范围与原依据

- [MPU-02](../plans/MPU02-spe-update/INTENT.md) 随 v8.6.0 分发 SPE 0.5.0，保留[包外回执](../plans/MPU02-spe-update/evidence/sources/spc-receipt.json)。[MPU](../plans/MPU-spe-update/INTENT.md) 随 [v8.5.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.5.0) 分发 0.4.0，使用[原回执](../plans/MPU-spe-update/evidence/sources/spc-receipt.json)。[SPD #310](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/310) 随 [v8.4.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.4.0) 分发 0.3.1，当时六包九技能。三版各按原取件依据和同提交验证器复读，禁止跨版套用。
- [v8.3.5](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.5) 的[发行记录](runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)保留当时五包八技能及验收限制。develop 中的 8.3.6 仅为历史预升，未发布。

- [MRG #312 最终验收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8199773831)与[合入核收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8194089437)已复核。[MRG 需求](../plans/MRG-merge-governance/INTENT.md)覆盖个人项目的合并与发布治理。[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)规定同一候选的独立审验、实际保护与 Owner 委托。普通 PR 和另获明确发布授权的版本 PR 均无默认真人非作者批准要求，A6 专项例外保留。仅普通、低风险、同范围工作可复用 Owner 明确的合并委托。Codex 核齐门禁并绑定准确 head 执行普通 Merge commit。实施与验收范围见[方案](../plans/MRG-merge-governance/DESIGN.md)和[计划](../plans/MRG-merge-governance/PLAN.md)。

- [MGA #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 已按[原意](../plans/MGA-marketplace-governance-alignment/INTENT.md)、[审定方案 V0.2](../plans/MGA-marketplace-governance-alignment/DESIGN.md)与[计划](../plans/MGA-marketplace-governance-alignment/PLAN.md)完成 AC01–06 收尾。[#308](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/308) 已合入。5.03 后仅 main 集成，[#309 合入时](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/a1f053c77c3bce14c44a65efd4152872aaa7d9dc) develop 只读退役。后续才移除远端 develop 及专属规则，main 现为唯一长期分支，见 [MRG 基线与复验](../plans/MRG-merge-governance/DESIGN.md)。MGA 仅核插件形式一致性，未发版、安装或复测功能。

MGA 文档采用 [SPE 文档管理标准](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/README.md)，在[本仓文档框架](rule/[STANDARD]_Documentation_Framework.md)中落实新工作格式。旧任务和独立 INTENT 在原处查证。已[停止的工作路线](INDEX.md#已停止的工作路线)不自动恢复，原授权不延续。新问题从当前 main 另立项。2.01 仅覆盖项目入口、MGA 三份工作文档及原集合的结构回归，当时未改造工程技能、工作流或归档历史。2.02 原位整理历史索引。2.03 调整了本地工程指令和工作流，当时未变更远端保护。

## 能力采用清单

下表是本仓唯一清单。每行的 **0.5.0** 均指 [MJ-AgentLab/spe-framework 正式版 v0.5.0](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.5.0)，固定在 [`7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b`](https://github.com/MJ-AgentLab/spe-framework/tree/7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b)。[原依据](#已交付范围与原依据)中的两组 SPE 来源以实际提交定版，不推定对应的发行号。

- **MGA** 对应 [`35d49be572eda3f496e04ee84fb327c4c2b9c323`](https://github.com/MJ-AgentLab/spe-framework/tree/35d49be572eda3f496e04ee84fb327c4c2b9c323)。[#307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 正文记录阶段一计划。AC01–06 的实际审验与收尾以 Main 原 5.04 及最终收尾签件为准。
- **MRG** 对应 [`94285c3151506db0b81b4d7cf16eb0b5e9f41f11`](https://github.com/MJ-AgentLab/spe-framework/tree/94285c3151506db0b81b4d7cf16eb0b5e9f41f11)，以 [#313 合入](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/fca717d65eeae96cf9ce74e9f20ea278d5a4fa91)及 [#312 最终验收](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/312#issuecomment-8199773831)为界。

01–07 核对已有采用的差异。08–14 首次核对，现行自有实现按上列本仓恢复点取证，未见可恢复的同项 SPE 接受记录。末列区分旧依据与 MPA 待验项。工具核验和预览只支持比较，所有 0.5.0 目标均待同版独审、独验、Main 核收及 Owner 逐项接受。未验或失败不改旧有效值，受损时标明不可用范围，按[文档框架](rule/[STANDARD]_Documentation_Framework.md#按能力维护采用依据)恢复。

| 能力与消费者 | 当前有效来源及入口 | 0.5.0 目标与差异 | 状态与适用限制 | 验证与接受依据 |
|---|---|---|---|---|
| 01 项目定义与导航 · 维护者 | MGA · 本页、[宪法](CONSTITUTION.md)、[索引](INDEX.md) | 分列市场责任、用户保障、本期与历史 | 旧入口已采用。现役集合按实际发行校准 | MGA AC02、04，MPA 待验 AC01–02、06 |
| 02 工作记录 · 任务接手人 | MGA · [工作模板](_templates/TEMPLATE_WORK.md)与[原制入口](INDEX.md#工程任务与文档分层) | 新复杂工作沿用 INTENT、DESIGN、PLAN，简单工作沿 Issue | 已采用。旧目录、独立原意与来源原位查证，已停路线的新问题从当前 main 另立项 | MGA AC02，MPA 待验 AC03 |
| 03 个人凭证与授权 · 执行人 | MGA · [无值登记](#授权依据)与 Git 排除 | 按消费者、主体、目标、环境和权限变化复核 | 已采用。新树单独检查，历史成功不授权 | MGA AC05，MPA 待验 AC04 |
| 04 Local 证据 · 证据保管人 | MGA · [本地工程资产](#本地工程资产) | 新写分核根级风险决定、实际绑定、权限与预算 | 仅单样本已验。无后续批次许可 | MGA AC05 原工具读回，MPA 待验 AC03–04 |
| 05 单主线工作区 · 开发者 | MRG · [贡献指南](../CONTRIBUTING.md) | 工作区策略内容相同，保留 main 与独立短期分支 | 已采用。不搬旧树，不恢复 develop | MRG AC01、05–07，MPA 待验 AC05–06 |
| 06 个人单主线委托 · Owner、Main、Codex | MRG · [合并条件](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#个人项目合并条件) | 协作规范内容相同，保留同版审验、Main 签回与明确委托 | 已采用。仅普通低风险同范围可复用，关单另核 | MRG AC02–03、06–08，MPA 待验 AC05、07 |
| 07 首次公开推送 · 推送人与独审者 | MRG · [原计划](../plans/MRG-merge-governance/PLAN.md)的逐候选确认 | 补核所有写入地址与引用、全部新增历史和 PR 文案 | 沿用更强要求。独审后仍须 Owner 单独确认，变化重核 | MRG AC06–07，MPA 待验 AC05 |
| 08 Agent 指令与退出 · 接手 Agent | 本仓 · [根指令](../AGENTS.md)与 A6 | 复读五类入口，补临时指令退出条件 | 自有。未取回依据或仍有依赖时保留指引 | [A6 检查器](../scripts/check-a6.mjs)，MPA 待验 AC02、04–05 |
| 09 能力采用清单 · Main 与审验者 | 原依据分见 MGA、MRG，原无统一清单 | 在本节按能力区分来源、目标、限制和接受 | 首次建表待验。仅更新实际获接受的项 | [MPA 方案](../plans/MPA-engineering-adoption/DESIGN.md)与预览范围，待验 AC02、07 |
| 10 责任与消费者范围 · 需求方与实施者 | 本仓 · [原意规范](rule/[STANDARD]_AI_Engineering_Intent.md) | 新需求核责任、使用方、影响和成功条件，双向追溯任务与成果 | 自有。旧接受范围不扩大，边界变化交 Owner | [原机制报告](../plans/263-intent-mechanism/[REPORT]_Intent_Mechanism.md)，MPA 待验 AC02–03 |
| 11 项目本地配置 · 跨树工具使用者 | 本仓 · [Git 管理的配置](#项目本地配置) | 有真实需求才核树外来源，逐树检验同一文件及失败行为 | 共享根未启用。无新消费者，不建根 | [基准读取入口](../scripts/benchmark-ci-performance.mjs)，MPA 待验 AC04 |
| 12 工作批次与同批证据 · 执行与验收者 | 本仓 · 任务原记录，MGA 仅单样本 | 新产出按[同批规则](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#工作批次与同批证据)定位过程与证据 | 待采用。无获准产物不建批，不迁旧证据 | MGA AC05 不覆盖新批，MPA 待验 AC03–04 |
| 13 制品交接 · 市场维护者与安装者 | 本仓 · [MPU-02 取件](../plans/MPU02-spe-update/DESIGN.md)与[市场校验](../scripts/verify-spe-artifact.mjs) | 复用独立取件、包外摘要、原字节镜像和安装副本核验 | 自有。上游构建、代封存、容器镜像生产和部署不适用 | [历版回执](#已交付范围与原依据)及原验证器，MPA 待验 AC01、03、06 |
| 14 GitHub Release · 发行维护者 | 本仓 · [发布手册](runbook/[RUNBOOK]_Release_Operations.md#draft-first-state-machine)与[脚本](../scripts/run-release.mjs) | 保留草稿先行、安装核验、正式发布与读回，裁剪先建 Tag 步骤 | 自有适配。正确发行只读回，不重复触发 | MRG AC04–05、v8.6.0 发行记录，MPA 待验 AC05 |

## 开发与交付条件

| 对象 | 可依赖的条件与限制 |
|---|---|
| 托管与协作 | [GitHub 公共仓库](https://github.com/MJ-AgentLab/mj-agentlab-marketplace)，Windows 本地共用裸仓和独立工作树。采用 [SPE 单主线策略](https://github.com/MJ-AgentLab/spe-framework/blob/94285c3151506db0b81b4d7cf16eb0b5e9f41f11/standards/version-control/workspace-policy.md#模型-a-的交付)，从默认分支 main 派生[短期任务分支](../CONTRIBUTING.md)。main 的保护范围、平台批准数和四项必需检查见[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)。 |
| 工具 | Codex 工程技能见 [AGENTS](../AGENTS.md)。Node.js / npm 命令和依赖见 [package.json](../package.json) 与[锁文件](../package-lock.json)。Codex CLI 验收基线 0.147.0。保留 Windows、Linux 检查与原有 Python 验证。 |
| 门禁与发行 | 保留 [CI](../.github/workflows/ci.yml)、安装、品牌、清单与版本契约。普通 PR 不动版本与 badge。本仓正式线为 main，VERSION 的 SemVer 对应唯一标签 `v<version>`。main 推送变更 VERSION 或另获准手动调度可触发[发行工作流](../.github/workflows/release.yml)。Main 核对独立发行授权与结果，执行者遵循[本仓顺序](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#github-release-的本仓顺序)。治理候选只核产品文件与 Git 对象，常规 CI 自然检查保留。 |
| 资源 | 复用本机与现有 GitHub 服务。权限以实际账号和授权为准。不新建远程 EAC、Runner、Harbor 或 Gitee。Local 原授权仅限下述历史样本。 |

## 授权依据

2026-12-28，按 [SPE 个人凭证规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/execution/secrets-management.md)在此维护无值登记。Owner 决定操作范围，Main 在依赖步骤前按主体、目标、通道和动作核对现有授权及有效期。范围变化时重核，未就绪只暂停相关操作。

| 资源与层级 | 执行角色、通道与最小用途 | 来源、核验依据及缺口 |
|---|---|---|
| MGA 本地 · 工具与项目 | 当时 Implementation 经 Codex 和本地 Git 读写指定任务树、定向检查和提交 | MGA 授权与提交 `059cc08` 只证明当时范围。沿用受控本地提交配置，提交署名不证明远端认证。 |
| Marketplace · GitHub 仓库 | Main 通过 Git 读取引用，通过 GitHub API 核对仓库状态。按任务授权办理 Issue、推送与 PR | [MGA 计划 1.01–1.02](../plans/MGA-marketplace-governance-alignment/PLAN.md)记录了基线读取和 #307 建单。回执仅证明当时相应操作。后续读写、合并及规则管理逐项核对实际权限与授权。复用授权方保管的既有连接，不为核权试写。 |
| GitHub Actions · 工作流与作业 | 作业使用平台签发的 `GITHUB_TOKEN`，按 [CI](../.github/workflows/ci.yml) 和[发行配置](../.github/workflows/release.yml)分别核读取、取消运行及发行写入范围 | Main 核对配置与历史执行记录。历史 CI 和发行回执仅对应原候选。新候选按实际作业核验权限和结果，调度或发行须另核授权。 |

秘密只留在受控来源。当前无需新增本地凭证文件。[忽略规则](../.gitignore)覆盖各层 `.env*`、原秘密配置及其后缀备份。每个工作树独立核对忽略来源、索引与暂存范围。已跟踪或疑似敏感时停止相关提交和传播，交 Owner 处置，不展示、读取、转储或摘要秘密值，不自行清索引或改写历史。仅在确需并确认无值后例外跟踪具体模板。

## 项目本地配置

[CI 性能基线](../config/ci-performance-baseline.json)随 Git 维护，[基准测试](../scripts/benchmark-ci-performance.mjs)和[诊断脚本](../scripts/diagnose-ci-git.mjs)从所在工作树读取。未查到必须跨树共享的新项目配置，不建根、不复制配置。宿主工具、共用证书及系统信任留原责任方。秘密只登记无值引用。

将来确有消费者时，按[项目本地配置规则](https://github.com/MJ-AgentLab/spe-framework/blob/7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b/standards/documentation/local-assets.md#项目本地配置)核准项目专属非敏感来源，优先保留合格旧位置和手写指针。记录用途、责任、环境、别名、启动入口及复验方法。位置、消费者或权限变化即重核，保留原绑定作为恢复依据。

1. 逐树核 Git 登记、实际根、管理区和公共目录。核查父目录与文件权限、名义路径、链接解析结果和多名称文件的归属。配置根与各工作树、Git 管理区、EAC 及待回收区相互隔离。越界、冲突或权限不明时保留原状，停相关动作。EAC 决定不授予配置、改权或迁移许可。
2. 沿真实启动入口显式引用同一来源，逐树核对实际打开的文件身份，仅内容相同不算复用。不得依工作目录或分支猜路径。工具确需树内文件时先核每棵树的忽略来源、索引、暂存及个人变体与备份。
3. 用无值合成材料分别核对缺引用、路径不存在、文件无效和越界。必需配置逐项报错，不回退到副本或系统信任。获准回收任务树前后，在保留树独立复验。改动后复跑受影响的原检查。

## 本地工程资产

2026-12-28，Owner 在 MGA 3.02 选定 Local，根别名 `MGA-LOCAL`。配置来源为本机受控的项目记录，由 Main 负责复核。Owner 已就本项目的父级替换风险单独作出决定，授权仅限当时核定根的一份非敏感文件清单样本。风险仍在，不延伸至其他材料、批次或项目。

每次使用前按 [Local 资产规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/local-assets.md)与 [EAC 规则](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/engineering-assets.md)逐项核定。

1. 对照独立记录和 Git 登记核实专属本地根，与所有工作树、Git 管理区、待回收区和其他项目相互隔离。排除链接、联接点、网络位置及路径歧义。
2. 分别核实根的身份、有效读写权限和父级删除、替换风险。权限未知、条件变化或超出明确授权时停止写入，优先另选合格位置。
3. 获准准备后复核实际边界与权限。按实测可用量和批准上限取小，扣除保留余量并受剩余配额限制。覆盖新增材料、清单、暂存及核验副本峰值后才能申请绑定。每批写前复核，未知或不足即停。

获准绑定后才可按批次封存。读回核对清单及材料，在原任务登记别名、相对回执和结果。历史证据原位保留，工作树清理授权不覆盖资产。

MGA 的单批许可和成功读回均不能升格为根级风险接受。新材料仅在确需写入时复核当前项目、实际根与父目录身份、有效权限、责任、用途、平台条件、残余风险及决定的范围和有效性。缺失或冲突即停写，优先建议安全位置。仅平台允许且负责人明确接受后才可沿用有风险的根。已有覆盖后续的有效决定且条件相同时可复用，条件变化重核受影响部分。风险接受不授予写权限。另按[工作批次规则](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#工作批次与同批证据)核环境、绑定、授权和预算。换根后旧证据仍从原位置读取。

## 验收与未决事项

Main 统筹并核收，Implementation 实施，Review 与 Validation 分别独立审查、验证。Owner 决定范围、重大风险和最终接受。工程候选、远端生效和最终接受分别记录。实时进度归各自主跟踪项。

- MGA 2.04 已完成无值登记与 Git 排除。3.02 已按单次授权准备并复核实根，[原任务 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) 的本地 Main 签件 `MGA/307/3.02` 定位原批次及回执。AC05 单份样本已用原工具读回确认，不公开私有定位或新增封存。
- 首次公开推送逐候选按[执行规范](rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#首次公开推送)独审并取 Owner 单独确认。权限与保护变更、关单、清理及删除分别核权。
- 每次调整范围、资源或验收条件，原位更新本页，链接决定和可恢复版本。既有失败、延期和未获批准的环节继续按原记录解释。
