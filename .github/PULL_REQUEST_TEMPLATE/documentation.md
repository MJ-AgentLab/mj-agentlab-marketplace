---
name: Documentation PR
about: 纯文档变更 (docs/*) 的 Pull Request
---

## 文档变更内容
<!-- 列出新增或修改的文档及变更摘要 -->

## 变更原因
<!-- 为什么需要这次文档更新 -->

## 原意与工程覆盖
<!-- 按 INTENT 规范链接唯一原意、完整接受基线及一处决定记录，本PR承担范围/验收/剩余差距，关系分实际交付/依赖支撑/背景参考。纯格式维护无需新记录；工程完成与原意达成分别判断，新稿不虚称旧接受覆盖。 -->

## 自检结果
- [ ] 按[文档框架](../../docs/rule/[STANDARD]_Documentation_Framework.md)选择适用格式。小任务沿 Issue
- [ ] 新复杂工作核对 Work ID 唯一性、INTENT.md、DESIGN.md、PLAN.md、共同跟踪项、互链和 PROJECT 入口。按需 REPORT.md 与 PLAN 互链，不加原制 YAML 或 INDEX
- [ ] 原制领域文档按 `[TAG]_<Topic>.md` 命名，归档前不加版本后缀
- [ ] 原制普通文档含九字段（type / scope / summary / owner / created / updated / state / version / layer）；旧文档实质修订已审定归属并按 layer 严格校验，不再使用原项兼容，外部格式和冻结证据遵循原合同
- [ ] 原制独立 INTENT 按十字段（公共九字段加 intent-id）、七行来源责任表和五部分校验，全集合含退役/归档唯一；正常完整基线快照不登记第二正本，真实接受仍需决定证据
- [ ] canonical 保留 docs 领域位置；working 按用途放稳定 plans 任务目录或声明 purpose/owner 的公共领域位置；原制任务 INDEX、task/tracking、主 PLAN/REPORT、canonical/source 链接一致
- [ ] 接受原意、真实决定、实施事实、验证结果分别追溯；复用主文件，失败/恢复/延期保留，完成不搬迁
- [ ] 按实际候选核对来源/完整资源及独立阅读或交接验收，文件校验未冒充完整验收
- [ ] 标明 Issue/Epic、main 基准、实际 head 及候选合并树，核对 Harness、A6 和实际保护
- [ ] markdown 风格符合 [`[STANDARD]_GitHub_Markdown.md`](../../docs/rule/[STANDARD]_GitHub_Markdown.md)（ATX headings / GFM tables / native alerts）
- [ ] 内部链接有效（相对路径，无 broken wikilinks）
- [ ] 按影响同步 `docs/INDEX.md` 或任务入口
- [ ] AGENTS.md 已同步更新（如涉及 Plugin 文档结构变更）
- [ ] Commit message 符合 [`[STANDARD]_Commit_Message_Convention.md`](../../docs/rule/[STANDARD]_Commit_Message_Convention.md)（docs/* 分支仅允许 `docs` 类型；scope 推荐 `docs-rule` / `docs-adr` / `docs-guide` / `docs-runbook` / `docs-spec` 中之一）
- [ ] CHANGELOG.md `[Unreleased]` 区块已更新（如属内容性文档变更；纯排版 / typo / 链接修复可豁免）

## Related STANDARDs
- [INTENT](../../docs/rule/[STANDARD]_AI_Engineering_Intent.md) — 唯一原意、完整接受与工程覆盖
- [Documentation Framework](../../docs/rule/[STANDARD]_Documentation_Framework.md) — 文档规范元框架
- [GitHub Markdown](../../docs/rule/[STANDARD]_GitHub_Markdown.md) — markdown 风格
- [Commit Message Convention](../../docs/rule/[STANDARD]_Commit_Message_Convention.md) — commit 格式
