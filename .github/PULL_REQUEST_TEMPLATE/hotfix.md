---
name: Hotfix PR
about: 紧急修复 (fix/*) 的 Pull Request，目标分支为 main
---

> [!warning] Hotfix PR 目标分支为 `main`，所需检查和审批与其他 main PR 相同

## 问题描述
<!-- 一句话描述问题现象 -->

## 影响范围
<!-- 受影响的 Plugin / Skill / 用户 -->

## 根因分析
<!-- 简述问题的根本原因 -->

## 修复方案
<!-- 描述修复方法和关键改动 -->

## 回滚预案
<!-- 如修复引入新问题，如何快速回滚 -->

## 自检结果
- [ ] 问题已复现并验证修复
- [ ] 无引入新的回归问题
- [ ] 仅包含 `fix` 类型 commit
- [ ] 已核对最新 main、候选合并树和恢复条件
- [ ] 普通修复保持 VERSION，需发布时另核授权并按[发布操作](../../docs/runbook/[RUNBOOK]_Release_Operations.md)准备对应 CHANGELOG 和 badge
