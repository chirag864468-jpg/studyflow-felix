$ErrorActionPreference = 'Stop'
$repoUrl = 'https://github.com/chirag864468-jpg/studyflow-felix.git'
$source = (Get-Location).Path
$temp = Join-Path $env:TEMP 'studyflow-felix-publish'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw 'Git is not installed. Install Git for Windows, then run this script again.'
}
if (Test-Path $temp) { Remove-Item $temp -Recurse -Force }

git clone $repoUrl $temp
if ($LASTEXITCODE -ne 0) { throw 'Could not clone the GitHub repository. Check GitHub sign-in/access.' }

Get-ChildItem -LiteralPath $source -Force | Where-Object { $_.Name -notin @('.git','node_modules','dist') } | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $temp -Recurse -Force
}

Push-Location $temp
try {
  git add -A
  git commit -m 'Deploy combined StudyFlow and FELIX workspace'
  if ($LASTEXITCODE -ne 0) { throw 'Git commit failed. Configure your Git name/email if this is the first commit.' }
  git push -u origin HEAD
  if ($LASTEXITCODE -ne 0) { throw 'Git push failed. Complete GitHub authentication and retry.' }
} finally {
  Pop-Location
}
Write-Host 'Source pushed to GitHub. The repository is ready for Render Blueprint deployment.' -ForegroundColor Green
