---
name: mp-git-push
description: "Use to push a reviewed marketplace feature branch / 推送; check upstream, commit subjects and hooks, then execute the authorized push."
---

# mp-git-push

核对任务分支、远端、upstream 和公开内容。成功抓取并核实 origin/main 后用 scripts/validate-commits.ps1 或对应 shell 版本验证 refs/remotes/origin/main..HEAD。无法读取基准即停。首次公开推送由 Owner 确认精确 SHA、目标和内容，后续在工作授权内仅普通推送任务分支，核对远端 SHA。主线走 PR，禁止强推和绕过。钩子或 CI 失败先诊断修复。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
