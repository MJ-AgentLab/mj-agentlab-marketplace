---
type: spec
scope: marketplace
summary: "市场登记、公开技能与历史发行范围"
owner: marketplace-maintainers
created: 2026-10-09
updated: 2027-01-01
state: active
version: v2.7
layer: canonical
---

# [SPEC] Marketplace index

[市场登记](../../.agents/plugins/marketplace.json)使用稳定的 `name` 值 `mj-agentlab-marketplace`、`interface.displayName` 和 `plugins[]`。[v8.6.0](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/releases/tag/v8.6.0) 正式分发以下六包十技能。技能列按各包实际入口列示，七项须显式调用。仓库的 20 项开发技能不参与分发。

| name | source.path | 公开技能 |
| --- | --- | --- |
| diagram-kit | ./plugins/diagram-kit | arch-diagram |
| learning-evidence-kit | ./plugins/learning-evidence-kit | pop-quiz、learning-record-check（均显式调用） |
| explain-kit | ./plugins/explain-kit | glossary、concept |
| communication-kit | ./plugins/communication-kit | communicate（显式调用） |
| html-guide-kit | ./plugins/html-guide-kit | guide、site（均显式调用） |
| spe-framework | ./plugins/spe-framework | bootstrap-project、project-adoption（均显式调用） |

每项 `source.source` 为 `local`，`policy.installation` 为 `AVAILABLE`，`policy.authentication` 为 `ON_INSTALL`，`category` 为 `Developer Tools`。路径相对仓库根解析，不能逃逸。索引和条目不含版本。市场版本取 [VERSION](../../VERSION)，各包版本、能力和入口按[插件清单规范](./[SPEC]_Plugin_Json_Schema.md)核对根 manifest 和技能策略。

注册、严格白名单、插件资源与安装预期在同一候选原子接入。[结构校验](../../scripts/validate-portable.mjs)和发行安装复查均拒绝缺项、重复、未知、错源或不完整包。插件经 Git 和版本标签分发，索引不绑定附加 wheel 或摘要。[SPE 核验](../../README.md)另用包外回执与独立验证器，保持上游原字节。登记只说明分发范围。

## 历史候选与发行范围

以下集合、分支和待发布状态只对应原批次。按 [Learning Evidence Kit 迁移 ADR](../adr/[ADR]_Learning_Evidence_Kit_Migration.md)直接替换 understanding-kit，没有过渡插件。两个学习技能都设置显式调用策略，共用脚本不新增公开技能。

Learning8.2.0已公开，Learning Evidence0.1.0、Diagram0.3.1/Explain0.1.1保持。历史v8.1.1包含Understanding0.1.2，不能用旧标签安装Learning；Communication/HTML尚未公开，开发VERSION沿用8.2.0基线。

Owner 确认 8.2.0 独立公开候选只含 Diagram、Learning Evidence、Explain 三插件/五技能，HTML 保留在 develop 另行发行。开发与公开候选分别按各自精确登记验证。

Explain Kit 新增边界见 [ADR](../adr/[ADR]_Explain_Kit_Addition.md)。严格验证拒绝缺失、重复、未知、错源条目；发布安装复查使用相同契约。

Communication 的[新增 ADR](../adr/[ADR]_Communication_Kit_Addition.md)与[行为契约](./[SPEC]_Communication_Communicate.md)约束单入口、Read/Write 和冻结资源。插件、索引、严格白名单、资源及安装预期同 PR 原子接入；候选五插件七公开技能、20 仓库开发技能，消费者作用域不含开发技能。索引不承担版本转换或验收结论：当前开发VERSION沿用已公开8.2.0基线，Communication 0.1.0 尚未发布，实际功能与双客户端基本可用性按[验收记录](../runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)登记。

| Version | Date | Summary |
|---|---|---|
| v2.3 | 2026-10-12 | Communication 候选原子注册契约；分开记录已发布三插件范围 |

HTML Guide Kit 的 [新增 ADR](../adr/[ADR]_HTML_Guide_Kit_Addition.md) 约束 Read 与 guide 显式调用；该开发基线和 Communication 候选共同形成五插件/七公开技能，main/v8.2.0已发布范围为三插件/五技能。严格验证拒绝缺失、重复、未知、错源或不完整包，不创建空注册；市场和既有插件版本保持。

| Version | Date | Summary |
|---|---|---|
| v2.4 | 2026-10-13 | 同步 HTML 开发基线，保留 Communication 合同并更新五插件集合与十三组合预期 |

| Version | Date | Summary |
|---|---|---|
| v2.5 | 2026-10-13 | 同步 Learning 原子替代与 Communication 完整集成，按当前集合验收，发行范围另核对 |
| v2.6 | 2026-10-13 | 同步已公开Learning8.2.0基线，保留Communication开发五包与正式四包范围及历史限制 |
| v2.7 | 2027-01-01 | 对齐 8.6.0 的六包十技能与公开边界，按领域正本维护 |
