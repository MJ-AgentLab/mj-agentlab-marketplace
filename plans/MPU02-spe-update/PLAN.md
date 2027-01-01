# MPU02 · 验收计划

[MPU02 进度](PLAN.md#mpu02-进度) · [原意](INTENT.md) · [方案](DESIGN.md)

## MPU02 进度

本地候选阶段。核对正式制品、仅 SPE 子树变动的插件差异、版本、文档、A6 和提交范围。运行结构校验、单测、真实 Python 与 Codex 0.147.0 隔离安装。验证升级后双入口加载、草稿和首次及增量采用预览，检查本地配置复核与目标零写入。Review 与 Validation 独立核对同一基线、提交和预期合并树，Main 签回。

## 后续放行

按[发行手册](../../docs/runbook/[RUNBOOK]_Release_Operations.md)核准公开范围、合并和发行。主线 VERSION 改动会触发发行。核对实际合并、CI、安装检查、标签及 Release。正式升级另获授权后刷新市场，逐端核实市场来源、插件版本、实际缓存和 project-adoption 调用。隔离结果不代替正式客户端证据。
