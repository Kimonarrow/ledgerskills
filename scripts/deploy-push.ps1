<#
  One-shot deploy: set the GitHub owner from your authenticated gh session,
  regenerate + validate the marketplace, and create + push both repos.

  Prereq: you have run `gh auth login` (in any terminal) and it succeeded.
  Run from anywhere:  pwsh ledgerskills/scripts/deploy-push.ps1
#>
$ErrorActionPreference = 'Stop'

$publicDir  = Split-Path -Parent (Split-Path -Parent $PSCommandPath)   # .../ledgerskills
$privateDir = Join-Path (Split-Path -Parent $publicDir) 'ledgerskills-pro'

Write-Host "Public repo dir : $publicDir"
Write-Host "Private repo dir: $privateDir"

# 1. Confirm gh auth
gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Error "Not authenticated. Run 'gh auth login' first (GitHub.com -> HTTPS -> web browser), then re-run this script."
  exit 1
}
$owner = (gh api user --jq .login).Trim()
if (-not $owner) { Write-Error "Could not read GitHub username."; exit 1 }
Write-Host "Authenticated as: $owner"

# 2. Set brand owner, regen, validate
Set-Location $publicDir
node scripts/set-owner.mjs $owner
node scripts/gen-marketplace.mjs
node scripts/validate.mjs
if ($LASTEXITCODE -ne 0) { Write-Error "Validation failed - fix before pushing."; exit 1 }

# 3. Commit the deploy-config change (if any)
git add -A
if (-not (git diff --cached --quiet; $?)) {
  git commit -m "chore: set GitHub owner for deploy" | Out-Null
  Write-Host "Committed deploy-config change."
}

# 4. Create + push public repo (idempotent)
gh repo view "$owner/ledgerskills" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  gh repo create "$owner/ledgerskills" --public --source $publicDir --remote origin --push
} else {
  git remote remove origin 2>$null
  git remote add origin "https://github.com/$owner/ledgerskills.git"
  git push -u origin main
}
Write-Host "Public repo pushed: https://github.com/$owner/ledgerskills"

# 5. Create + push private repo (idempotent)
Set-Location $privateDir
gh repo view "$owner/ledgerskills-pro" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  gh repo create "$owner/ledgerskills-pro" --private --source $privateDir --remote origin --push
} else {
  git remote remove origin 2>$null
  git remote add origin "https://github.com/$owner/ledgerskills-pro.git"
  git push -u origin main
}
Write-Host "Private repo pushed: https://github.com/$owner/ledgerskills-pro"

Write-Host ""
Write-Host "Done. Next (see docs/DEPLOY.md):"
Write-Host "  - Smoke test:  /plugin marketplace add $owner/ledgerskills"
Write-Host "  - Cloudflare Pages: connect the ledgerskills repo (root 'site', build 'npm run build', output 'dist', NODE_VERSION=24)"
Write-Host "  - Buttondown + Polar setup"
