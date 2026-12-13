param([string]$m = "Update $(Get-Date -Format 'yyyy-MM-dd HH:mm')")
git add .
git commit -m $m
git pull --no-rebase
git push
