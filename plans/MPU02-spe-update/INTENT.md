# MPU02 · SPE 市场升级

[MPU02 进度](PLAN.md#mpu02-进度) · [项目](../../docs/PROJECT.md) · [方案](DESIGN.md)

## 问题与现状

市场 8.5.0 分发 SPE 0.4.0。多工作树项目需要核对本地配置的归属、位置和使用方，避免重复配置或覆盖手写指引。

## 期望结果

新项目按需核对配置引用。已有项目先预览差异，位置、使用方或权限变化时复核条件。预览不迁移配置或读取秘密值。

## 成功判断

正式制品、Git 树和隔离安装副本逐件一致。两条显式入口可加载。升级后检查实际路径和版本，其他五包与市场索引不变。

## 范围与约束

本轮只准备 8.6.0 本地候选并独立审验。原件直接分发，不构建、不修包。未授权写入真实项目。

## 来源与接受基线

2027-01-01，Owner 核准 MPU-02 本地候选和独立审验。目录标识 MPU02 对应 MPU-02。承接 [SPE 0.5.0](https://github.com/MJ-AgentLab/spe-framework/releases/tag/v0.5.0) 与[同提交验收依据](https://github.com/MJ-AgentLab/spe-framework/blob/7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b/plans/SPR-plugin-release/ACCEPTANCE.md)。

## 未决项

首推、PR、合并、发行、正式客户端升级和最终接受分别待核准。下游适配和部署不在范围内。
