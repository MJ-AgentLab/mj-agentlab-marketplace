---
name: mp-git-branch
description: "Use to create a marketplace branch with an isolated Git worktree / 创建分支; inspect base and workspace state and execute the authorized creation."
---

# mp-git-branch

核对 git status、git worktree list、远端目标 SHA 和真实保护，保持其他工作区与未提交成果不变。成功获取并核实 origin/main 后按[执行规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)用 git worktree add -b 派生独立短期分支。默认 feature/<Issue>-<slug>，修复、文档和维护也可用 fix/、docs/、chore/。核对实际分支、基准、Issue 和干净状态。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
