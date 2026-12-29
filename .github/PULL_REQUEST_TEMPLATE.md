## 变更与影响

说明问题、结果及兼容性影响；退役/目录迁移需链接 ADR 和用户升级指南。

## 验证

列出实际执行的检查、结果及未执行项目的具体原因。

## 任务与交付

链接 Issue/Epic、接受基线和实际任务正本（新制 Work ID 的 INTENT/DESIGN/PLAN，按需 REPORT，原制 INDEX/PLAN/REPORT）。短期分支直接向 main 提 PR。同 Epic 同时一个活动主 PR，每批次候选和验证独立绑定。

按 [INTENT 规范](../docs/rule/[STANDARD]_AI_Engineering_Intent.md)引用唯一原意及完整可恢复接受基线，逐项说明本 PR 承担范围、关系（实际交付/依赖支撑/背景参考）、验收与剩余差距。实质修订保留旧接受边界；工程完成、原意达成与 Owner 最终接受分别记。纯格式维护无需新增原意记录。

## 自检

- [ ] 相关测试、结构校验、版本 dry-run 已通过。
- [ ] 触发 A6 的变化已同步根 AGENTS.md；新旧触发路径按过渡门禁处理。
- [ ] 文档与 20 个 .agents/skills 开发技能符合“代理执行、owner 决策”规范。
- [ ] 普通 PR 不动 VERSION。涉及 VERSION 的 main push 或显式调度可触发发行，须另核授权。
- [ ] VERSION 与各批准插件的根 plugin.json 仅按已有版本授权更新；当前候选含 Communication，已发布集合另列，正式发布需完整验收和有效发布授权。
- [ ] 新插件、注册、严格校验、冻结资源、图标与安装预期原子接入；实际行为与双客户端缺项、解除 draft 条件和依赖均已写明。
- [ ] Communication 阶段使用 Refs #222；S01–S12 / C01–C18 与发布 R01–R05 按实际结果记录，现实效果测试本轮延期。

- [ ] VERSION 与授权发行范围内的插件根 plugin.json 仅按授权更新；Learning 8.2.0 独立发行候选五公开技能/两显式学习策略精确一致，共用脚本归属安装包。
- [ ] 当前候选与公开 v8.1.1 旧集合分开；Learning Evidence 的分段入口、严格待答及原生窗口证据按验收账本记录，延期不算通过。
- [ ] 普通和正式版本 PR 的平台人工批准数均为 0，A6 例外仍须专项签核。若为正式发行，已另核 Owner 对版本和范围的授权及合格入口证据。
- [ ] 未覆盖历史版本、标签或发布资产。
- [ ] 同一 main 基准、head 和候选合并树已通过必要 Harness、独立 Review 和 Validation，由 Main 签回。已核 Owner 合并委托，关单另核。
- [ ] 按[主线门禁](../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)复核严格同步、无冲突、讨论全解、无阻断意见及本次 PR 四项指定来源检查均成功。绑定精确 head 执行普通 Merge commit，未获关单委托仅用 `Refs` 并排除自动关单关联。
- [ ] Work ID 三正本核对唯一性、主跟踪项和互链，不加原制 YAML 或 INDEX。原制普通文档核对九字段/layer。两制均核对来源、完整资源及隔离依赖；文件通过不替代阅读/交接验收。
- [ ] 原制独立 INTENT 的十字段、七行来源责任表、五部分、ID/索引/全集合唯一性及来源语义分别核验；Issue 原意区有完整旧接受快照，未知与未发生决定如实记录。
- [ ] 合成验收、实际客户端/严格窗口、延期、核心交付、全计划和 Owner 最终接受分开登记；已有授权在五边界内复用。
