---
name: Release PR
about: 版本发布 (已授权短期分支 → main) 的 Pull Request
---

## Release vX.Y.Z — <版本主题>

### Highlights
<!-- 核心变更列表 -->

### 审核要点
- [ ] 已对照 main 与合并树运行 `node scripts/check-main-version.mjs <base-sha> <merge-sha>`，核对发行授权、远端标签与已有 Release。普通 PR 不预升
- [ ] CHANGELOG.md 完整性（`[Unreleased]` 已转为正式版本节）
- [ ] VERSION 与 README badge 一致。对照获准清单逐项核对市场索引、插件目录、严格白名单和安装预期。索引不携带版本。
- [ ] 若包含 SPE，核对正式源提交、独立回执、原包与实际安装副本的全目录摘要，排除离线候选。
- [ ] 各 plugins/*/plugin.json 根 version 与各自插件 CHANGELOG 一致
- [ ] 两客户端实际入口证据绑定待发布提交；所有启用提问入口严格待答，原生持续显示单独验证；不合格/不可达入口按 Owner 已接受边界延期，不算通过
- [ ] 已核实正式发行授权和单独的合并委托。同一 base/head/合并树经独立 Review、Validation 通过及 Main 签回（VERSION 合入 main 可触发发布）
- [ ] 按[主线门禁](../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md#epic-and-pull-requests)核对最新 main、无冲突、讨论解决、四项指定来源检查在本次 PR 实际成功及适用的专项签核。复核后绑定精确 head 执行普通 Merge commit
- [ ] 记录实际 From/To、main 基础、候选 SHA/tree 和包内容；Communication 发布时核对 Learning 先8.2.0、后续独立 minor 的依赖，明确处理基线及范围变化
- [ ] Communication 发布使用 Refs #222；R01–R05 与上线后 canonical 安装复查分别记录；Release published、发布身份正确及复查完成后才关闭 Epic
- [ ] Communication 发布的基础功能与必要双客户端证据完整；本轮现实场景效果测试延期，未以基础通过宣称收益
- [ ] 无残留调试代码
- [ ] 无未关闭的阻塞性 Issue

### Details
See [CHANGELOG.md](../../CHANGELOG.md) for full release notes.

Learning 8.2.0 独立公开范围保持 Diagram/Learning Evidence/Explain 三插件五技能；开发全集与正式发行范围分别核对。Communication PR4 才明确实际 From/To 和后续新增发行范围，不因本模板的开发集合扩展而视为发布授权。
