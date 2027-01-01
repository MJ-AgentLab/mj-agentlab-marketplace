---
type: guide
scope: marketplace
summary: "Upgrade, retirement and uninstall steps for existing users"
owner: marketplace-maintainers
created: 2026-10-09
updated: 2027-01-01
state: active
version: v1.12
layer: canonical
---

# [GUIDE] ChatGPT / Codex upgrade

[Marketplace v8.6.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0) 已发布。六个插件中，SPE Framework 从 0.4.0 更新至 0.5.0，其余五包与 v8.5.0 相同。支持 ChatGPT 桌面端和 Codex 本地环境。Claude 已停止支持。

## Existing learn-kit users

市场删除条目不会自动卸载已安装缓存。Codex 用户在自己的已安装列表中确认准确的 learn-kit@mj-agentlab-marketplace 身份后卸载，ChatGPT 桌面端在 Plugins Directory 的 Installed 中卸载 Learn Kit。独立 NLM bridge 使用旧已安装包中的 install-nlm-bridge.mjs uninstall 移除；当前新仓库不再提供该安装器，必要时从 [v7.0.1 原安装器](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/blob/v7.0.1/plugins/learn-kit/scripts/install-nlm-bridge.mjs) 使用对应历史版本。保留自己的学习产物、NotebookLM notebooks 和所需用户数据；插件退役不删除这些内容。

## Codex CLI 0.147.0

### 首次安装

以 SPE 为例。其他插件见[市场安装清单](../../README.md#codex)。

~~~text
codex plugin marketplace add MJ-AgentLab/mj-agentlab-marketplace --ref v8.6.0
codex plugin add spe-framework@mj-agentlab-marketplace
codex plugin list --json
~~~

### 已固定旧标签或提交

先用 `codex plugin marketplace list` 和 `codex plugin list --json` 核对当前来源、插件和启用状态。请在实际使用的客户端环境中操作。保留原引用与安装清单，以便恢复。刷新旧的固定引用可能仍会得到旧版。

1. 确认市场是指向 `https://github.com/MJ-AgentLab/mj-agentlab-marketplace.git` 的 Git 来源。若使用本地目录或托管配置，先向维护者确认更新方式。
2. 在实际生效的 Codex 用户配置 `config.toml` 中，找到已有的 `[marketplaces.mj-agentlab-marketplace]`。仅将该节的 `ref` 改为下列值，保存后核对。它对应 [v8.6.0 的完整提交](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/commit/28f23936e34fedc16c7e78496ba5a6e76cb391ba)。不要重复添加配置节或手动修改安装登记和缓存。

若没有该配置节、来源不符或出现冲突，停止并保留现场。

~~~toml
ref = "28f23936e34fedc16c7e78496ba5a6e76cb391ba"
~~~

保存引用后，在同一客户端环境定向更新市场并检查启用版本。若命令超时或报错，先核实检出和缓存状态，勿假定已更新。

~~~text
codex plugin marketplace upgrade mj-agentlab-marketplace
codex plugin list --json
~~~

仅当市场已更新至 8.6.0，而 SPE 尚未安装或仍停留在旧版时，再运行 `codex plugin add spe-framework@mj-agentlab-marketplace` 并复查。无需重装其余五包。

### 核验 SPE

核对市场实际检出提交、插件登记和启用版本。按[市场提供的包外依据](../../README.md)验证实际加载的 0.5.0 缓存，再确认两个入口都来自该目录的 `skills/`。新项目用 `$spe-framework:bootstrap-project`，已有项目用 `$spe-framework:project-adoption` 预览差异。包内提到的候选限制仍适用于候选包，本市场分发上游正式原件。

若版本或来源仍不一致，暂停调用，保留原配置和用户数据。需要恢复时，按原记录还原引用，重新定向更新并复核实际安装。仅改引用不能证明缓存已切换。

## Learning Evidence migration

旧 Understanding 与 `$understanding-kit:pop-quiz` 见[归档指南](../archive/[DEPRECATED]_[GUIDE]_Understanding_Pop_Quiz_v1.3.md)和历史标签。

8.2.0已原子替换Understanding注册，保持Learning Evidence0.1.0/Diagram0.3.1/Explain0.1.1。先核对现有来源、包身份和必要原件，再刷新已发布来源并安装Learning；已安装Understanding缓存不会自动卸载。入口资格、延期及实际发布身份见[8.2.0账本](../runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)。

以下示例用于首次添加市场。已注册用户按上文升级后跳过第一条命令。

~~~text
codex plugin marketplace add MJ-AgentLab/mj-agentlab-marketplace --ref v8.6.0
codex plugin add learning-evidence-kit@mj-agentlab-marketplace
codex plugin list --json
~~~

确认要移除旧包时使用`codex plugin remove understanding-kit@mj-agentlab-marketplace`，移除缓存不授权删除学习资料。新包采用`$learning-evidence-kit:pop-quiz`和`$learning-evidence-kit:learning-record-check`，旧限定名退出当前注册。

安装本身不启用尚未验收的提问入口。所有启用入口严格待答，原生窗口提交前持续显示单独核验；默认、超时、关闭和文字重述均不能冒充答案或窗口通过。不合格入口延期，双技能接口保留。行为、保存移交与两阶段核验见 [新指南](./[GUIDE]_Learning_Evidence_Kit.md)，具体入口结果见 [账本](../runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)。

Communication Kit 已发布，按需安装 `codex plugin add communication-kit@mj-agentlab-marketplace`，使用 `$communication-kit:communicate` 显式调用。见[包说明](../../plugins/communication-kit/README.md)及[验收记录](../runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)。

## ChatGPT desktop

使用 [v8.6.0 的市场索引](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/blob/v8.6.0/.agents/plugins/marketplace.json)。已有固定引用时，先按上文核对来源。桌面内置 CLI 0.180.0-alpha.5.1 已验证从 v8.5.0 的完整提交切换引用并定向升级，确认了 SPE 0.5.0 缓存和双技能发现。独立 CLI 和桌面端可能使用不同的用户目录，请分别核对。桌面界面显示和实际模型调用需另外验证。

Communication Kit 原显示名及文案维护记录见[任务 REPORT](../../plans/222-communication-kit/[REPORT]_Communication_Kit.md)，原实际结果及延期范围见[验收账本](../runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)。

历史版本和资产继续保留；旧工作流仅通过固定标签复现。[决策与回退](../adr/[ADR]_ChatGPT_Codex_Portable_Migration_And_LearnKit_Retirement.md)。

Codex CLI 0.147.0 的卸载命令（从本机配置和插件缓存移除）：

```text
codex plugin remove learn-kit@mj-agentlab-marketplace
```

| Version | Date | Summary |
|---|---|---|
| v1.7 | 2026-10-12 | 区分正式三插件安装与 Communication 未发布候选、显式入口和证据边界 |

| Version | Date | Summary |
|---|---|---|
| v1.8 | 2026-10-13 | 同步 HTML 开发基线，保留 Communication 合同并更新五插件集合与十三组合预期 |

| Version | Date | Summary |
|---|---|---|
| v1.9 | 2026-10-13 | 同步 Learning 原子替代与 Communication 完整集成，按当前集合验收，发行范围另核对 |
| v1.10 | 2026-10-13 | 同步已公开Learning8.2.0基线，保留Communication开发五包与正式四包范围及历史限制 |
