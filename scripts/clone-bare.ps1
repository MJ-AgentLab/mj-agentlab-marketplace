# mj-agentlab-marketplace-clone-bare.ps1
# 克隆 MJ AgentLab Marketplace 为 Bare Repo + Worktree 结构
# 支持增量模式：项目目录已存在时，跳过初始化，仅添加新 worktree
#
# Usage:
#   .\clone-bare.ps1 -RepoUrl <url> [-Branches "main"]
#
# Examples:
#   # 新成员入职（克隆 main worktree）
#   powershell -ExecutionPolicy Bypass -File .\clone-bare.ps1 -RepoUrl https://github.com/MJ-AgentLab/mj-agentlab-marketplace
#
#   # 获取特定分支
#   powershell -ExecutionPolicy Bypass -File .\clone-bare.ps1 -RepoUrl https://github.com/MJ-AgentLab/mj-agentlab-marketplace -Branches "feature/123-add-version-management"
#
#   # 同时创建多个 worktree
#   powershell -ExecutionPolicy Bypass -File .\clone-bare.ps1 -RepoUrl https://github.com/MJ-AgentLab/mj-agentlab-marketplace -Branches "main,feature/123-example"
#
#   # 增量添加新分支（项目已存在时自动跳过初始化）
#   powershell -ExecutionPolicy Bypass -File .\clone-bare.ps1 -RepoUrl https://github.com/MJ-AgentLab/mj-agentlab-marketplace -Branches "feature/12-add-release-skill"

param(
    [Parameter(Mandatory=$true)]
    [string]$RepoUrl,

    [Parameter(Mandatory=$false)]
    [string]$Branches = "main"
)

$ErrorActionPreference = "Stop"
$BranchList = @($Branches -split "," | ForEach-Object { $_.Trim() })
foreach ($Branch in $BranchList) {
    git check-ref-format --branch $Branch | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Invalid branch name: $Branch" }
}
$ProjectName = ($RepoUrl -split "[/\\]")[-1]

if (Test-Path $ProjectName) {
    Write-Host ">>> Project directory '$ProjectName' already exists, entering incremental mode" -ForegroundColor Yellow
    Set-Location $ProjectName
} else {
    Write-Host ">>> Creating project directory: $ProjectName" -ForegroundColor Cyan
    mkdir $ProjectName | Out-Null
    Set-Location $ProjectName

    Write-Host ">>> Cloning bare repo..." -ForegroundColor Cyan
    git clone --bare $RepoUrl .bare
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "ERROR: git clone --bare failed (exit code: $LASTEXITCODE)" -ForegroundColor Red
        Write-Host "Possible causes:" -ForegroundColor Yellow
        Write-Host "  - Network unreachable or unstable" -ForegroundColor Yellow
        Write-Host "  - SSL certificate verification failed (check proxy/VPN)" -ForegroundColor Yellow
        Write-Host "  - Repository URL is incorrect: $RepoUrl" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Cleaning up empty project directory..." -ForegroundColor Yellow
        Set-Location ..
        Remove-Item -Recurse -Force $ProjectName
        exit 1
    }

    Write-Host ">>> Creating .git pointer..." -ForegroundColor Cyan
    New-Item .git -ItemType File -Value "gitdir: ./.bare" | Out-Null
}

Write-Host ">>> Fetching main and requested branches..." -ForegroundColor Cyan
if (-not (Test-Path -LiteralPath ".bare") -or -not (Test-Path -LiteralPath ".git")) {
    throw "Expected a bare workspace with a .git pointer"
}
$Origin = git remote get-url origin
if ($LASTEXITCODE -ne 0 -or ($Origin -replace '\\', '/') -cne ($RepoUrl -replace '\\', '/')) {
    throw "Workspace origin differs from the requested repository"
}
git config --get-all remote.origin.fetch | Out-Null
if ($LASTEXITCODE -eq 1) {
    git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
}
if ($LASTEXITCODE -ne 0) { throw "Cannot resolve origin fetch configuration" }
# Name main explicitly so a deleted remote branch cannot leave a stale local base.
$Requested = @(@("main") + $BranchList | Select-Object -Unique)
$Refspecs = @($Requested | ForEach-Object { "+refs/heads/${_}:refs/remotes/origin/$_" })
git fetch origin @Refspecs
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "ERROR: git fetch origin failed (exit code: $LASTEXITCODE)" -ForegroundColor Red
    Write-Host "Possible causes:" -ForegroundColor Yellow
    Write-Host "  - Network unreachable or unstable" -ForegroundColor Yellow
    Write-Host "  - SSL certificate verification failed (check proxy/VPN)" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Preflight the whole request before adding any worktree. Never reset local refs.
$Tips = @{}
foreach ($Branch in $Requested) {
    $Remote = git rev-parse --verify "refs/remotes/origin/$Branch^{commit}"
    if ($LASTEXITCODE -ne 0) { throw "Cannot resolve origin/$Branch" }
    $Tips[$Branch] = $Remote
    $Local = git rev-parse --verify --quiet "refs/heads/$Branch^{commit}"
    if ($LASTEXITCODE -gt 1) { throw "Cannot read local branch '$Branch'" }
    if ($LASTEXITCODE -eq 0 -and $Local -ne $Remote) {
        throw "Local $Branch ($Local) differs from origin/$Branch ($Remote). Local branch preserved. Review before retrying."
    }
}

foreach ($Branch in $BranchList) {
    if (-not (Test-Path -LiteralPath $Branch)) {
        git show-ref --verify --quiet "refs/heads/$Branch"
        if ($LASTEXITCODE -eq 0) {
            git worktree add $Branch $Branch
        } else {
            git worktree add --track -b $Branch $Branch "refs/remotes/origin/$Branch"
        }
        if ($LASTEXITCODE -ne 0) { throw "Failed to add worktree '$Branch'" }
    }
    if (-not (Test-Path -LiteralPath (Join-Path $Branch ".git")) -or
        (git -C $Branch symbolic-ref --quiet HEAD) -cne "refs/heads/$Branch" -or
        (git -C $Branch rev-parse --verify HEAD) -ne $Tips[$Branch]) {
        throw "Worktree '$Branch' does not match the verified origin/$Branch"
    }
    Write-Host "Verified $Branch at $($Tips[$Branch])" -ForegroundColor Green
}

Write-Host "Create a short task branch feature/<Issue>-<slug> from verified origin/main $($Tips['main'])."
Write-Host "Confirm the exact commit SHA, target and public contents with the Owner before the first public push."
Write-Host "Open a PR to main. Do not push directly to main."
