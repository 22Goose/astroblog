param(
    [string]$Message = "publish: update blog"
)

$ErrorActionPreference = "Stop"

pnpm format-posts
if ($LASTEXITCODE -ne 0) { throw "Post formatting failed." }

pnpm build
if ($LASTEXITCODE -ne 0) { throw "Site build failed." }

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 1) {
    git commit -m $Message
    if ($LASTEXITCODE -ne 0) { throw "Git commit failed." }
}
elseif ($LASTEXITCODE -ne 0) { throw "Git diff failed." }

git push
if ($LASTEXITCODE -ne 0) { throw "Git push failed." }
