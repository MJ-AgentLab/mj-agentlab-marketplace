---
type: standard
scope: marketplace
summary: "Agent execution, owner decisions and marketplace workflow"
owner: marketplace-maintainers
created: 2026-10-09
updated: 2026-12-29
state: active
version: v3.4
layer: canonical
supersedes:
  - ../archive/[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v2.1.md
---

# [STANDARD] AI engineering execution

## §3 Execution and owner decisions

按[任务文档与交付 ADR](../adr/[ADR]_Task_Documentation_Layers_And_Delivery.md)落实七原则：

| 原则 | 要求 |
|---|---|
| Agent 执行，Owner 决策 | Agent 承担修改、环境、构建、测试、隔离安装、提交、推送、PR 和授权合并等技术操作。Owner 补必要信息、作实质决定与授权，默认从成品结果验收，不参与常规构建过程审查。 |
| 独立合成验收 | Agent 模拟相关角色，独立核验功能/工程质量并提供可复现运行证据，无须真人参与模拟。合成验收、独立 Agent 审查、适用的专项签核及 Owner 最终接受分别记录。 |
| 严格窗口，分段交付 | 明确提交才算答复；未提交、默认、推荐、预选、沉默、超时、关闭/消失不算回答。非核心缺失延期对应入口，核心通过自身验收可先交付；延期列影响、责任与恢复条件，不视为通过。 |
| 集中授权，条件复用 | 明确范围可集中授权；目标、对象、环境、权限、风险边界未实质变化时复用，越界重授权。常规排程、修复、阶段切换及重跑由 Agent 执行。 |
| 可执行约束，证据驱动 | Harness 自动执行必要门禁；Agent 自主验证、诊断、修复，证据可复现可追溯。不足不称通过，修复不静默放宽冻结判准。 |
| 风险隔离，可控恢复 | 自主执行止于技术权限边界；不可逆操作满足专门控制；发布变更具备适配风险的观测信号、停止条件、责任和恢复能力。 |
| 单 Epic、单活动主 PR | 分批交付复用任务目录，每批从最新 main 派生短期分支，直接向 main 提 PR，逐批核验。 |

Owner 决策时给 2–3 个明确选项、影响和有理由的推荐，必须等待的决定保持待答。已决定不重复询问，推荐不视为批准，不要求 Owner 复制命令。原生持续显示须实证；文字重述/pending 不算窗口通过，宿主不满足则延期对应入口。

目标、对象、环境、权限或风险边界实质变化，必要外部身份缺失，或不可逆/发布动作尚无必要专门控制与授权时，暂停依赖部分并请求最小必要参与，继续独立工作。测试失败先自主诊断修复；集中授权不扩展技术权限，合成角色不能替代保护批准。

## Workflow

Intake → Repo Scan → Plan → ADR → Author → Compliance → Dogfood → Self-review → Commit/Push/PR → Review/Merge → Post-merge。使用独立 worktree，保持其他工作区干净；阶段技能在 .agents/skills，工具受限时用可用能力完成并保留限制。

先读 [PROJECT](../PROJECT.md) 和 [CONSTITUTION](../CONSTITUTION.md) 的适用状态。按[文档框架](./[STANDARD]_Documentation_Framework.md)复用稳定目录。新复杂工作从 INTENT 查原意和接受版本，沿 DESIGN、PLAN 查取舍、实施与验证，按需另读 REPORT。原制从 INDEX 找主 PLAN、REPORT 和独立 INTENT。简单工作沿 Issue。实际决定保留时间、范围、来源及待同步正本，交付前回写已接受的长期结论。

首次公开推送、合并、仓库设置、保护变更、正式发行、关单和删除分别核实授权。操作前复核实际权限和生效规则，历史豁免不得沿用。

## Epic and pull requests

[#308](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/pull/308) 已合入。MGA 5.03 后，main 是唯一集成主线。两条 Ruleset 均为 `active`，均无豁免。

- **main · #14008213**　必须通过 PR，与最新 main 严格同步，解决全部审查讨论。平台要求的人工批准数为 0。只允许 Merge commit，禁止强推和删除。
- **必需检查**　逐项核实 `Validate Structure`、`Baseline compat (ubuntu-latest)`、`Baseline compat (windows-latest)`、`A6 / Check` 均通过，来源均为 `github-actions`（App ID `15368`）。
- **develop · #14008221**　原位只读，停留在 `74c8e4e0524f1191af3fb4c05c253f99dec875b4`。禁止更新、删除和非快进。保留历史及链接，不再用于集成，不合回、不预升。

需要拆分的任务由 Epic 维护接受范围、进度、批次、责任/下一操作、延期和关闭条件。每批从核实的 origin/main 派生独立短期分支，默认 feature/<Issue>-<slug>，按[贡献指南](../../CONTRIBUTING.md)直接向 main 提 PR。同一 Epic 同时最多一个活动主 PR。小任务沿 Issue 即可。旧 HTML 等阶段合同及当时拓扑原样保留。

首推前由 Owner 确认精确 SHA、目标和公开内容。先核权限、实际 Rulesets、检查覆盖与版本差异。分支 push 按本次成功抓取的 main 与推送 SHA 检查，PR 按事件 base/head 判断新增提交，实际合并树执行结构与版本检查。基准缺失即停。普通任务不得带入预升，VERSION 变化按发布操作办理。

### 个人项目合并条件

本仓普通 PR 和获明确发行授权的正式版本 PR 共用以下门禁。平台人工批准数为 0，仓库不另设常规真人非作者批准。独立审验不能冒充 GitHub 批准。更强的实际保护、专项签核和仍有效的专门约定必须满足，旧批次保留当时要求及实际缺口。

1. **核定候选。** 确认目标为 main、PR 非草稿、与最新 main 严格同步且无冲突。固定 base SHA、head SHA 和候选合并树的 tree SHA。解决全部审查线程，确认没有阻断意见。
2. **核定审验。** 未参与实施的 Review 和 Validation 分别对同一组 SHA 独立开展技术审查和成品验收。两者均通过，Main 核对范围、Harness、A6、验收证据和未覆盖项后才可签回。触发 A6 时实质同步根 AGENTS.md。[A6 例外](./[STANDARD]_Documentation_Framework.md)仍须当前 head 的合格非作者专项签核，禁止用无关摘要规避。
3. **核定授权。** 确认 Owner 明确委托合并，覆盖该 PR、准确候选和执行方式。普通低风险工作可在原授权边界内复用。发行另按[验证与发布](#verification-and-release)核准。未获关单委托时只用 `Refs`，确认 PR 关联、正文及提交信息不会自动关单。
4. **核定合入。** 四项必需检查均须来自上述指定来源并在本次 PR 候选上实际成功。核对事件、基准、提交、工作流和最新有效运行，排除同名 push 结果、旧运行和重复结果歧义。缺失、失败、取消、跳过、neutral 或未知均不算通过。只允许 Merge commit，禁止绕过。

### Native auto-merge

按 [GitHub 原生自动合并说明](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request)和 [GraphQL PR 接口](https://docs.github.com/en/graphql/reference/pulls)区分登记、等待和实际合入。

- **仓库设置。** 先读 `allow_auto_merge`。关闭时须经 Owner 单独批准才可设为 `true`。读回该值，核对规则集与四项检查未变。该设置只开放能力，每个 PR 另核委托，不批量开启。
- **登记前。** 上述非 CI 条件须全部满足。核实四项检查的指定来源与候选覆盖，每项均已成功或确实排队、运行中，且至少一项仍在等待，无失败。不得人为制造 pending。确认等待期间有条件防止未审候选、失效授权或不合格检查触发合入。[平台保护](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging)可能接受 skipped 或 neutral，单靠轮询或事后撤回无法保证安全。无法确保准确候选和四项实际成功时 HOLD。
- **仅登记指定 PR。** 调用前重读候选和门禁，保存四项检查的运行标识、状态和时间，确认有写权限且没有既存请求。用 `enablePullRequestAutoMerge(input: {pullRequestId: $id, expectedHeadOid: $head, mergeMethod: MERGE})`，传入该 PR 节点 ID 和已签回的完整 head，不扩至堆叠 PR。保存返回与时间，读回 PR 状态、base/head、合并树和 `autoMergeRequest { enabledBy { login } enabledAt mergeMethod }`。响应不明时先读回，禁止盲重试。等待中持续核对候选和检查。
- **撤回与复核。** `expectedHeadOid` 只校验请求时的 head，不锁定未来 head、base 或合并树。不能假定 GitHub 会在每次推送后撤回。需变更已登记的 PR 时，先用 `disablePullRequestAutoMerge(input: {pullRequestId: $id})` 撤回，读回 PR 仍开放且 `autoMergeRequest` 为空后才能更新。候选漂移、检查异常、出现新阻断意见、保护或授权变化时立即暂停，撤回仍在等待的请求，重核实际状态。撤回失败或结果未知时报告 Main 并停手。候选变化须重验受影响范围，重新确认同一候选的独立审验通过、Main 签回及适用授权。
- **结果取证。** 已全绿时不再登记，不制造等待。若调用期间检查转绿，按请求回执、平台事件及实际合入记录区分原生等待、原生即时合入与普通合并。已合并状态、手动合并或 `gh pr merge --auto` 的即时结果本身均不能证明原生自动合并。普通 Agent 合并须有相应委托并在执行前复核全部门禁。要求原生实证时，缺证、接口不可用或条件不明均为 HOLD，不得改用普通合并。

合入后核对实际 merge SHA、父提交和 tree 与签回候选的对应关系，复查四项成功及有效保护，复验受影响范围。发现意外合入或不一致就保留证据、停止后续操作并上报。延期留原 Epic，后续批次复用目录并分别绑定接受与验证。

## Verification and release

Agent 从实际候选执行相关角色的独立合成验收，记录角色、判准、执行身份、来源版本、输入/动作/输出和结论；可用独立 Agent 与隔离环境。管理阅读、产品边界、开发运维交接的模拟仅覆盖模拟范围，不冒充真人或 Owner 接受。

结构、资源闭包/具名来源、安装发现、模型行为、实际客户端/原生窗口、现实效果、独立审验、适用的专项签核及 Owner 接受分别登记。文件通过不代替完整资源，安装不代替行为，模拟不代替要求实证的客户端条件。失败、拒绝、超时、中断、未执行与重跑保留各自版本/原始证据。

核心交付、原计划完成、发布和 Owner 最终接受分别判断。非核心延期满足范围/风险边界，列入口、影响、责任、恢复条件及剩余接受义务，不删除判准包装完成。正式版本 PR 须在登记或合入前取得 Owner 对发行版本与范围的明确授权，完成当前适用验收并落实恢复条件。合入遵循[个人项目合并条件](#个人项目合并条件)。按[发布操作](../runbook/[RUNBOOK]_Release_Operations.md)核对 tag/Release 与安装；发布前明确适配风险的观测信号、责任人、停止/升级条件、已知良好版本及回退/前向修复路径。恢复保留发布历史与资产，按专门控制执行。

## History

旧 [v2.1](../archive/[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v2.1.md) 和 [v1.5](../archive/[DEPRECATED]_[STANDARD]_AI_Engineering_Execution_HITL_Prompt_v1.5.md) 保留原范围/来源。旧“不维护 plans”等有限替代见新 ADR；版本政策和插件冻结合同继续在其适用范围有效。
