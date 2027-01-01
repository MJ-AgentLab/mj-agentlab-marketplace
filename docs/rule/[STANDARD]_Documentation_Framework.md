---
type: standard
scope: marketplace
summary: "Canonical and working layers, reusable task documents, history and A6"
owner: marketplace-maintainers
created: 2026-10-09
updated: 2027-01-01
state: active
version: v3.7
layer: canonical
supersedes:
  - ../archive/[DEPRECATED]_[STANDARD]_Documentation_Framework_v2.0.md
---

# [STANDARD] Documentation framework

## Scope, layers and formats

MGA 依据 [SPE 文档管理标准](https://github.com/MJ-AgentLab/spe-framework/blob/35d49be572eda3f496e04ee84fb327c4c2b9c323/standards/documentation/README.md)接入项目正本和新任务格式。适用范围见 [PROJECT](../PROJECT.md)，决策与修订权见 [CONSTITUTION](../CONSTITUTION.md)。沿用[原任务分层 ADR](../adr/[ADR]_Task_Documentation_Layers_And_Delivery.md)中的分层、来源与证据要求。两种格式并行，不回填历史或改变保护、审批和发行机制。

| 维度 | 含义 | 判定 |
|---|---|---|
| `layer: canonical` | 按领域长期维护的唯一正本 | 草稿 SPEC 仍为 canonical，接受另由真实决定表明 |
| `layer: working` | 任务计划、接受基线、真实决定、实施事实 | REPORT 完成后仍为 working，对应决定和事实保持权威性 |
| `type` | 用途 | project、constitution、adr、guide、runbook、spec、standard、postmortem、intent、plan、report |
| `state` | 生命周期 | draft、active、deprecated、archived，不代替进度、批准或验证结果 |

docs 普通文档及原制任务文档必需 `type/scope/summary/owner/created/updated/state/version/layer` 九字段，使用合法 YAML。layer 只允许 canonical 或 working。目录约束用途，不能由目录、更新时间或文件名推定接受与否。

项目级正本固定为 `docs/PROJECT.md`、`docs/CONSTITUTION.md`，分别使用 project、constitution 类型及 canonical 层，彼此互链。根 README、AGENTS 和 docs/INDEX 直接链接两者。本仓两份项目正本首次接入时为 draft，现作为 active 入口维护。接受记录与实际生效范围另核。

领域正本保留于 docs/rule、adr、guide、runbook、spec、postmortem，使用 `[TAG]_<Topic>.md`；原制独立 intent 位于 docs/intent，按[INTENT 规范](./[STANDARD]_AI_Engineering_Intent.md)使用 `[INTENT]_INT-YYYY-NNN_Topic.md`、十字段（九公共字段加 intent-id）及 canonical。PLAN/REPORT 是过程用途。docs/INDEX.md 与 docs/intent/INDEX.md 为保留名导航，亦带九字段。跨任务公共台账、长期问题记录可在所属领域保留 working，必填非空 `purpose` 说明用途/维护范围并由 owner 负责；正式复盘按长期用途维护于 postmortem。不能把整个 docs 树自动判为 canonical。

根 README、CHANGELOG、CONTRIBUTING、GLOSSARY、AGENTS，SKILL.md、manifest、原始证据及冻结来源遵循各自格式，不追加普通九字段。SKILL.md 必须是严格 YAML。模板在 docs/_templates，创建时替换占位并明确分层。

## 选择任务入口

简单且一次交付的工作用 Issue 记录原意、成功条件、行动、验证、结果和必要决定。跨会话、多阶段或复杂工作先查既有身份。已有任务复用原路径和格式，后建 Issue 只追加关联，禁止另建第二目录。实时进度归主跟踪项。工作文档标明草稿、执行中或已完成，只有本计划覆盖条件和证据均满足才能标完成。

接收新需求或实质变更时，从 PROJECT 核对责任、实际消费者、使用条件与已有保障。在 Issue 或 INTENT 说明变化、排除项、影响、依赖、可核实的成功条件和证据。沿任务能找到交付版本与验证结果，沿成果能查回任务及接受依据。范围内的小修沿原记录接续。改变项目责任或能力边界时，由 Owner 审定后定向修订 PROJECT。

### 新工作

采用 [Work ID 模板](../_templates/TEMPLATE_WORK.md)，以 `plans/<Work-ID>-<slug>/` 为唯一目录。Work ID 从大写英文字母起始，后接大写字母或数字。短名为小写字母或数字组成的单词，以单个短横线分隔。全库核对 Work ID，换题或改名不释放身份。

- 本仓新复杂工作在目录根维护 `INTENT.md`、`DESIGN.md`、`PLAN.md`。三者属于 Working，使用 Markdown 正文，不另加原制 YAML 或 INDEX。每份有唯一一级标题，以 Work ID 起首，至少两个有内容的二级章节。首个二级标题前链接同一主跟踪项及同目录另外两份。沿用下文稳定 tracking URL 的范围。公开文档需隐去内部会话时，Work ID 文档也可统一链接同目录 PLAN.md 的“工作编号 进度”标题。例如 MPU 的标题为 `## MPU 进度`，链接为 `PLAN.md#mpu-进度`。编号须与目录一致，锚点须可解析。
- INTENT 作为任务入口，链接 PROJECT，可经根 README 到达。按[原意规范](./[STANDARD]_AI_Engineering_Intent.md)保留来源与接受版本。DESIGN 说明取舍、边界、风险及验收策略。PLAN 分阶段记录依赖、分工、验证、停止与收尾条件，注明适用版本及决定。已接受的输入原字节保留。
- 需要单独总结时才增加 `REPORT.md`，从 PLAN 链入并回链 PLAN，标明同一 Work ID 和跟踪项。采用 source-bindings.json 时由 PLAN 导航，来源校验与原制相同。证据与受限材料分别保管。
- `node scripts/document-harness.mjs` 检查两种任务格式、项目正本、本地相对链接及全量原制 INTENT。新格式支持单行 Markdown 内联链接与常规标题锚点。网络目标、需求忠实性、覆盖是否充分及真实接受由独立核验负责。`--file` 仍检查全集合。

### 原制任务接续

原制目录形如 `plans/<既有主任务编号>-<稳定主题>/` 或无编号的稳定主题。维持下列要求。

任务目录先建一个 INDEX 和恰好一份主 PLAN；出现实际结果后建立最多一份主 REPORT：

- 任务普通文档必填 `task`，精确等于目录 basename；`tracking` 是真实已知的本仓库 Issue/PR HTTPS URL，或稳定任务入口 `codex://threads/<UUID>` / `https://chatgpt.com/c/<UUID>`，同目录一致。尚无 Issue/PR 可直接使用实际任务入口，不为建目录强建 Issue，不编造身份；定位暂不可得时记录限制并补实际来源。
- INDEX 使用 `type: guide`、working；`plan` 为本目录主 PLAN 相对链接，REPORT 存在后填写 `report`，未产生则省略；`canonical` 数组至少链接一项适用 docs 正本。
- PLAN/REPORT 分别使用 `type: plan/report`、working 与 `[PLAN]_<Topic>.md` / `[REPORT]_<Topic>.md` 命名，由 INDEX 绑定。新会话、后续 PR、失败恢复及批次切换均复用。
- 使用具名来源清单时，INDEX 的 `sources` 指向 `./source-bindings.json`，正文提供入口。原件、快照及运行闭包各按实际用途检查。
- evidence/ 只保存必要脱敏证据和恢复信息，保留原格式；凭据、环境文件、受限备份进入各自受限存储。

INDEX 只导航，允许极短进展快照：阶段、关键缺口、下一操作/责任人、日期与主 Issue 具体来源；过期或冲突时以 Issue 为准。目标/范围/验收链接正本或接受来源，不复制完整需求、技术规范和进度表。任务完成本身不触发搬迁或删除，后续恢复复用原目录。

## Main documents and acceptance history

PLAN 保存范围/非目标、原意/接受来源、完整接受基线、顺序/依赖、验证安排、风险/恢复、真实决定和待同步 canonical。REPORT 保存实施事实、逐项验证、独立合成验收、失败恢复、缺口/延期、交付及 Owner 接受依据。

涉及新需求或原意实质修订时先按[INTENT 规范](./[STANDARD]_AI_Engineering_Intent.md)选唯一独立正本或 Issue 原意区，PLAN 链接接受基线并逐项映射工程覆盖；REPORT 分别报告工程交付和原意达成。完整历史接受快照按 source-bindings 恢复，不登记为第二正本；正式 INTENT 退役/归档保留唯一身份。小任务不因此强制新增文件或访谈。

准入评估、过程评估、任务决定、接受基线优先作为主文档有界章节；独立维护/评审/访问隔离需要时才拆分并从入口链接。长期技术决定由 ADR 维护。确认、失败、恢复、重跑和批次追加条目，复用两份主文档。

接受基线绑定当时完整内容、版本或可恢复快照，保留来源、实际时间、适用范围及后继关系。Owner 明确批准在范围内生效，Agent 继续已授权工作，同一项交付完成前同步受影响 canonical；未同步项列为缺口。仅 PLAN 较新不足以改变合同。

原始输入、真实接受、实施事实、验证结果分别追溯。验证绑定实际内容、SHA/tree/资源版本，记录方法、环境、输入/动作/输出和未覆盖项；哈希不单独替代可恢复原件。失败、拒绝、超时、中断和重跑分别保留，勘误追加，不覆盖 FAIL。Git 历史来源、封存评审 plan.json、运行闭包保持各自语义，不因名称相似重绑定。

## Source bindings and incremental adoption

可选 source-bindings.json 使用 `schemaVersion: 1`、当前 task 和 sources；每项有唯一 id、kind、path、sha256、purpose、scope。git 项另有完整 commit，绑定固定 commit:path，可带 snapshot；snapshot 项 path 在本任务 evidence/sources/，另用 original 留原定位。快照必须普通文件且保持原字节，禁止链接/越界。有原 Git 对象及快照时均核对；缺本地对象时用同哈希受控快照恢复。具名来源逐项检查内容与用途。

旧文档由[兼容清单](../_meta/document-layer-compatibility.json)逐项列明，绑定原 sourceCommit、path/sha256/gitBlob，仅兼容原内容及确定性 CRLF checkout 表示。普通领域文档新增或实质修订须接入九字段；审定用途、维护 owner 及 layer 后，显式 layer 走当前严格校验，不再使用原项兼容；清单保留其历史来源登记，无须逐次删除条目或修改固定摘要。缺 layer 不推定 canonical，也不构成第三 layer。

混合 RUNBOOK 先用入口定位章节，按有界范围迁移，不强制整份分类或批量重排。兼容通过不代表改造全部完成。Communication 原计划与 provenance 现由[任务入口](../../plans/222-communication-kit/INDEX.md)导航，固定 Git 身份和同字节快照保留；根 plan/ 路径及其当前兼容已撤除，不再新增旧路径 alias、回退或豁免。冻结 HTML 来源和其他历史兼容范围保持，不把来源记录中的历史字符串当作当前依赖。

### 按能力维护采用依据

[PROJECT 的能力采用清单](../PROJECT.md#能力采用清单)是唯一登记。初核与差异预览留在原任务。按稳定能力名区分正式目标与现行来源，记录仓库、完整提交和有据可查的版本，列明消费者、实际入口、裁剪、依赖、状态、限制及可取回的同版审验与接受依据。自有实现按本仓来源记录。没有已验值的只列计划或待核缺口，不能从插件安装、预览、单次试用或关单推定采用。

接续先核原件。来源、范围和适用条件均未变且验证仍覆盖时直接复用。配置、消费者、权限或风险变化时，即使版本相同也复核受影响项。提交生成后在原任务绑定准确候选，独立审查和验收通过、Main 核收、Owner 接受后才按项更新生效值，合入后核对实际提交。未验或失败保留旧值与待办，实际受损则明确不可用范围和恢复点。

[MPA](../../plans/MPA-engineering-adoption/INTENT.md) 仅为新材料约定适用条件，现役正本按差异原位校准，历史零迁移。旧任务、独立原意、冻结来源及已封存证据沿原路径、原回执和对应版本工具取回，不补造批次、重封或回填。活动依赖无法取回时先核来源、权限与指针，能修指针就只修指针。仍不可读时停用受影响项，记录影响与恢复依据。迁移另核授权。

## Historical preservation

替换/退役前先保存历史正文、版本和来源，归档放 docs/archive 扁平目录；只修复移动造成的链接，已删除资源指向精确历史 Git 提交。保留旧 CHANGELOG 披露和发布资产。归档含 archived、replaced-by 与 banner，后继用 supersedes 建立关系；无后继说明原因。历史 ADR 可留原路径并说明范围。

[来源账本](../archive/history-sources.json)保存 sourceCommit、原始 Git blob 字节 SHA-256，新记录同时保存 sourceBlob。展示归档不冒充原始 blob，原件从固定提交恢复。旧 [v2.0](../archive/[DEPRECATED]_[STANDARD]_Documentation_Framework_v2.0.md) 和 [v1.9](../archive/[DEPRECATED]_[STANDARD]_Documentation_Framework_v1.9.md) 保留历史范围。

## §2.7 A6 synchronization

根 AGENTS.md 是摘要、执行原则及按需读取规范入口。PR 触及 scripts/check-a6.mjs 的 isA6Trigger 所定义路径时，同 PR 更新相关摘要/指针；运行版本/技能清单以权威文件为准。触发覆盖 STANDARD、VERSION、市场索引、manifest、公开技能/UI、.agents/skills 和发布关键脚本，过渡旧路径继续检测退役/删除。

### 首读与临时指令退出

从实际生效的根 [AGENTS](../../AGENTS.md) 逐项复读项目与宪法、索引、工作记录、已采用的工程资产入口、规范与技能。第五类直达 PROJECT 内同一清单，再核执行入口和检查器。保留手写约定及各目录、对象的有效限制，权限另据真实授权。资产仅给安全引用。

一次性安排留在原任务。确需首读时，在适用层级简记对象、范围、有效条件或期限、原依据及退出条件。接手、变更与收尾回查原决定和证据。撤回、到期、取消或越界即停相应动作，依据缺失或冲突则暂停并保留待核指引。确认条件已结束、原证据可读且无在途依赖，才移除失效指令或改成中性指针。有依赖时保留必要指路和仍有效的限制，标明停用部分。不得按 Work ID 或关单状态批量删除。

## §4.3.1 A6 / Check

根 AGENTS.md 的 A/M 算同步，D/T 不算；三点 diff、NUL 路径解析与 shell:false 保持。检查器来自目标 base，PR 不自选。无实质同步时，title 的 [skip a6] 与当前 head SHA 非作者 OWNER/MEMBER/COLLABORATOR 最新 APPROVED review 同时成立，body 精确等于 A6 N/A confirmed。旧批准、撤销、作者自签或仅 token 不能开门；失败 fail closed。`A6 / Check` 是 main 的四项必需检查之一，在 main PR 与评审事件运行。平台人工批准数为 0，A6 例外仍须上述签核。缺少 base 检查器即失败，workflow YAML 仍来自 PR merge ref，独立审查是该层约束。

各批短期分支 PR 均保留内容检查与 A6 同步，合并按[执行规范](./[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)与实际保护执行。

## Links, index and acceptance

使用标准 Markdown 相对链接并验证目标；历史引用指向归档或固定 Git 来源。新增/归档/替代同步 docs/INDEX；任务材料由任务 INTENT 或原制 INDEX 导航，不把每批证据平铺公共索引。校验覆盖 docs/plans 元数据、归属、主文档关系、兼容清单和链接；隔离镜像/资源定位检查完整依赖。文件校验不代替资源闭包、具名来源、实际阅读/交接验收。失败、缺证、未检查、延期分别记录。
