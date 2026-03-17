#Requires -Version 5.1
<#
.SYNOPSIS
  Wypisuje gotowe kroki i teksty do wklejenia (GitHub Pages, Play Console).
  Uruchom: .\scripts\pokaz-kroki-play.ps1
  Opcjonalnie: -RepoOwner TWOJ_LOGIN -RepoName DarkRead (wtedy URL polityki jest gotowy).
#>
param(
  [string]$RepoOwner = 'OWNER',
  [string]$RepoName = 'REPO'
)

$policyUrl = "https://${RepoOwner}.github.io/${RepoName}/privacy-policy.html"
$termsUrl  = "https://${RepoOwner}.github.io/${RepoName}/terms-of-use.html"

Write-Host ''
Write-Host '=== Dark Read - gotowe do wklejenia ===' -ForegroundColor Cyan
Write-Host ''
Write-Host '1. URL polityki (Play Console -> Policy -> Privacy policy):' -ForegroundColor Yellow
Write-Host "   $policyUrl"
Write-Host ''
Write-Host '2. URL regulaminu (opcjonalnie, w opisie lub na stronie):' -ForegroundColor Yellow
Write-Host "   $termsUrl"
Write-Host ''
Write-Host '3. GitHub: Settings -> Pages -> Source = GitHub Actions.' -ForegroundColor Yellow
Write-Host '4. Play Console: Policy -> wklej URL z pkt 1; Kontakt -> email, WWW opcjonalnie.' -ForegroundColor Yellow
Write-Host '5. Build AAB: npx eas-cli login; npm run build:production' -ForegroundColor Yellow
Write-Host ''
Write-Host 'Aby miec gotowy URL, uruchom z parametrami:' -ForegroundColor Gray
Write-Host "   .\scripts\pokaz-kroki-play.ps1 -RepoOwner TWOJ_LOGIN -RepoName $RepoName" -ForegroundColor Gray
Write-Host ''
