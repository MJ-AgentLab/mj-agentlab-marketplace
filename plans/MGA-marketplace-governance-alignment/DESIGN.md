> **MGA · 已审定 V0.2**　[主任务 #307](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/307) · [原意与审定记录](INTENT.md) · [实施计划与实查](PLAN.md)
>
> 2026-12-28 正式立项。下文完整保留审定输入，原稿中的待审定、待编号为历史状态。验收按第 5 节，阶段一复核差异见 PLAN。立项不授予后续操作权限。

# MGA｜Marketplace Governance Alignment 总控方案 V0.2
日期：2026-12-28；状态：待负责人审定；对象：MJ AgentLab Marketplace（既有个人公开项目）；工作编号 MGA，Issue 编号待正式立项。依据 SPE Framework main `39d57f2f809dd75e05363a278208bfea5feb7cdc`，SPC 完成后启动，MGA 关单后再启动 SPD。此稿仅规划，不授权实际迁移、推送、发布或删除。

## 1. 目标与边界
在既有 Marketplace 仓库内定向改造工程治理，不重新初始化、不重构产品、不改变用户通过已注册 Marketplace 安装插件的现有入口。使用真实 SPE 个人单主线机制；遵循最小必要原则，复用已有实现与验收证据，不新增 Harbor、Runner、远程 EAC、Gitee 或远程资源管理负担。SPE 项目继续独立迭代；SPD 才接收固定 SPE 插件并发布、正式安装。MGA 不制作、不注册和不发布 SPE 插件。

## 2. 已核实的真实基线
- 仓库：https://github.com/MJ-AgentLab/mj-agentlab-marketplace（公开，默认 main）；Windows 容器目录 D:/workspace/10-software-project/projects/mj-agentlab-marketplace，既有裸仓与关联工作树复用。
- 远端 main `8a0b39460424adafaf9c1cc8c8c72bb53fc11529`；develop `74c8e4e0524f1191af3fb4c05c253f99dec875b4`，ahead 4 / behind 0。独有变更只涉及 AGENTS.md、README.md 和 VERSION：预升 8.3.6，未发布；实际公开正式版本 8.3.5，插件未变。保持现有正式版本和标签、发行物，不因治理迁移把预升当成正式版本。#305、#306 原提交与记录保留。
- 本地 develop 落后（1503563f7733c1dbbddcbafcfd5cba2a359b8096）；未跟踪 HTML-Learning-Artifact-Plugin-Implementation-Plan.md 的 Git blob `cab2366a8ef2ea19337c95402dfb32d7d906bb24` 与远端 plans/274-html-learning-artifact/evidence/sources/ 同名及 postmerge/a283/scope/inputs/09- 同名两份逐字相同，Owner 不要求另存；实际同步前再次核对，仅处置该重复件，不扩及其他本地改动。
- 实查无开放 PR，13 个开放 Issue（#298、274、269、263、239、222、215、209、139、138、113、112、67）；开放不等于正在实施，保留原标识、状态、引用和历史，发现实质在途须做好接续。
- 既有 protect-main / protect-develop Rulesets、8 个工作流、20 个工程专用 mp 技能、五个插件包/八技能、docs/INDEX.md、plans 历史材料、npm test / validate / smoke:codex / check:baseline-tools（Codex 0.147.0 既有基线）。文档入口、版本、品牌、manifest、插件安装与发布校验属于产品专业能力，不重造或删减真实有效机制。

## 3. 责任能力对齐矩阵
| 领域 | 存量对齐 | 增量与保留 |
|---|---|---|
| PROJECT / CONSTITUTION | 建唯一权威定义、基本原则、AGENTS 导航，清理现行相冲突规则与重复入口 | 正本保持唯一，新工作引用，保留产品规则 |
| DMG 文档治理 | 按当前有效性盘点 Canonical 与 Working；现行规范内容、命名、链接一并对齐。已完结 Working 原文归档到明确历史目录，优先利用现有 plans/历史分区，必要移动保留 Git 路径映射/兼容索引，禁止修改历史结论。已归档证据不重复拷贝 | 新复杂任务 plans/<Work-ID>-<slug>/ INTENT、DESIGN、PLAN、必要 REPORT；小任务 Issue，不造空目录；在途按原路径完成后再归档 |
| RGC 仓库治理 | 以最新远端核建安全隔离工作树，不覆盖未识别改动；单 main，短期任务分支，Merge commit，主线保护、必需 CI、禁止强推；个人 0 人工互审门槛，保留独立 Review 与 Validation。develop 预升只保留历史/未来版本意图，不自动发布；旧 develop 保护在 main 独立实证后才具名退役，历史提交/issue/PR/已合并分支/tag 不批量重写或改名 | 新工作 feature/<Issue>-<slug>，短期分支→main，经真实 CI 合格后按工作级授权合并；公开精确首推人工确认，不额外逐 PR 人工审批 |
| EEV / CI | 沿用已有 npm 检查、CI、实际插件安装验收、release 机制；以单 main 为目标修订触发器、比较基线、门禁的 branch 条件及 command docs；verify-develop-prebumped 与仅 develop 使用的历史约束在替代逻辑通过才退役；CI-A6 等按真实目标逐项核，保非 develop 专属保护 | 只针对治理改造影响面做差异验证；插件产品仅做形式与文件一致性核对，不重新验收功能；保持版本/标签/插件清单/发布日期契约 |
| SMG | 个人项目最小凭证登记，复用已有正当授权/本地 .env/.gitignore（只有确有需要），不存真实值、不改团队全局凭证 | 新增凭证按需登记用途、引用和责任，不强制加密平台或异地备份 |
| EAC | 建 SPE 标准本地工程资产根并真实绑定确认；现有仍有效的必要资产/索引适配，不遍历或搬运全部历史；旧已发布证据保留可读追溯 | 新工作证据/必要备份按统一相对树、容量预算最小留存，受控回收；本机不新增远端 |
| RRG/SPC | 无需初始化已存在项目或引入无关远端 Runner，若现有外部资源确属依赖仅做必要无值被动登记 | 不新增不需要的能力；SPD 独立处理插件产品接入 |

历史已完结 Issue/PR/branch/tag/Release 是事实，原则上不动；现有开放事项不改号不自动关单，只有新规则确实影响其继续执行时定向接续。旧规范若仍被当前入口调用，即使年代久也属于现行机制，必须更新。工作文档归档不等于删档，不要求按新模板追补旧工作。现有工作区中未确认的其他历史工作树不批量清理。

## 4. Git 与发行切换（关键约束）
第一阶段重新读取实际远端 main/develop、标签/Release、Actions、Rulesets、分支和工作树，记录差异和当前公开版。以 main 实际树为基准，逐项处置 develop 独有预升信息（保历史，记录 8.3.6 预留；MGA 不提升 VERSION，不打新 tag、不推插件版本）；治理候选仅必要规范和规则变化。检查 release.yml 对 main push/VERSION/tag/路径等实际触发器、预升验证及 README badge；不允许切换时产生意外发布。先构造单 main 本地正反例与实际候选 CI，独审独验后才做远端变更。实际 main Ruleset 保持通用保护，先证实新门禁实际有效，才具名下线 protect-develop/旧 integration 入口；如存在活动依赖或未保存成果则先解决，不为清理强删旧分支。取消 develop 作为未来主线的规则，不强制删除历史远端 develop：待真实主线已稳定、确认历史可访问、无活动依赖后再决定是否退役该分支；明确与历史非任务分支区别。公开首推及实际高影响 Ruleset 变更、可能触发真实发行或删除需按适用授权明确确认；工作级一次授权覆盖已审定的日常阶段，不替代必要业务决定。

## 5. 验收原则与清单（人工审定）
| ID | 验收点 | 方式与证据 |
|---|---|---|
| AC01 | 基线准确、存量不丢失 | 远端两分支/独有差异/未提交重复 blob/开放事项登记；本地同步不覆盖真实剩余工作；历史 Git 对象、现有 tags/Release 保持 |
| AC02 | Canonical 与 Working 清晰 | 唯一 PROJECT/CONSTITUTION/AGENTS、现行规范与入口对齐；抽取真实历史计划证明原文/引用可读，使用新的正式任务材料验证增量标准，文档检查链接通过 |
| AC03 | 个人单 main 实际有效 | 新短期分支→main 流程正例和不合格候选失败反例；实际 Ruleset 必需检查、无强推，个人无需另一个人的人工审批；无有效流程仍依赖 develop。主线稳定后核准旧规则退役 |
| AC04 | 现有插件与 Skill 形式一致、无意外发布 | 比较基线与候选插件包及 Skill 列表、目录、名称、SKILL.md、manifest 和相关资源 Git 路径/内容 SHA；未改变即形式一致，不执行功能/安装测试，不宣称产品功能已重新验收。如确有插件差异，列明实际差异并判断是否超出 MGA 范围；仅对本次治理变更涉及的实际发行触发条件及主线版本、tags/Release 作核查，不触发正式发版 |
| AC05 | 凭证、工程资产可用 | 真实本地 EAC 认可根、实际最小非敏感样本封存与读回，容量预检及排除 Git；无真实秘密提交、无新增非必要工具/远程资源；现行历史证据仍可访问 |
| AC06 | 实际交付及后继边界 | Main 真实签收、独立 R/V 证据，精确候选 CI 与主线复验；已确认的现行规则对齐，旧工作材料存放明确；SPD 接续清单（不提前发布），工作级复盘、经批准安全收尾 |

AC03/04 在现有 Marketplace 项目下验证真实治理，不单独初始化假项目；AC04 仅以 Git 树/文件/清单证明形式一致，不对既有插件功能、实际安装或运行重新测试，不安装 SPC 临时插件。现行 CI 自然触发检查按真实门禁保留，不额外发起插件功能验证。最终工作级复盘人工审定后清理临时测试载体和本地任务物，不破坏现有正式市场安装。没有任何证据伪造、无效空项不补造。
