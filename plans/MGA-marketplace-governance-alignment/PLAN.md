> **MGA · V0.2 执行中**　[主任务 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) · [原意与审定记录](INTENT.md) · [方案和验收条件](DESIGN.md)
>
> 当前放行范围为 1.01–1.03。下方先列 Main 的阶段一签件，随后完整保留审定计划。原稿中的文件名 MGA-DESIGN-V0.2.md 对应同目录 DESIGN.md。

## 1.01　立项登记

2026-12-28（UTC+8）核实 SPC #44 已完成，四个角色均在同一项目。Owner 授权本周期内部通信，I、R、V 逐一回签后建单。17:48:22 GitHub 创建唯一主任务 #307。本地 `feature/307-marketplace-governance-alignment` 以远端 main 的固定提交建分支，在项目容器同名相对路径建立独立工作树。仅为新树设置工作树级 Git 配置，复用 `.bare`，无远端任务分支。

## 1.02　基线与保全

实查窗口为 17:47–17:50。GitHub API、Git 远端引用及本地对象相互核对，比较端点固定如下。

| 对象 | 实测 | 处理 |
|---|---|---|
| [main](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/8a0b39460424adafaf9c1cc8c8c72bb53fc11529) | `8a0b39460424adafaf9c1cc8c8c72bb53fc11529`，tree `1180906177a1377020dd4bc96eec14939403a356`，VERSION 8.3.5 | 公开默认分支，#304 导航维护。相对发行标签仅 9 份文档变化 |
| [develop](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/compare/8a0b39460424adafaf9c1cc8c8c72bb53fc11529...74c8e4e0524f1191af3fb4c05c253f99dec875b4) | `74c8e4e0524f1191af3fb4c05c253f99dec875b4`，领先 4、落后 0。#305 同步及 #306 预升，独有提交 482752b、22c899f、c3e471a、74c8e4e | AGENTS.md、README.md、VERSION 各替换一行。只记录 8.3.6 意图，禁止整体合入 |
| [v8.3.5](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.3.5) | `8e90f560839eefd733ff47a9c7bb807c55b9387d`，Release 419327118，2026-10-21 08:41:31 UTC，附件 0 | [最近一次发行运行](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/actions/runs/39570799699) 为该 SHA 的 push，成功。无 8.3.6 标签或发行 |
| 远端事项 | 建单前开放 PR 0、Issue 13，建单后开放 Issue 14 | 保留 #298、#274、#269、#263、#239、#222、#215、#209、#139、#138、#113、#112、#67，不据开放状态推定正在开发 |

### 库存核对方法

通过仓库 REST 端点分页列出全部记录，每条按下表字段以制表符相连。按整行 ordinal 升序排列，以 LF 连接、末尾无换行，取 UTF-8 SHA-256。供交付时检出变动，出现差异再查具体对象与归属。

| 端点 | 字段 | 数量 | SHA-256 |
|---|---|---:|---|
| branches | name、commit.sha | 48 | `FFA639E4F8EF4C9E053170037144316CDA88E0CAE096CC687FC9AFFC97BCBF67` |
| tags | name、commit.sha | 50 | `3E51EA957897A1E43404D39938A1BBB363AADB956A1E220C52FD59E57D0DA0E8` |
| releases | tag_name、id、draft、prerelease、published_at、附件数（布尔值小写） | 48 | `8F4B8A4B988BF8104DC299DBE21CE84B9DECB604DA8322C94C3E4F0594D2798C` |

### 本地工作树

建树前 80 个本地分支、11 棵工作树，9 棵干净。仅抓取 main、develop 至对应远端跟踪引用，无 prune。旧本地 main 在 2f8c685017，落后 734；旧 develop 在 1503563f77，刷新后落后 11。两者均未移动。新树直接从已抓取的 main 建立，未使用旧分支作为起点。

- develop 未跟踪的 `HTML-Learning-Artifact-Plugin-Implementation-Plan.md` 经无过滤字节散列得到 Git blob `cab2366a8ef2ea19337c95402dfb32d7d906bb24`。两远端分支的 `plans/274-html-learning-artifact/evidence/sources/` 下同名文件及 `postmerge/a283/scope/inputs/09-` 加同名文件共四处引用完全一致。本次隔离建树无需处置，原件留在原处。未来若确需同步该树，操作前重验。
- Copilot 工作树有一份已修改的 #274 历史性能证据 `perf-65248-d247f26f-a436-4eee-9c7a-e1d6fdb97c61.ndjson`。保留原工作树和所有其他本地成果。没有 reset、清理或退役。

### 保护、CI 与发行

两套 Ruleset 均 active，要求 PR、merge commit、严格必需检查、1 人批准、末次推送批准、过期批准失效、解决讨论，禁止删除及非快进。均存在 RepositoryRole 5 的 always 豁免，本工作未使用。

| 规则 | 强制检查 | 额外要求 |
|---|---|---|
| protect-main 14008213 | Validate Structure | 要求 Code Owner，保护创建 |
| protect-develop 14008221 | Validate Structure、A6 / Check | 未要求 Code Owner |

[PR #304](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/304) 的 9840fdaf 和 [PR #306](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/306) 的 c3e471a1 均有 Validate Structure 与 A6 成功记录。前者检查 ID 为 119134266328、119134266856，后者为 119597517839、119603198566。它们只说明历史执行，不能证明 MGA 门禁或零人工审批已生效。

- main 版本库有 8 份工作流。Actions API 登记 10 项，额外两项为 diagnose-post306、issue-245-pr4-probe-sentinel，均未出现在 main 文件树。codex-canary 和 verify-develop-prebumped 为 disabled_inactivity，其余登记项 active。实查时运行中 0。不得把登记状态当作已执行证据。
- [ci.yml](../../.github/workflows/ci.yml) 包含 feature 推送及 main、develop、codex 目标 PR。PR 比较事件基准，推送仍取 origin/develop。需联查去重、取消、提交校验、评论提示。保留结构校验、双平台测试、真实 Python、Codex 0.147.0 基线及原有自然 CI。A6 读取基线检查器，main 上运行与 Ruleset 强制是两个事实。
- ci-performance 仅限特定 develop 标签事件。verify-develop-prebumped 监听 develop 特定路径、定时与手动事件，未列入必需检查。comment-on-pr 与 readme-badge-suggest 中区分有效提示和历史注释。
- [release.yml](../../.github/workflows/release.yml) 监听 main push 且路径包含 VERSION，另可 workflow_dispatch 指定 release_sha。保持 VERSION blob `74d1f38c2421fb6221a42a7c7ec68d1268de81fe` 和 README 8.3.5 标识，禁止手动调度、建标或把预升带入主线。候选及集成前后重查实际比较范围、发行运行及标签。

### AC04 形式起点

v8.3.5、main、develop 的 plugins 树均为 `62244e3bcc3adc62fde3b1b8c0f17ebfcea757e3`，涵盖 91 个文件。main 和标签的 [注册清单](../../.agents/plugins/marketplace.json) blob 均为 `43f083c3678b6da99e66f64ad8a888b7125f153e`。按包内 plugin.json 和相对路径清点如下。

| 插件 | 版本 | skills 下含 SKILL.md 的子目录 |
|---|---|---|
| communication-kit | 0.1.1 | communicate |
| diagram-kit | 0.3.1 | arch-diagram |
| explain-kit | 0.1.1 | concept、glossary |
| html-guide-kit | 0.1.40 | guide、site |
| learning-evidence-kit | 0.1.0 | learning-record-check、pop-quiz |

工程专用 `.agents/skills` 另有 20 项，基准树 `446ab3c9b9fe4ef60d30fb0a1fd2f5e6adcad55d`。候选逐路径、模式和 blob 对比，工程流程技能若需调整单列说明。未运行插件功能或安装测试。

## 1.03　分类与最小接续范围

| 类别 | 基线与判定 | 后续处理 |
|---|---|---|
| 现行正本 | README、AGENTS、CONTRIBUTING、docs/INDEX 及 rule、guide、spec、adr、runbook、intent 按生效状态和调用关系判定。缺 docs/PROJECT.md、docs/CONSTITUTION.md | 2.01 先明确唯一导航与权限边界，核文档框架、INTENT 规范、工程执行规范与模板。保留品牌、版本、manifest 和发布契约 |
| 已完结工作 | #217、#257 均 closed/completed，原目录分别为 217-html-guide-kit、257-task-documentation | 2.02 优先原路径历史索引，抽核计划、结论、证据及旧链接。保留既有缺口 |
| 待接续工作 | #222、#263、#269、#274 仍开放，保留四个原目录内 INDEX、PLAN、REPORT 和来源。其余开放事项仍以原 Issue 为入口 | 不整批归档，先核所涉条款、分支和实际活动，逐项确认接续范围 |
| 代码和流程 | 文档检查由 scripts/document-harness.mjs、intent-harness.mjs 承担。另有 check-prebump、clone-bare、install-hooks、safe-bulk-cleanup、两份 validate-commits 及 7 个工程 Skill 命中 develop | 按生效逻辑、说明或历史样本分类，联查对应测试、模板与分支默认值。保留旧分支清理防护。2.03 才处理 CI 与发行逻辑 |
| 证据和资产 | docs/archive、docs/runbook/evidence、各 plans 的冻结资料与 source-bindings 原位保留。现有忽略规则只列特定插件 .env 和指定秘密配置模式 | 2.04 仅做无值凭证引用和必要忽略。裸仓容器的候选根为同级 `_engineering-assets/`，当前不存在。另核所有工作树、父目录替换风险、权限、容量及授权后才准备和绑定 |

**文档基线实测**　复用现有 develop 工作树内与 main 内容相同的 document-harness.mjs、intent-harness.mjs、frozen-evidence-resources.mjs 及已安装依赖，以本任务工作树为检查根。加入三正本前识别 85 份，零错误。加入后退出码 1，三份各报缺少 YAML 前置信息，任务目录另报缺 INDEX 和可识别的主 PLAN，共 4 项。目录大小写与类型限制另由源码确认。阶段一保留这些差异，未修改门禁，当前不可作为合并候选。

**下一最小范围**　只建议先放行 2.01 的文档接入。现有检查器要求小写任务目录、INDEX、主 PLAN 及旧元数据，独立 INTENT 位于 docs/intent。用本任务三正本作为新格式正例，既有六目录与三份历史 INTENT 作回归，缺文件、错误引用及重复身份需能拒绝。同步必要的入口、模板、检查器及定向测试，保留完整旧集合约束。此步不移动旧资料，不改分支、CI、发行或资产绑定。

---

# MGA｜Marketplace 工程治理对齐实施计划 V0.2
日期：2026-12-28；状态：待审定；对应 MGA-DESIGN-V0.2.md。依赖 SPC 正式收尾完成，SPD 待 MGA 完成。Issue 不预估，创建后使用实际编号。执行采用现有个人公开 Marketplace 工程，按已审定 SPE 规范和最小必要原则。

## 1. 组织与授权
Main（工程总控）一次性协调；Implementation（治理适配）一条实施主线，涉及相同 CI/发行边界避免多人交叉修改；Review 独立工程审查；Validation 独立复验。四个在现有 MJ AgentLab Marketplace Codex 项目下新建 Full Access、一次正常人工初始化及生命周期通信授权，Dot 核名、权限、执行速度；不可读作实际权限授予。Main 日常执行可按工作级授权自主推进；首次公开推送、主线规则迁移与最终收尾按实际适用授权，禁止提前发版。原历史会话不自动继续或归档。各阶段签回实际证据，遇设计范围变化才重新人工审定；速度按 Owner 决定。

## 2. 阶段与事项
| 阶段 | 事项号 | 执行事项 | 退出条件 |
|---|---|---|---|
| 一 立项和真实基线 | 1.01 | SPC 正式收尾确认，核现有 Codex 项目/仓库/裸仓工作树，建立唯一 MGA Issue、短期 feature 分支及 INTENT/DESIGN/PLAN | Owner 审定验收清单后，真实编号和三正本 |
| | 1.02 | 重新核远端 main/develop/compare、tags/Release、Rulesets、CI、open PR/Issue；实际本地改动与远端同名历史文件比对；先取最新远端安全同步，不将本地重复文档纳入 | 精确基线与差异清单 AC01；不盲目 reset/删除未识别改动 |
| | 1.03 | 定稿 Canonical 现行、Working 在途/历史、代码与脚本、产品规则、已有证据与资产分类；识别 develop 预升与真实发布触发条件 | 最小迁移清单、发布不触发边界明确，不需逐项人工批准历史事实 |
| 二 最小治理适配 | 2.01 | 建 PROJECT、CONSTITUTION、AGENTS 唯一入口，更新现行文档规范、文件命名、必要索引 | 现行正本与导航一致 |
| | 2.02 | 将结束的 Working 材料原样归档至明确历史分区（优先原树/索引，不重复搬运，检查历史引用），活跃工作保持可续，新 MGA 本身演示增量规范 | 历史内容可核、链接通过 |
| | 2.03 | 建个人单 main 候选；改造真实 CI 分支条件、比较范围、prebump 依赖和发布触发；保留现行产品检查与版本/Tag；保持 8.3.5，不将 8.3.6 预升当正式发布 | 候选无意外版本变化，现有有效检查继续可运行 |
| | 2.04 | 按个人模式 SMG 无值登记、忽略、Local EAC 路径与实际容量/权限核定和最小封存准备 | 无秘密/非必要远端，真实 EAC 容量与绑定条件明确 |
| 三 集成回归 | 3.01 | 本地正反例验证 main 短期分支/门禁/发布不触发；只核与治理改动相关的既有校验，不额外运行插件功能、安装测试。正常 CI 原有效检查保留 | 调整范围通过，失败反例有效 |
| | 3.02 | 文档导航、Working 历史抽核、插件与 Skill 形式清单/路径/内容 Git 摘要对照、真实 EAC 封存及读回 | AC02、04、05 最小必要证据 |
| 四 独审独验 | 4.01 | Review 独立核范围、存量/增量、历史不被改写、单 main/发行兼容、未推送秘密和插件/Skill 形式差异 | 明确无阻断或最小修复复验 |
| | 4.02 | Validation 实际检查新治理规则、EAC、插件/Skill 清单与 Git 树形式一致性，核精确候选 SHA/tree，不重新验证插件功能 | AC01–05 候选独立签回，真实远端 AC03/06 待交付 |
| 五 单主线交付 | 5.01 | Main 精确候选、公开首推范围，按明确审批推 PR 与实际 CI；复核可合并性、保护、release 无实际触发 | 实际必需 check 通过、精确候选可合并 |
| | 5.02 | 保现有 main 通用保护，具名按个人 SPE 模式对齐 Ruleset；合格后按工作级授权合并 main，真实主线独立核验，确认无新正式 tag/Release | AC03/04 实际通过 |
| | 5.03 | 核旧 develop 未存独有成果、未依赖保护与发布后，撤除/退役 develop 机制（具体分支删除另具名确认，不重写历史）；更新导航和后续工作入口 | 无活动依赖仍留 develop，主线单一 |
| | 5.04 | 汇总 AC01–06、MGA 主线状态和 SPD 接续固定产品契约，确认 Marketplace 注册与既有安装不变 | Main 正式签件，SPD 尚不执行 |
| 六 复盘与收尾 | 6.01 | Dot 根据工作实际回执出工作级复盘报告：效率、质量、人工介入、策略变更、Agent 改进，仅可靠字段 | Owner 合并确认复盘/清理 |
| | 6.02 | 只清理本工作指定已合并分支/任务树/临时材料；保全正式证据、历史分支/标签、旧工作材料、正式安装；按会话治理退役、停止跟进 | 真实安全收尾；SPD 可另立工作启动 |

## 3. 关键切换控制
- 不直接把远端 develop 整体合入 main。以远端 main 为正式发行基线，独有 4 个提交的历史已核；未发布 8.3.6 只记录为后继版本意图，MGA 保 8.3.5。执行时重新核 SHA 与差异（若有变化先重分类）。不提前做 SPD 插件。
- 保真实已存在的保护和 release.yml；改造触发与比较逻辑时使用现有 workflow/测试，不新造平行发布机制。无实际规则生效证明前不撤 develop 保护；若需要实际删除 develop，另列具名范围、确认 commit 仍可追溯及没有 PR/流程依赖。
- 无开放 PR 的只读快照只是当前时点，执行前复核。如出现实际新增在途工作，保原路径/记录，完成后新制适配。用户授权仅清理已查证同一份本地重复 HTML 工作文档（远端已存在相同 blob）；其它未提交内容不碰。
- Gate 采用真实现有 CI 与独立审验（非强行要求外部人工 reviewer）；首次公开推送需明确准确内容；不做既有插件功能与实际安装复验；仅比对插件/Skill 文件路径、内容及清单，不新增 Harbor/Runner/Gitee。
- 验收口径见 DESIGN §5，必须人工确认后进入阶段一。正式生命周期内无实质变化静默，必要设计/授权/交接节点主动回报。验收不通过按实际差异必要修复，不能为追求绿灯降低产品保护或伪造成功。

## 4. 交付件
1. Repo 现行治理正本/必要规则和历史索引；单 main 真实 Ruleset/CI 证据。
2. 实际必要 Local EAC 登记与读回；轻量凭证引用规则；现有 Marketplace 产品工作流形式保留、变更的治理门禁实际有效。
3. Main、Review、Validation 交付签件（差异验收、无意外真实发行、主线复验）。
4. 工作级复盘和安全收尾；SPD 接续信息（正式 SPE 制品由 SPC 提供，MGA 不直接发布）。
