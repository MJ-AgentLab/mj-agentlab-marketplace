---
name: mp-doc-author
description: "Use to create or update marketplace Work ID records, legacy tasks and canonical documents / 文档撰写 with valid metadata and links."
---

# mp-doc-author

整理需求原意时按[INTENT 规范](../../../docs/rule/[STANDARD]_AI_Engineering_Intent.md)区分 Work ID 的 INTENT.md、原制独立正本与小任务 Issue。已有独立正本时引用其准确版本，写明本次范围。原制独立 INTENT 仍按十字段 canonical、全集合查 ID、五部分与来源责任表处理。链接单处决定及完整接受基线，新整理稿注明未获自身核对/接受，旧接受保界；模板、快照和正式正本各按用途处理。

先读[文档框架](../../../docs/rule/[STANDARD]_Documentation_Framework.md)和已有任务正本。新复杂工作按 docs/_templates/TEMPLATE_WORK.md 在 plans/<Work-ID>-<slug>/ 建立 INTENT.md、DESIGN.md、PLAN.md，以 INTENT 作为入口并链接 PROJECT。三份正文互链同一主跟踪项和另外两份，不加原制 YAML 或 INDEX。按需增加 REPORT.md，与 PLAN 互链。

原制任务按 TASK_INDEX/PLAN/REPORT 模板原位接续 INDEX、主 PLAN 与实际结果出现后的主 REPORT，保持 task/tracking 和正本链接一致。领域文档按用途和维护责任选择 canonical 或 working，type/state 分开。原制普通文档按领域模板填九字段含 layer，公共 working 另填 purpose。原意、接受基线、真实决定、实施和验证分别追溯，不每轮新建全文。旧文档实质修订时审定 layer 并适用严格校验，不再使用原项兼容；冻结原件及外部格式按其合同保留。替换/退役先保存原 Git 来源/版本/正文到 archive 及 history-sources，修复链接、记录有限替代范围并更新 docs/INDEX。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
