# Contributing

先核[项目范围](docs/PROJECT.md)、[决策责任](docs/CONSTITUTION.md)及[工程执行规范](docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。main 是唯一集成主线。远端 develop 已移除，保留历史和链接，不再接收 PR、回同步或预升。编辑、提交和对外操作各按实际授权执行。

## 向 main 交付

- 先运行 `git fetch origin refs/heads/main:refs/remotes/origin/main` 并核对 SHA。失败就停止依赖该基准的操作。从该提交创建独立工作树，默认 `feature/<Issue>-<slug>`，修复、文档和维护也可用 `fix/`、`docs/`、`chore/`，均带 Issue 编号和小写短横线描述。
- 用 `bash scripts/validate-commits.sh` 或 `pwsh ./scripts/validate-commits.ps1` 检查 `refs/remotes/origin/main..HEAD`。用 `node scripts/check-main-version.mjs <main完整SHA> <候选完整SHA>` 预检版本。普通任务不改 VERSION，不预升。
- 首次公开推送前，未参与实施者先对拟公开的提交、文件与说明做去标识独审，再由 Owner 单独确认精确 SHA、目标和披露范围。候选或披露范围变化时重新独审、重新确认。短期分支推送与目标为 main 的 PR 分别执行 CI。PR 使用事件 base/head 校验提交，在候选合并树做结构及版本检查。
- 普通 PR 和明确获准发行的版本 PR 均按[合并门禁](docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)办理。平台人工批准数为 0。同一 base/head/合并树须独立 Review 和 Validation 通过、Main 签回，并由 Owner 明确委托合并。严格同步最新 main、无冲突、讨论全部解决、无阻断意见、本次 PR 四项指定来源检查均成功后才可用 Merge commit 合入，禁止强推或绕过。未获关单委托仅用 `Refs`，排除自动关单关联。
- 仅普通、低风险、同范围工作可复用明确委托。按[受委托合并流程](docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#codex-受委托合并)，Codex 重读候选与门禁，绑定完整 head SHA 执行普通合并。漂移即停，响应不明先回读。合入后核对实际 SHA、双亲、树、main 历史及适用 CI。
- main 收到涉及 VERSION 的 push 可触发发布，显式调度也可发布。两条路径均须核对授权及[发布操作](docs/runbook/[RUNBOOK]_Release_Operations.md)。文档与普通代码 PR 不能代替发行决定。

[文档框架](docs/rule/[STANDARD]_Documentation_Framework.md)区分简单 Issue、新 Work ID 目录与既有任务。用 `node scripts/document-harness.mjs` 核对两套文档结构。

提交遵循 [提交规范](docs/rule/[STANDARD]_Commit_Message_Convention.md) 的 type(scope): summary，使用实际 Codex 协作者署名。发布历史提交保留，不改写旧版本记录。

验证 npm run validate、npm test、npm run check:baseline-tools、npm run smoke:codex 和实际客户端调用；Python 图表校验必须实际执行。触发 A6 时同步根 AGENTS.md，例外签核按文档框架办理。VERSION 与各 plugins/*/plugin.json 的根 version 分别为市场及插件版本权威，README badge 为派生。新插件边界及代理执行原则见 [Explain Kit ADR](docs/adr/[ADR]_Explain_Kit_Addition.md)与 [Communication Kit ADR](docs/adr/[ADR]_Communication_Kit_Addition.md)。新包版本不连带修改其他插件；正式发布仍需当前适用的完整客户端验收及明确发布授权，旧阶段调整见 [迁移 ADR](docs/adr/[ADR]_ChatGPT_Codex_Portable_Migration_And_LearnKit_Retirement.md)。

以下两段保留 Communication 筹备时的版本与验收边界，现行清单见 [README](README.md)。

Communication PR3 必须原子接入插件、注册、严格集合、冻结资源、图标及安装预期。候选五插件七技能、20 开发技能；pop-quiz / learning-record-check / guide / communicate 为四个显式入口，全量普通发现3/原生7，Communication 独装普通0/原生1。十三组合及 S01–S12 / C01–C18、双客户端基本可用性分别记实测结果；功能或真实客户端缺项保持 draft，静态检查、离线回放和模型自评不替代实际交互。源码目录用于来源追溯，安装运行使用包内三份冻结摘要及哈希。

[Epic #222](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222) 的各阶段使用 Refs。Owner 已选择 Learning 先8.2.0、Communication 随后独立 minor（预计8.3.0）；PR4 重查实际 From/To 与基线范围。当前候选市场保持未发布8.1.2，新包0.1.0；main / 最新 Release 仍8.1.1。现实场景效果、个人试用、三稿对照、读者反馈、采用度与效率评价本轮延期；基础通过不代表现实效果已验证。

新增插件或品牌图标修改使用 `$mp-design-icon` 和 [品牌规范](docs/rule/[STANDARD]_Brand_Identity.md)。20 个开发技能仅用于仓库；每个插件只携带自己的图标和公开技能。
