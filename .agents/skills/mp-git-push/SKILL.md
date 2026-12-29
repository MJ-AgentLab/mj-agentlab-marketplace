---
name: mp-git-push
description: "Use to push a reviewed marketplace feature branch / 推送; check upstream, commit subjects and hooks, then execute the authorized push."
---

# mp-git-push

核对任务分支、远端、upstream 和公开内容。成功抓取并核实 origin/main 后用 scripts/validate-commits.ps1 或对应 shell 版本验证 refs/remotes/origin/main..HEAD。无法读取基准即停。每项工作首次公开推送前，由未参与实施者对拟公开提交、文件和说明做去标识独审，再由 Owner 单独确认精确 SHA、目标及披露范围。候选或范围变化须重新独审并获 Owner 准确确认，旧确认不覆盖新候选。

核对已有 PR 和目标分支，发现意外自动合并请求或状态不明即停。仅按授权普通推送任务分支，回读远端 SHA。拒绝或结果不明先回读，禁止盲重试、强推和绕过。主线走 PR，钩子或 CI 失败先诊断修复。新候选重新审验和签回。

在已有授权范围内由代理执行操作，owner 负责未决事项。需要决定时给出 2–3 个选项、影响及有理由的推荐；必须等待的决定等待答复，推荐不构成批准。详见 [执行与决策规范](../../../docs/rule/[STANDARD]_AI_Engineering_Execution_HITL_Prompt.md)。
