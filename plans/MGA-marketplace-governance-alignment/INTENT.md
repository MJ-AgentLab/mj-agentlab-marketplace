# MGA · Marketplace 工程治理对齐需求

[项目入口](../../README.md) · [唯一主任务 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) · [审定方案与六项验收条件](DESIGN.md) · [执行计划及阶段一实查](PLAN.md)

## 问题与现状

2026-12-28，Owner 要求既有个人公开 Marketplace 接续 SPE 治理，保留插件安装入口和现有工程成果。现有流程把开发集成、版本预升与发行分在两条保护分支上。直接把 `develop` 切入 `main` 会带入未发布的 8.3.6，命中发行工作流。文档检查器还按旧版目录和元数据约定识别任务。

## 期望结果

在原仓库和既有裸仓工作树体系内形成一条受保护的主线。维护者从唯一项目定义和工程原则找到适用规则。新工作按复杂度选择 Issue 或任务目录，既有工作可接续，已完成材料能按原始版本追溯。个人合并不要求另一位人工审查者，仍需真实门禁、独立审查与验证。

## 成功判断

以 [DESIGN 第 5 节](DESIGN.md) 的 AC01–06 原文为准。阶段一覆盖 1.01–1.03，提供 AC01 事实与 AC04 比较起点。候选通过、远端生效、Owner 最终接受分别取证。AC04 只比较文件、清单、Git 对象与发行状态，不追加功能或安装复验，既有 CI 自然运行的检查保留。

## 范围与约束

- 保留现行产品规则、插件资源、版本与历史证据。治理规则只在相应阶段放行后调整。后继 SPD 负责 SPE 插件接入，MGA 不制作、注册或发布。
- 本次只立项、核基线与分类。Owner 原令为“不得提前改造或公开推送、发布、退役分支”。公开 Issue 用于真实立项，本地分支不设置推送上游。实际规则变更、旧机制退役和收尾另按授权控制。
- 只核必要资产。未授权新建远程 EAC、Runner、Harbor 或其他外部资源。其他项目的本地风险例外不能用于本项目。

## 来源与接受基线

Owner 于 2026-12-28 16:51:35（UTC+8，Dot 交接记录）确认 MGA V0.2 及阶段一 Fast。Owner 在 Main 初始化指令中确认审定状态和 SPC #44 已完成。17:43:59 确认四会话就位。Main 获本周期内部通信授权并核得 Implementation、Review、Validation 三份独立回签，限本工作，收尾即止。回签仅证明通信与责任边界。

下列两份文件在本目录内各保留一份审定输入。取对应文件从原始一级标题 `# MGA｜` 至文件末尾的完整 UTF-8 字节（LF，含末尾换行）可还原审定稿。标题前为立项登记，原文中“待审定”、待编号及旧基线反映编写时点。Owner 的接受范围为原稿及六项条件，本次整理和实查由 Main 负责。

| 正本 | 审定输入 | 原始 SHA-256 |
|---|---|---|
| [DESIGN](DESIGN.md) | MGA-DESIGN-V0.2.md | `7E704ABBF082A67FCA6000DBAFB6F0BAE48957C23E56B59AA16234D09E5BC1E1` |
| [PLAN](PLAN.md) | MGA-PLAN-V0.2.md | `F89609ABCC5AB9411E66E0DFB89EF5BB508164713F2BE1B622BB8CB9FBC1DC3C` |

[SPC #44](https://github.com/MJ-AgentLab/spe-framework/issues/44) 已以 completed 关闭。实核 SPE main 为 `35d49be572eda3f496e04ee84fb327c4c2b9c323`，与审定稿引用的 `39d57f2f809dd75e05363a278208bfea5feb7cdc` 在 `standards/` 下无差异。MGA 使用 SPE 的 Work ID 路径。阶段一的项目依据仍为 [README](../../README.md)、[AGENTS](../../AGENTS.md) 和[文档入口](../../docs/INDEX.md)。

## 未决项

阶段二尚待放行。先衔接现行文档校验与新任务目录，保留旧集合的严格检查。Local EAC 另核实本项目实际路径、权限、容量及剩余风险。尚无本项目绑定或风险例外决定。首次公开候选、Ruleset 调整、分支删除、正式交付及 SPD 均未启动。
