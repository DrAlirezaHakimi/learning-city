$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
function Check { if ($LASTEXITCODE -ne 0) { throw "Command failed; stopping." } }
Get-Command git,gh -ErrorAction Stop | Out-Null
gh auth status; Check
$owner = gh api user --jq .login; Check
if ($owner -ne 'DrAlirezaHakimi') { throw "Wrong GitHub account: $owner" }
if (Test-Path .git) { throw 'Existing .git detected; use a fresh extraction.' }
gh repo view DrAlirezaHakimi/learning-city --json name 2>$null
if ($LASTEXITCODE -eq 0) { throw 'Repository already exists; no overwrite.' }
git init -b main; Check
git add --all; Check
git commit -m 'Release Learning City v3.1'; Check
gh repo create DrAlirezaHakimi/learning-city --public --description 'Learning City: Persian and math games for first graders' --source=. --remote=origin --push; Check
Write-Host 'Repository created and pushed. Enable Pages in Settings > Pages > main > / (root), then verify deployment.'
