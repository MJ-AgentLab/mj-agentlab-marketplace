---
name: mp-flow-plan
description: "Use for marketplace implementation planning / 执行计划 after intake and repo scan: define ordered tasks, risks, documentation and acceptance evidence."
---

# mp-flow-plan

需求承接按[INTENT 规范](../../../docs/rule/[STANDARD]_AI_Engineering_Intent.md)引用唯一原意与完整接受基线，逐项映射承担范围、验收、依赖及交付/支撑/背景关系；共享 Issue 分原意映射。实质修订保留旧接受及受影响范围，材料不足只阻依赖部分，不将计划进度复制回 INTENT。

先读[文档框架](../../../docs/rule/[STANDARD]_Documentation_Framework.md)和已有任务正本，以真实范围和接受基线组织顺序、依赖、验证、风险与恢复。小任务用 Issue。新复杂工作先核 Work ID 全库唯一，按 docs/_templates/TEMPLATE_WORK.md 在 plans/<Work-ID>-<slug>/ 建立互链的 INTENT.md、DESIGN.md、PLAN.md，正文不加原制 YAML 或 INDEX。结果写入 PLAN，需单独总结时才加双向链接的 REPORT.md。原制任务原位复用 INDEX、主 PLAN 和实际结果出现后的主 REPORT，沿用 TASK_INDEX/PLAN/REPORT 模板及既有独立 INTENT。准入、评估、决定与接受基线优先有界章节，长期技术决定由 ADR 承载。已有计划直接细化，新确认/失败/恢复/批次追加，冻结接受内容保留版本/原件。明确接受在范围内生效，同交付同步 canonical；已授权的阶段切换/修复不重复请批。拆分任务按[执行规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)用单 Epic 和一个活动主 PR，逐批设计候选 Harness 与 main 保护门禁；实质未决项给选项，同时推进独立工作。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。

新增插件、仓库主标或图标修改时使用 [mp-design-icon](../mp-design-icon/SKILL.md)，读取品牌规范、复用已有批准并核对候选选择及实际尺寸预览。
