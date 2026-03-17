# Uruchamia emulator Android i (opcjonalnie) Expo w projekcie Dark Read.
# Wymaga: Android Studio z SDK + co najmniej jeden AVD (Virtual Device).
# Uzycie: .\scripts\run-android-emulator.ps1          # tylko emulator
#         .\scripts\run-android-emulator.ps1 -Expo   # emulator + expo start --android

param([switch]$Expo)

$sdk = $env:ANDROID_HOME
if (-not $sdk) { $sdk = "$env:LOCALAPPDATA\Android\Sdk" }
$emulator = Join-Path $sdk "emulator\emulator.exe"
$adb = Join-Path $sdk "platform-tools\adb.exe"

if (-not (Test-Path $emulator)) {
    Write-Host "Brak emulatora. Zainstaluj Android Studio i w pierwszym uruchomieniu wybierz Standard setup." -ForegroundColor Red
    Write-Host "Albo uruchom: .\scripts\setup-android-emulator.ps1" -ForegroundColor Yellow
    exit 1
}

# Lista AVD (emulator -list-avds)
$avds = @(& $emulator -list-avds 2>$null)
if (-not $avds -or $avds.Count -eq 0) {
    Write-Host "Brak AVD. W Android Studio: Tools -> Device Manager -> Create Device (np. Pixel 6, API 34)." -ForegroundColor Yellow
    exit 1
}

$avdName = $avds[0]
Write-Host "Uruchamiam emulator: $avdName" -ForegroundColor Cyan
Start-Process -FilePath $emulator -ArgumentList "-avd", $avdName -WindowStyle Normal

# Czekaj na boot (adb get-state returns device)
Write-Host "Czekam na boot (do 120 s)..." -ForegroundColor Gray
$deadline = (Get-Date).AddSeconds(120)
do {
    Start-Sleep -Seconds 3
    if (Test-Path $adb) {
        $state = & $adb get-state 2>$null
        if ($state -eq "device") { Write-Host "Emulator gotowy." -ForegroundColor Green; break }
    }
    if ((Get-Date) -gt $deadline) { Write-Host "Timeout. Uruchom Expo recznie: npm run android" -ForegroundColor Yellow; break }
} while ($true)

if ($Expo) {
    $darkRead = Split-Path $PSScriptRoot -Parent
    Set-Location $darkRead
    Write-Host "Uruchamiam Expo (android) w $darkRead" -ForegroundColor Cyan
    & npx expo start --android
}
