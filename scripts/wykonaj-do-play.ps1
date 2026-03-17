#Requires -Version 5.1
<#
.SYNOPSIS
  Kolejne kroki do publikacji w Google Play (po tym co zrobil agent).
  Uruchom w folderze DarkRead: .\scripts\wykonaj-do-play.ps1
#>
$ErrorActionPreference = 'Stop'
$repoOwner = 'rafallabutkauk-source'
$repoName = 'DarkRead'
$policyUrl = "https://${repoOwner}.github.io/${repoName}/privacy-policy.html"

Write-Host ''
Write-Host '=== Dark Read - wykonaj po kolei ===' -ForegroundColor Cyan
Write-Host ''

Write-Host 'Krok 1: Push na GitHub (jesli jeszcze nie)' -ForegroundColor Yellow
Write-Host '  Zaloguj sie do GitHub w oknie Credential Manager / przegladarce, potem:' -ForegroundColor Gray
Write-Host '  git push -u origin master' -ForegroundColor White
Write-Host '  Nacisnij Enter gdy push sie wykona (albo juz wczesniej zrobiles)...' -ForegroundColor Gray
Read-Host

Write-Host ''
Write-Host 'Krok 2: EAS login + build AAB' -ForegroundColor Yellow
Write-Host '  npx eas-cli login' -ForegroundColor White
Write-Host '  npm run build:production' -ForegroundColor White
Write-Host '  Nacisnij Enter gdy zalogujesz i uruchomisz build (lub zrob to w osobnym terminalu)...' -ForegroundColor Gray
Read-Host

Write-Host ''
Write-Host 'Krok 3: Play Console (w przegladarce)' -ForegroundColor Yellow
Write-Host "  URL polityki do wklejenia: $policyUrl" -ForegroundColor White
Write-Host '  Otworz: https://play.google.com/console' -ForegroundColor White
Write-Host '  Policy -> Privacy policy -> wklej URL; Kontakt -> email; Release -> wgraj AAB.' -ForegroundColor Gray
Write-Host ''
Write-Host 'Szczegoly: docs\KROKI_W_PRZEGLADARCE.md, GOTOWE.md' -ForegroundColor Gray
Write-Host ''
