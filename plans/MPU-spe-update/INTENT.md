# MPU · 更新市场中的 SPE Framework

[MPU 进度](PLAN.md#mpu-进度) · [项目](../../docs/PROJECT.md) · [方案](DESIGN.md)

## 问题与现状

市场 8.4.0 分发 SPE 0.3.1，只有新项目入口。已有项目需要先查明已接受的能力和差异，避免重复初始化。

## 期望结果

新项目继续预览项目定义。已有项目用独立入口区分首次接入和增量采用，在授权前只读。用户能从包外核验安装副本。

## 成功判断

正式包、候选 Git 树与安装缓存字节一致。双入口可显式调用，普通发现不新增技能。其他五包不变。候选、真实发行、客户端覆盖和最终接受各有证据。

## 范围与约束

市场独立升至 8.5.0。只接收 SPE 0.4.0 正式包，不构建或修补，不改注册策略。试用隔离，不写真实项目。

## 来源与接受基线

2026-12-31，Owner 审定版本、单一发行候选和本地独立审验范围，执行中。承接 [SPR 正式交付](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.4.0)与[上游验收依据](https://github.com/MJ-AgentLab/spe-framework/blob/6ceba3ec9ffdd81cbd6f0dee8901ee53d2bf59ae/plans/SPR-plugin-release/ACCEPTANCE.md)。既有 [SPD](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/310) 仅作历史参照。

## 未决项

首推披露、PR、合并和正式发行均待授权。Owner 接受发布前未实测双客户端模型调用的限制。正式发行后核验客户端刷新、版本发现和最小使用，按实际覆盖记录结果。
