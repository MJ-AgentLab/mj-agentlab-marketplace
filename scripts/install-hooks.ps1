<#
.SYNOPSIS
    Install git hooks for mj-agentlab-marketplace

.DESCRIPTION
    Installs two hooks:
      1. commit-msg — validates a SINGLE commit subject at commit time
         (inline PATTERN regex; legacy)
      2. pre-push   — validates ALL about-to-push commit subjects in
         batch by delegating to scripts/validate-commits.sh (catches
         violations introduced via amend / cherry-pick / rebase that
         bypassed commit-msg, AND batches that aren't caught one-by-one)

    Handles both regular .git directory and bare repo + worktree
    setup (where .git is a pointer file).

.EXAMPLE
    .\scripts\install-hooks.ps1
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

# Linked worktrees normally share the common repository's hooks. Ask Git for
# its effective path and leave configured hook managers entirely alone.
if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot ".git"))) { throw "Missing project .git" }
$null = & git -C $ProjectRoot config --get core.hooksPath
if ($LASTEXITCODE -eq 0) { throw "Custom core.hooksPath configured. Keep the existing hook manager." }
if ($LASTEXITCODE -ne 1) { throw "Cannot inspect core.hooksPath" }
$HooksDir = & git -C $ProjectRoot rev-parse --path-format=absolute --git-path hooks
if ($LASTEXITCODE -ne 0 -or -not $HooksDir -or -not [IO.Path]::IsPathRooted($HooksDir)) {
    throw "Cannot resolve Git hooks directory"
}
$HookFile = Join-Path $HooksDir "commit-msg"

$HookContent = @'
#!/bin/sh
# commit-msg hook: validate commit message format
# Format: <type>(<scope>): <summary>

MSG=$(head -1 "$1")

# Allow merge commits
if echo "$MSG" | grep -qE "^Merge "; then
  exit 0
fi

PATTERN='^(feat|fix|perf|refactor|test|docs|infra)\((learn-kit|diagram-kit|explain-kit|html-guide-kit|communication-kit|marketplace|ci|scripts|deps|infra|docs-rule|docs-adr|docs-guide|docs-runbook|docs-spec|release)\): .{1,72}$'

if ! echo "$MSG" | grep -qE "$PATTERN"; then
  echo ""
  echo "ERROR: Commit message does not match required format."
  echo ""
  echo "  Expected: <type>(<scope>): <summary>"
  echo ""
  echo "  Types:  feat | fix | perf | refactor | test | docs | infra"
  echo "  Scopes (v4.x): learn-kit | diagram-kit | explain-kit | html-guide-kit | communication-kit | marketplace | ci | scripts | deps | infra | docs-rule | docs-adr | docs-guide | docs-runbook | docs-spec | release"
  echo ""
  echo "  See docs/rule/[STANDARD]_Commit_Message_Convention.md for the canonical whitelist."
  echo ""
  echo "  Your message: $MSG"
  echo ""
  exit 1
fi
'@

# ============================================================================
# pre-push hook — batch validation via scripts/validate-commits.sh
# ============================================================================
$PrePushFile = Join-Path $HooksDir "pre-push"

$PrePushContent = @'
#!/bin/sh
# pre-push hook: validate ALL about-to-push commit subjects in batch.
# Delegates to scripts/validate-commits.sh — single source of validation logic
# (so PATTERN never drifts between hooks and the standalone validator).
#
# git pre-push stdin format (one line per ref):
#   <local ref> <local sha> <remote ref> <remote sha>
# For a brand-new branch (no remote yet), <remote sha> is 0000000000...

REPO_ROOT=$(git rev-parse --show-toplevel) || exit 1
VALIDATOR="$REPO_ROOT/scripts/validate-commits.sh"

if [ ! -r "$VALIDATOR" ]; then
  echo "pre-push hook: missing $VALIDATOR" >&2
  exit 1
fi

ZERO='0000000000000000000000000000000000000000'
EXIT=0

while read -r LOCAL_REF LOCAL_SHA REMOTE_REF REMOTE_SHA; do
  # Skip deletions (local sha = 0)
  if [ "$LOCAL_SHA" = "$ZERO" ]; then
    continue
  fi

  if [ "$REMOTE_SHA" = "$ZERO" ]; then
    # First push needs an actual tracking ref. Never fall back to an empty range.
    BASE=$(git rev-parse --verify 'refs/remotes/origin/main^{commit}') || {
      echo "pre-push hook: fetch origin/main before the first push" >&2
      exit 1
    }
    RANGE="$BASE..$LOCAL_SHA"
  else
    # Existing branch — validate only the newly added commits
    RANGE="$REMOTE_SHA..$LOCAL_SHA"
  fi

  # Run validator; if it exits non-zero, fail the push
  sh "$VALIDATOR" "$RANGE"
  if [ $? -ne 0 ]; then
    EXIT=1
  fi
done

if [ $EXIT -ne 0 ]; then
  echo ""
  echo "pre-push hook: validation failed. Check the Git range and commit subjects."
fi

exit $EXIT
'@

# Check both destinations before writing either. Preserve existing local hooks,
# including earlier installer versions, until the owner has reviewed them.
$Hooks = [ordered]@{ $HookFile = $HookContent; $PrePushFile = $PrePushContent }
foreach ($File in $Hooks.Keys) {
    $Content = $Hooks[$File].Replace("`r`n", "`n")
    if ((Test-Path -LiteralPath $File) -and [IO.File]::ReadAllText($File) -cne $Content) {
        throw "Refusing to replace existing hook: $File"
    }
}
[IO.Directory]::CreateDirectory($HooksDir) | Out-Null
foreach ($File in $Hooks.Keys) {
    if (-not (Test-Path -LiteralPath $File)) {
        $Stream = [IO.File]::Open($File, [IO.FileMode]::CreateNew)
        try {
            $Bytes = [Text.Encoding]::UTF8.GetBytes($Hooks[$File].Replace("`r`n", "`n"))
            $Stream.Write($Bytes, 0, $Bytes.Length)
        } finally { $Stream.Dispose() }
    }
    if ($env:OS -ne "Windows_NT") {
        & chmod +x -- $File
        if ($LASTEXITCODE -ne 0) { throw "Cannot make hook executable: $File" }
    }
}

Write-Host "Installed commit-msg hook to: $HookFile" -ForegroundColor Green
Write-Host "Installed pre-push  hook to: $PrePushFile" -ForegroundColor Green
Write-Host ""
Write-Host "Validation format: <type>(<scope>): <summary>" -ForegroundColor White
Write-Host "  Types:  feat | fix | perf | refactor | test | docs | infra" -ForegroundColor White
Write-Host "  Scopes (v4.x): learn-kit | diagram-kit | explain-kit | html-guide-kit | communication-kit | marketplace | ci | scripts | deps | infra | docs-rule | docs-adr | docs-guide | docs-runbook | docs-spec | release" -ForegroundColor White
Write-Host "  Canonical: docs/rule/[STANDARD]_Commit_Message_Convention.md" -ForegroundColor White
Write-Host ""
Write-Host "Hook semantics:" -ForegroundColor White
Write-Host "  commit-msg : validates 1 commit subject inline (PATTERN duplicated in hook)" -ForegroundColor White
Write-Host "  pre-push   : validates ALL push-range commits via scripts/validate-commits.sh" -ForegroundColor White
Write-Host "               (batch check; catches amend/cherry-pick/rebase slips)" -ForegroundColor White
