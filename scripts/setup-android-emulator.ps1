# Instalacja Android Studio + SDK + emulator + AVD BEZ uprawnien admin i BEZ uruchamiania GUI.
# 1) Android Studio ZIP -> %LOCALAPPDATA%\Programs\android-studio
# 2) Jesli brak SDK: command-line tools -> sdkmanager (licenses, platform-tools, emulator, system-image) -> avdmanager (create AVD)
# Po skrypcie od razu dziala: .\scripts\run-android-emulator.ps1 (bez otwierania Android Studio).

$ErrorActionPreference = 'Stop'

$sdkRoot = "$env:LOCALAPPDATA\Android\Sdk"
$installBase = "$env:LOCALAPPDATA\Programs"
$androidStudioDir = Join-Path $installBase "android-studio"
$studioExe = Join-Path $androidStudioDir "bin\studio64.exe"
$emulatorExe = Join-Path $sdkRoot "emulator\emulator.exe"

# ----- Czesc 1: Android Studio (ZIP) -----
if (-not (Test-Path $studioExe)) {
    $zipUrl = "https://edgedl.me.gvt1.com/android/studio/ide-zips/2025.3.2.6/android-studio-panda2-windows.zip"
    $zipPath = Join-Path $env:TEMP "android-studio-panda2-windows.zip"
    if (-not (Test-Path $installBase)) { New-Item -ItemType Directory -Path $installBase -Force | Out-Null }

    Write-Host "1. Pobieranie Android Studio (ZIP, ~1.4 GB) bez admin..." -ForegroundColor Cyan
    try {
        $ProgressPreference = 'SilentlyContinue'
        Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath -UseBasicParsing
    } catch {
        Write-Host "Blad pobierania: $_" -ForegroundColor Red
        exit 1
    }

    Write-Host "2. Rozpakowywanie Android Studio do $installBase ..." -ForegroundColor Cyan
    Expand-Archive -Path $zipPath -DestinationPath $installBase -Force
    Remove-Item -Path $zipPath -Force -ErrorAction SilentlyContinue

    if (-not (Test-Path $studioExe)) {
        Write-Host "Po rozpakowaniu nie znaleziono: $studioExe" -ForegroundColor Red
        exit 1
    }
    Write-Host "   Android Studio: $androidStudioDir" -ForegroundColor Green
} else {
    Write-Host "Android Studio juz zainstalowany: $androidStudioDir" -ForegroundColor Green
}

# ----- Czesc 2: SDK + emulator + AVD (CLI, bez GUI) -----
if (Test-Path $emulatorExe) {
    $avds = @(& $emulatorExe -list-avds 2>$null)
    if ($avds -and $avds.Count -gt 0) {
        Write-Host "SDK i AVD juz gotowe. Uruchom: .\scripts\run-android-emulator.ps1" -ForegroundColor Green
        exit 0
    }
}

Write-Host "3. Instalacja SDK + emulatora z linii polecen (bez GUI)..." -ForegroundColor Cyan
if (-not (Test-Path $sdkRoot)) { New-Item -ItemType Directory -Path $sdkRoot -Force | Out-Null }

$cmdlineZipUrl = "https://dl.google.com/android/repository/commandlinetools-win-14742923_latest.zip"
$cmdlineZipPath = Join-Path $env:TEMP "commandlinetools-win-$PID.zip"

if (-not (Test-Path (Join-Path $sdkRoot "cmdline-tools\latest\bin\sdkmanager.bat"))) {
    Write-Host "   Pobieranie command-line tools (~150 MB)..." -ForegroundColor Gray
    Invoke-WebRequest -Uri $cmdlineZipUrl -OutFile $cmdlineZipPath -UseBasicParsing
    Expand-Archive -Path $cmdlineZipPath -DestinationPath $sdkRoot -Force
    Remove-Item -Path $cmdlineZipPath -Force -ErrorAction SilentlyContinue

    # Struktura: Sdk/cmdline-tools/ ma bin, lib, ... -> przenosimy do Sdk/cmdline-tools/latest/
    $ct = Join-Path $sdkRoot "cmdline-tools"
    $latest = Join-Path $ct "latest"
    if (-not (Test-Path $latest)) {
        New-Item -ItemType Directory -Path $latest -Force | Out-Null
        Get-ChildItem -Path $ct | Where-Object { $_.Name -ne 'latest' } | Move-Item -Destination $latest -Force
    }
}

$sdkmanager = Join-Path $sdkRoot "cmdline-tools\latest\bin\sdkmanager.bat"
$avdmanager = Join-Path $sdkRoot "cmdline-tools\latest\bin\avdmanager.bat"
if (-not (Test-Path $sdkmanager)) {
    $sdkmanager = Join-Path $sdkRoot "cmdline-tools\bin\sdkmanager.bat"
    $avdmanager = Join-Path $sdkRoot "cmdline-tools\bin\avdmanager.bat"
}
$env:ANDROID_HOME = $sdkRoot
# sdkmanager/avdmanager wymagaja Javy - uzyj JBR z Android Studio
$jbr = Join-Path $androidStudioDir "jbr"
if (Test-Path (Join-Path $jbr "bin\java.exe")) { $env:JAVA_HOME = $jbr }

if (-not (Test-Path $sdkmanager)) {
    Write-Host "Brak sdkmanager: $sdkmanager" -ForegroundColor Red
    exit 1
}

# Akceptacja licencji (nieinteraktywna)
Write-Host "   Akceptacja licencji SDK..." -ForegroundColor Gray
$yes = ("y" + [Environment]::NewLine) * 20
$yes | & $sdkmanager --sdk_root=$sdkRoot --licenses 2>$null
# Drugi raz bez pipe, zeby ewentualnie dopisac brakujace
& $sdkmanager --sdk_root=$sdkRoot --licenses 2>&1 | Out-Null

# Instalacja: platform-tools, emulator, platform 34, system-image (API 34, Google APIs, x86_64)
Write-Host "   Instalacja platform-tools, emulatora, Android 34, obrazu systemu..." -ForegroundColor Gray
& $sdkmanager --sdk_root=$sdkRoot "platform-tools" "emulator" "platforms;android-34" "system-images;android-34;google_apis;x86_64"

if (-not (Test-Path $emulatorExe)) {
    Write-Host "Po instalacji brak: $emulatorExe" -ForegroundColor Red
    exit 1
}

# Utworzenie AVD (jesli brak)
$avds = @(& $emulatorExe -list-avds 2>$null)
if (-not $avds -or $avds.Count -eq 0) {
    Write-Host "4. Tworzenie AVD (Pixel 6, API 34)..." -ForegroundColor Cyan
    # echo no = nie tworzyc custom hardware profile
    "no" | & $avdmanager --sdk_root=$sdkRoot create avd -n "Pixel_6_API_34" -k "system-images;android-34;google_apis;x86_64" -d "pixel_6" -f
}

Write-Host "Gotowe (od A do Z, bez admin, bez GUI)." -ForegroundColor Green
Write-Host "Uruchom: .\scripts\run-android-emulator.ps1" -ForegroundColor Cyan
Write-Host "Z Expo:  .\scripts\run-android-emulator.ps1 -Expo" -ForegroundColor Cyan
