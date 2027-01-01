# MJ AgentLab Marketplace

## 项目上下文

先读[项目](docs/PROJECT.md)、[宪法](docs/CONSTITUTION.md)、[索引](docs/INDEX.md)。工作从 [MPA #318](plans/MPA-engineering-adoption/INTENT.md) 查本期原意，资产从[项目登记](docs/PROJECT.md#本地工程资产)查单次样本边界。规范与技能直达[能力采用清单](docs/PROJECT.md#能力采用清单)，按项核生效依据。临时指令到期即停，核原证据可取回且无在途依赖才撤指引，保留有效局部限制。

[MPU-02](plans/MPU02-spe-update/INTENT.md) 随[市场 8.6.0](README.md)公开，[六包十技能](docs/spec/[SPEC]_Marketplace_Json_Schema.md)、七显式。SPE 0.5.0 仅显式提供 bootstrap-project、project-adoption。用独立包外回执和同版验证器核缓存，禁重建或修包。预览不授权写入。配置只登记无值引用，无消费者不建根。获准产出才建批，同批证据留安全回执。

仅 main 集成。远端 develop 已移除，不合回、不预升。保留 [8.3.5 发行记录](docs/runbook/[RUNBOOK]_Marketplace_8_3_5_Release_Readiness.md)，8.3.6 仅历史预升。

manifest 的公开示例按[插件契约](docs/spec/[SPEC]_Plugin_Json_Schema.md)保留完整路由，最多三条，各原值不超过 128 个 Unicode scalar values；严格校验防止客户端忽略超长示例而丢失公开入口，不依赖空白归一化。

Learning Evidence Kit 的 Pop Quiz 诊断只读，明确移交后结束诊断，由包内共用能力保存和关联；Learning Record Check 分开核验指定记录有效性与任务应用。两个技能显式启动，不假定持续同步；共用能力不是第三技能。learn-kit、NotebookLM 与 Claude 退役规则继续有效，旧 [Understanding 决定](docs/adr/[ADR]_Understanding_Kit_Addition.md)与[验收](docs/runbook/[RUNBOOK]_Understanding_Kit_Acceptance.md)保留历史范围。

实施或验收 Learning Evidence Kit 时读取 [迁移 ADR](docs/adr/[ADR]_Learning_Evidence_Kit_Migration.md)、[记录/API 契约](docs/spec/[SPEC]_Learning_Evidence_Record_And_API.md)、[使用指南](docs/guide/[GUIDE]_Learning_Evidence_Kit.md)与[验收账本](docs/runbook/[RUNBOOK]_Learning_Evidence_Kit_Acceptance.md)。原 #209 集中实施及条件发布授权仅限当时。PR4 原子切换包及精确校验，安装脚本归属新插件，不依赖仓库过渡路径。Owner 接受双技能/接口不变、核心独立验收后交付；所有启用提问入口严格待答，未提交/默认/超时/关闭不算答复，原生持续显示须实证，文字重述或 pending 不算窗口通过。PR5 分列启用与延期入口，核心交付、原计划完成及 Owner 最终接受分记。

历史 v8.1.1 的 main/merge/tag、四种安装、Python、截图、双端客户端与独立批准缺项见[发布记录](docs/runbook/[RUNBOOK]_Marketplace_8_1_1_Release_Readiness.md)。#206 回同步、#208 的 8.1.2 预升及同期历史保留，不追认。

历史#198公开8.1.0，#199回同步/#200记录修正/#201预升8.1.1；失败/回放/客户端未覆盖/批准缺项见[8.1.0记录](docs/runbook/[RUNBOOK]_Marketplace_8_1_0_Release_Readiness.md)，不追认。

Explain初始0.1.0速解/深讲、中文/原术语、深度/格式适应见[ADR](docs/adr/[ADR]_Explain_Kit_Addition.md)及[验收](docs/runbook/[RUNBOOK]_Explain_Kit_Acceptance.md)，不改测验策略。

Communication按[Epic #222](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/222)交付；PR1–4已合并，四包#237关闭未合并，由完整五包#241发布。显式单入口与保义/等待/文件合同见[包说明](plugins/communication-kit/README.md)及[communicate](plugins/communication-kit/skills/communicate/SKILL.md)，AICS仍Lab Proposal / Informative。旧失败、CLI C16–C18 PARTIAL、同一26.1007.2314.0桌面应用两个本机入口的限定实证及未覆盖项见[验收§4](docs/runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)。R05只对应未变资源，无新GUI；基础通过不证明现实效果。

Communication Kit命名见[#298](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/298)，.1.1随835公开，标识/入口不变；历史授权见[PLAN](plans/222-communication-kit/[PLAN]_Communication_Kit.md)。

## 执行与决策

#245五阶段合入、actual6df新492/13安装/Python通过后关闭。Owner仅接受该单批准/bypass例外，见[账本](docs/runbook/[RUNBOOK]_Windows_CI_Performance_Acceptance.md)。

#255实际3f0b7d12继承main761，同已测树，13安装/Python通过。8.3.2预升仅改VERSION/badge/A6，未发行。批准、CI、线程、bypass与空批准见[8.3.1账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_1_Release_Readiness.md)。

[已停止的路线](docs/INDEX.md#已停止的工作路线)不自动恢复，原授权不沿用。新问题从当前 main 另立项。[#222](plans/222-communication-kit/INDEX.md) 已关闭，原件、合同及验收失败仅供查证，不重启插件验收。按 [#269](plans/269-plans-path-unification/INDEX.md) 迁入 plans，旧路径无兼容。

Agent承担授权技术操作，Owner补必要信息、作实质决定/授权及成品最终接受；五授权边界未变复用。独立合成验收须运行证据，Harness自主修复，严格窗口未答不算答复，延期非通过；核心/全计划/接受分记，权限/不可逆/恢复按[执行规范](docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。决策给2–3选项及有理由推荐，待答不默认。

按[文档框架](docs/rule/[STANDARD]_Documentation_Framework.md)和[原意规范](docs/rule/[STANDARD]_AI_Engineering_Intent.md)定位唯一原意。小任务用 Issue。新复杂任务读 plans/<Work-ID>-<slug>/ 的 INTENT、DESIGN、PLAN，按需 REPORT。三正本用正文互链，不套原制 YAML 或 INDEX。原制任务沿 INDEX、主 PLAN/REPORT 和原独立 INTENT 查证，旧合同与冻结来源不动。文档检查运行 node scripts/document-harness.mjs。

Harness验文档、来源和闭包；#258合入复验、批准缺口及推广决定见[REPORT](plans/257-task-documentation/[REPORT]_Task_Documentation.md)。

INTENT验收与限制见[REPORT](plans/263-intent-mechanism/[REPORT]_Intent_Mechanism.md)。

## 开发流程

从核实的 origin/main 建独立工作树，[短期分支](CONTRIBUTING.md)默认 `feature/<Issue>-<slug>`。首推逐候选核全部写入地址和引用，独审全部新增历史、PR 文案及披露范围的去标识结果，Owner 单独确认精确 SHA、目标与范围。变化须重审并重新确认。遵循文档框架和[提交规范](docs/rule/[STANDARD]_Commit_Message_Convention.md)。

普通与获准发行的 PR 共用门禁，平台人工批准数为 0。同一 base/head/合并树须独立 Review、Validation 通过，Main 签回，Owner 明确委托合并。严格同步最新 main、无冲突、讨论解决且本次 PR 四项指定来源检查全成功才可合入。禁强推和绕过。未获关单委托仅用 `Refs`。

仅普通、低风险、同范围工作可复用委托。Codex 复核门禁，绑定精确 head 执行普通 Merge commit。漂移即停，响应不明先回读。核双亲、树、main 历史与适用 CI。

`A6 / Check` 必需，仅用事件 base 检查器。触发须实质同步根 AGENTS.md，例外须当前 head 非作者专项签核。常规执行 npm test、npm run validate、npm run smoke:codex 和真实 Python 检查。MPA 本地仅核文档与文件一致性，不运行插件测试或安装。

普通 PR 保持 VERSION 和 badge。main 的 VERSION 改动或手动调度可触发发行。按[发布操作](docs/runbook/[RUNBOOK]_Release_Operations.md)另核验收与授权，草稿先行，安装核验后发布并读回。正确发行不重复触发。

Codex latest canary 的技能路径须按同一提示文本的 Skill roots 表展开别名，再核对实际缓存与仓库作用域；缺失映射或路径越界须失败。兼容 canary 不改变 0.147.0 验收基线，实际复验见 [迁移验收记录](docs/runbook/[RUNBOOK]_ChatGPT_Codex_Migration_Acceptance.md)。

结构校验与发布安装复查使用相同的严格校验，项目指令只从根 AGENTS.md 加载。

历史#190公开v8.0.0与桌面缺项见[记录](docs/runbook/[RUNBOOK]_Portable_Migration_Release_Readiness.md)。

## Codex 会话维护

用户明确请求会话归档、推荐标题或重命名当前任务时，读取并遵循 [会话维护规则](.agents/references/session-maintenance.md)。引用、示例、否定和机制讨论不触发；普通任务“收尾”按实际对象处理。

## 品牌与图标

仓库主标用 Owner 选定的 A（MJ＋斜向模块连接），插件用已批准的 D 风格。Communication 复用第二轮 D“地球＋清晰文字”，为 ASD-STE100 意象的原创 MJ 图标。修改读取[品牌规范](docs/rule/[STANDARD]_Brand_Identity.md)并用 [mp-design-icon](.agents/skills/mp-design-icon/SKILL.md)。20 项开发技能仅仓内。新增候选先选后接入，已有批准复用。#203/#204 前三插件随 v8.1.1 发布，资源、安装、演练及缺项见[品牌验收](docs/runbook/[RUNBOOK]_Brand_Identity_Acceptance.md)，不追认历史验收或批准。

8.1.1授权、三张截图与门禁见[发布记录](docs/runbook/[RUNBOOK]_Marketplace_8_1_1_Release_Readiness.md)，未展示项不补。

Learning Evidence PR2/3 本机及手动 GitHub 能力曾暂存于 scripts/learning-evidence，旧包字节未改。PR4 原子迁入插件并删除暂存。保存、基线、身份、关联、恢复、导入导出及归档按记录契约，测试显式隔离库，阶段验收见原账本。

Learning Evidence PR3 的同一共用接口提供显式范围的完整 PR 评论发布、未知结果回读和缺段恢复，以及手动增量收集。收集先判定人/任务/时间范围再保存正文，翻页须观察连续稳定清单；失败保留已确认范围的快照与旧完成游标。工程验收使用独立临时库及替身 gh，真实账号权限、客户端和 GitHub 非作者批准另记，PR4 迁移只改变包归属，冻结共用模块内容保持。

Learning Record Check 按[记录/API契约](docs/spec/[SPEC]_Learning_Evidence_Record_And_API.md)及[指南](docs/guide/[GUIDE]_Learning_Evidence_Kit.md)执行：复用明确的记录/任务选择；只有库路径、身份或cwd时停止，不枚举并擅选唯一/最新原件。先取选定原件并判断本人/任务/KU/版本适用性，再读取应用材料或实现；身份不适用立即停止。Stage2须手动请求、当前版本、本人解释及既有验证材料齐备，缺前提不调查或制造替代证据；新材料须新手动触发。新增条目用实际代理、当前技能/上下文、真实动作和时钟；原学习元数据保留不可改写原件/历史，账号未知可null，不据Git猜测。[8.2.0账本](docs/runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)分开记候选、入口资格、批准、发布与收尾。

Learning Evidence 历史分包、8.2.0 排除 HTML 及原验收边界见[发布账本](docs/runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)。

## Communication 工具准备（历史）

Epic #222 PR2仅准备Communication提交/版本scope和图标工具；实际基线为Diagram、Learning、Explain、HTML四包六技能。缺Communication manifest时apply/DryRun必须零写入失败。D地球＋文字图标已获Owner选择并在PR3原子接入；旧失败见[品牌验收](docs/runbook/[RUNBOOK]_Brand_Identity_Acceptance.md)。Q3当时确认四包、HTML另发；2026-10-15本次整体发布已替代该旧范围。PR4已准备未发布8.3.0，Communication尚未正式公开；当前head批准及阶段依赖仍须满足。

## HTML Guide Kit 阶段实施

HTML.40用private Job先归属再启动、完整owned退出屏障及失败保目录，原15s/判准/POSIX保持。835资源同已验候选。#274 当时计划 OPEN，现已关闭。D01延期、效果未测，Owner仅接受原.37。回执归Issue/外部封存，不递归证据PR。

[Epic #217](https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/217)历史三阶段/worktree/codex授权。#221 merge70267a5复验/#218关闭，#226 d106e766同72cdd08树、0.1.0/第二轮A/七安装四Python复验/#219关闭。#231 merge71e2同head树、CI全P/reviews空。保留批准缺项，不bypass或指定审查人。

初版 guide 合同见[ADR](docs/adr/[ADR]_HTML_Guide_Kit_Addition.md)及[SPEC](docs/spec/[SPEC]_HTML_Guide_Kit_Acceptance.md)：仅显式$html-guide-kit:guide，Read、中文/原术语、聊天文本新建。实际读材料/明确快照，分原料/核验背景/构造，保原文、定位、冲突/缺口。每次2–3不同读者/任务/问题及推荐理由，明确选择或修改确认才编排；默认/推荐/预选/沉默/超时/无关/消失非确认，未答保同一待确认，不锁宿主。深度随材料；按需演示/模拟/自检含操作、变化、结果、反馈、恢复、理由/误区和重试；无可靠判准给有界参考，不评分/长期掌握。不修订/比较/审查，不输出HTML/代码/文件/制作步骤或越权；仅SKILL及两参考，无Owner路径/研究治理依赖。

HTML22/71e2合并复验/批准缺项保；开发5包7技能/4显式/3自然/20repo-only，市场8.3.0/其他不变。源23–34失败/有限UI保。35/0ed工程346/13安装6PythonP，10UUID20C全7P1F2U4N、10未发/0post/0cross，无路径断言F；Work3C含指南/本地Codex1C待选仅有限证据，双端整体U/自有复原。36仅FW一span区分一步与多步断言，entry/ID保持；36/a47d3dff工程346/13安装6PythonP，model/双端N，见§76。Refs #217/#220。

现实效果另测NOT_MEASURED；原生接口已可用，源20 Work三轮有限路径独立通过、Codex应用另三轮有限路径独立通过；普通Chat入口不可用。原生空返回/超时/关闭未执行，CLI不替代。核心可分段交付，延期不当通过，当时#220/Epic开放、Owner接受独立。控制修正/来源/准确会话及历史见[RUNBOOK](docs/runbook/[RUNBOOK]_HTML_Guide_Kit_Acceptance.md)§11–42；不继承旧PASS。研究项目只读。

第五轮来源 acf3c9d 的六 fresh 会话/八调用已通过限定 CLI 核心判据：七次自然完成、一次执行器超时保留；九条新核验、两次限定离线共享及原件/生成信息均经独立核对。四轮原失败、两次策略拒绝、换行格式差异和幂等重放分别保留，不称所有调用成功。原移交仅按十二项未变资源闭包沿用并限已有本地 Git exclude；原生提问仍延期、桌面/Side Chat 未运行，实际保护合入、发布和 Owner 最终接受待各自证据。完整入口资格与限制见上述 Learning Evidence 验收账本。

Learning 8.2.0 历史收尾：main/tag/published v8.2.0为ebc4bdc3三包五技能；#234同步2c0a831与#235预升3af6837实际合入，各八精确安装/实际Python通过，develop8.2.1仍未发布。#236/98068a8已收敛当前记录，原A6例外失败、正常摘要修复与空reviews保留，不追认批准；immutable配置UNKNOWN、Release immutable=false。详见[8.2.0账本](docs/runbook/[RUNBOOK]_Marketplace_8_2_0_Release_Readiness.md)与[收尾回执](docs/runbook/evidence/learning-evidence-8-2-0-closeout.json)；原生延期、桌面/Side Chat及效果未测、Owner接受按当时记录。#215、#209 均已关闭，不追认修复。

Communication PR3/PR4历史普通继承、运行资源身份、8.2.1→8.3.0准备和当时四包/HTML另发边界保留于[验收账本](docs/runbook/[RUNBOOK]_Communication_Kit_Acceptance.md)及[8.3账本](docs/runbook/[RUNBOOK]_Marketplace_8_3_0_Release_Readiness.md)。旧CLI PARTIAL/有限UI/批准及阶段未完成按原记录，不由后续公开追认，Refs #222。

收尾原日志见[证据](docs/runbook/evidence/communication-kit-2026-10-13-closeout-sync-01.json)；原字节保留，AI审查不替代GitHub批准。

PR4继承空白修复检查完整PR范围；冻结计划、来源及原失败证据保留原字节。

PR1 #223已实际合入develop bca7b5c（2026-10-13，源5a9d845同树）；reviews=[]不追认独立批准。本分支普通同步，Refs #222。
