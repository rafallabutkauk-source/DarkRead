# Co dokładnie zrobiono 16.03.2025 + jak ulepszyć asystenta + instalacja na innym PC

---

## 1. Dokładnie co dzisiaj było zrobione

### 1.1 Android Studio bez uprawnień administratora

- **Problem:** Instalacja przez `winget install Google.AndroidStudio` może wymagać lub kojarzyć się z uprawnieniami admin.
- **Rozwiązanie:** Instalacja z **oficjalnego ZIP** („No .exe installer”) z developer.android.com.
- **Pliki:**
  - `scripts/setup-android-emulator.ps1` – skrypt instalacji (opis poniżej).
  - `docs/ANDROID_EMULATOR.md` – zaktualizowany opis (instalacja bez admin).

**Działanie skryptu:**
1. Pobiera `android-studio-panda2-windows.zip` (~1,4 GB) z `edgedl.me.gvt1.com`.
2. Rozpakowuje do `%LOCALAPPDATA%\Programs\android-studio` (tylko katalog użytkownika).
3. Uruchomienie IDE: `%LOCALAPPDATA%\Programs\android-studio\bin\studio64.exe`.

### 1.2 Dokończenie „od A do Z” – SDK i emulator bez GUI

- **Problem:** Po zainstalowaniu ZIP użytkownik musiał ręcznie uruchomić Android Studio i wybrać „Standard setup”, żeby pobrać SDK.
- **Rozwiązanie:** Druga faza w `setup-android-emulator.ps1`: **command-line tools** + `sdkmanager` + `avdmanager` – pełna instalacja SDK, emulatora i AVD **bez uruchamiania GUI**.

**Działanie (faza 2 skryptu):**
1. Tworzy `%LOCALAPPDATA%\Android\Sdk`, jeśli nie istnieje.
2. Pobiera `commandlinetools-win-14742923_latest.zip` (~150 MB) z dl.google.com.
3. Rozpakowuje i układa katalogi tak, aby `Sdk\cmdline-tools\latest\bin\sdkmanager.bat` istniał (zgodnie z dokumentacją Android).
4. Uruchamia `sdkmanager --licenses` (akceptacja licencji z pipem „y”).
5. Instaluje pakiety: `platform-tools`, `emulator`, `platforms;android-34`, `system-images;android-34;google_apis;x86_64`.
6. Tworzy AVD: `avdmanager create avd -n Pixel_6_API_34 -k "system-images;android-34;google_apis;x86_64" -d "pixel_6" -f` (bez pytania „custom hardware” – pipe `no`).

**Efekt:** Po jednym uruchomieniu `setup-android-emulator.ps1` można od razu używać `run-android-emulator.ps1` (z `-Expo` lub bez) – **bez otwierania Android Studio**.

### 1.3 Poprawki w skrypcie

- **PowerShell:** ciąg z `-Expo` w cudzysłowie był interpretowany jako parametr – zmieniono na apostrofy: `'Potem: ... -Expo'`.
- **Zablokowany plik:** przy ponownym uruchomieniu zip w `%TEMP%` mógł być zablokowany przez inny proces – pobieranie zapisuje teraz do pliku z `$PID` w nazwie (`commandlinetools-win-$PID.zip`), żeby uniknąć konfliktów.

### 1.4 Wcześniejsze elementy z tego dnia (DODATKI_2025-03-16)

- Live preview w Cursorze (tasks, `start-web-with-marker.js`, Simple Browser, `runOn: folderOpen`).
- MCP filesystem w `~/.cursor/mcp.json`.
- `~/.cursor/NARZEDZIA_MCP_I_SKILLS.md` – lista MCP/skilli/reguł i kiedy asystent co uruchamia.
- Sekcja TOOLS w `~/.cursor/.cursorrules` – wywołanie automatyczne „by need”, w tym Apply-GlobalCursorSetup, emulator Android.
- Szablon `~/.cursor/AGENTS.md.template` i skrypt `~/.cursor/scripts/Apply-GlobalCursorSetup.ps1` (-Force).
- Jarvis: MCP Memory (`jarvis.jsonl`), `jarvis_loop.py`, `~/.cursor/memory/`, `JARVIS_ARCHITEKTURA.md`.
- Weryfikacja Dark Read: `npm run typecheck`, `npm run smoke`, `docs/VERIFICATION_REPORT.md`.

---

## 2. Jak ulepszyć pracę asystenta (żeby działał jeszcze lepiej)

### 2.1 Zasady, które już padły – utrwalenie

1. **Zawsze kończyć „od A do Z”**  
   Nie zostawiać na użytkowniku kroków w stylu „uruchom to ręcznie”. Jeśli da się zautomatyzować (np. SDK przez CLI) – zrobić to w skrypcie i przetestować.

2. **Szukać rozwiązań, gdy coś się nie dokończy**  
   Np. „musisz raz uruchomić Android Studio” → sprawdzić dokumentację → dodać `sdkmanager`/`avdmanager` i dopisać fazę w skrypcie.

3. **Po napisaniu skryptu – od razu go uruchomić**  
   Wykryć błędy (np. składnia PowerShell, zablokowany plik), poprawić i powtórzyć do skutku (w rozsądnych granicach czasu).

### 2.2 Propozycje ulepszeń

| Obszar | Ulepszenie |
|--------|------------|
| **Długie zadania** | Dla instalacji trwających >5 min: albo uruchamiać w tle i opisać w dokumencie „uruchom to w terminalu i poczekaj”, albo podzielić na mniejsze skrypty (np. `setup-android-studio-only.ps1`, `setup-android-sdk-only.ps1`) i dokumentować kolejność. |
| **Błędy i retry** | W skryptach: przy błędzie pobierania/rozpakowania wypisać dokładny komunikat i sugerować „uruchom ponownie ten skrypt”. Przy blokadzie pliku – używać unikalnych nazw (np. `$PID`) lub kopii. |
| **Dokumentacja skryptu** | W każdym skrypcie na górze: cel, wymagania (np. PowerShell 5+, sieć), ścieżki (np. `%LOCALAPPDATA%\...`), co zrobić przy błędzie. |
| **Instalacja na innym PC** | Jeden plik typu „INSTALACJA_NA_INNY_PC.md” (jak ten) z listą plików do skopiowania i jedną sekwencją poleceń. |
| **Wersje i URL-e** | W skrypcie zapisać w zmiennych wersję Android Studio i command-line tools (już jest); przy przenoszeniu na inny PC ewentualnie sprawdzić, czy URL-e są aktualne (strona developer.android.com/studio). |
| **Asystent** | W regułach/AGENTS.md: „Zadania wykonuj do końca (A–Z). Gdy zostaje krok manualny – poszukaj w dokumentacji/CLI sposobu na automatyzację.” |

### 2.3 Co dopisać do .cursorrules lub AGENTS.md

- „Kończ zadania od A do Z; nie zostawiaj kroków typu ‚uruchom to ręcznie’ bez próby automatyzacji.”
- „Po dodaniu skryptu instalacyjnego uruchom go (lub jego krytyczną część) i popraw błędy.”
- „Długie instalacje (>5 min): albo uruchom w tle i opisz w dokumencie, albo podziel na mniejsze skrypty z jasną kolejnością.”

---

## 3. Instalacja na innym komputerze

### 3.1 Założenia

- Windows 10/11, konto **bez** uprawnień administratora (instalacja w katalogu użytkownika).
- Cursor (lub VS Code) do pracy z projektem.
- Projekt Dark Read (lub inny z tymi samymi skryptami) skopiowany na ten PC.

### 3.2 Co skopiować z obecnego komputera

**Z projektu (np. Dark Read):**
- `scripts/setup-android-emulator.ps1`
- `scripts/run-android-emulator.ps1`
- `docs/ANDROID_EMULATOR.md` (opcjonalnie: ten plik `DZIENNIK_2025-03-16_ORAZ_INSTALACJA_NA_INNY_PC.md`)

**Jeśli chcesz mieć ten sam „globalny” setup Cursora (MCP, reguły, live preview itd.):**
- Z `%USERPROFILE%\.cursor\` (lub `~/.cursor/`):
  - `mcp.json`
  - `.cursorrules`
  - `NARZEDZIA_MCP_I_SKILLS.md`
  - `scripts/Apply-GlobalCursorSetup.ps1`
  - `AGENTS.md.template`
  - katalog `memory/` (pusty lub z `jarvis.jsonl`)
  - `JARVIS_ARCHITEKTURA.md` (jeśli używasz Jarvis)
- Z projektu Dark Read: `.vscode/tasks.json`, `.vscode/settings.json`, `scripts/start-web-with-marker.js` (dla live preview).

### 3.3 Kolejność na nowym PC

**A. Tylko emulator Android (bez admin, bez GUI)**

1. Skopiuj na nowy PC co najmniej:
   - `scripts/setup-android-emulator.ps1`
   - `scripts/run-android-emulator.ps1`
2. Otwórz PowerShell w katalogu projektu (tam, gdzie jest `scripts/`).
3. Wykonaj:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   .\scripts\setup-android-emulator.ps1
   ```
4. Poczekaj: pobranie Android Studio (~1,4 GB) + command-line tools (~150 MB) + pakiety SDK (kilka GB). Łącznie ok. 15–30 min w zależności od łącza.
5. Po zakończeniu:
   ```powershell
   .\scripts\run-android-emulator.ps1
   ```
   lub z Expo:
   ```powershell
   .\scripts\run-android-emulator.ps1 -Expo
   ```

**B. Globalny setup Cursora**

1. Skopiuj zawartość `~/.cursor/` jak w sekcji 3.2.
2. W nowym projekcie (lub w tym samym):
   ```powershell
   & "$env:USERPROFILE\.cursor\scripts\Apply-GlobalCursorSetup.ps1" -Force
   ```
   (skopiuje `.cursorrules` i w razie braku utworzy `AGENTS.md` z szablonu).

**C. Live preview w Cursorze (projekt Dark Read)**

1. Skopiuj `.vscode/tasks.json`, `.vscode/settings.json`, `scripts/start-web-with-marker.js`.
2. W Cursorze: Otwórz folder projektu; jeśli `task.allowAutomaticTasks` jest `on`, task „Live Preview” może uruchomić się przy otwarciu folderu.
3. Ręcznie: Terminal → Run Task → „Live Preview”.

### 3.4 Ścieżki (niezależne od użytkownika)

Na nowym PC będą takie same, o ile użytkownik nie zmienia zmiennych środowiskowych:

- Android Studio: `%LOCALAPPDATA%\Programs\android-studio`
- SDK: `%LOCALAPPDATA%\Android\Sdk`
- AVD (domyślna lokalizacja): w profilu użytkownika (Android/Sdk + avd w .android).

Nie trzeba ustawiać `ANDROID_HOME` – skrypt `run-android-emulator.ps1` używa `%LOCALAPPDATA%\Android\Sdk`, gdy zmienna nie jest ustawiona.

### 3.5 Gdy coś nie działa

- **„Brak sdkmanager”** – uruchom ponownie `setup-android-emulator.ps1`; sprawdź, czy w `%LOCALAPPDATA%\Android\Sdk\cmdline-tools\latest\bin\` są pliki `sdkmanager.bat`, `avdmanager.bat`.
- **„Brak emulatora”** – upewnij się, że faza 2 skryptu dobiegła końca (instalacja pakietów SDK może trwać długo). Sprawdź obecność `%LOCALAPPDATA%\Android\Sdk\emulator\emulator.exe`.
- **„Brak AVD”** – skrypt tworzy `Pixel_6_API_34`; jeśli uruchamiasz tylko fazę 2 ręcznie, wykonaj:
  `"no" | & "%LOCALAPPDATA%\Android\Sdk\cmdline-tools\latest\bin\avdmanager.bat" --sdk_root="%LOCALAPPDATA%\Android\Sdk" create avd -n Pixel_6_API_34 -k "system-images;android-34;google_apis;x86_64" -d "pixel_6" -f`
- **Zablokowany plik przy ponownym uruchomieniu** – skrypt używa `commandlinetools-win-$PID.zip`; zamknij inne okna PowerShell i uruchom skrypt jeszcze raz.

---

## 4. Krótkie podsumowanie

- **Zrobiono:** Android Studio bez admin (ZIP) + pełna instalacja SDK i AVD z linii poleceń (bez GUI), poprawki skryptu, dokumentacja.
- **Ulepszenia:** Kończenie zadań A–Z, szukanie automatyzacji zamiast kroków ręcznych, uruchamianie i poprawianie skryptów, jeden dokument „na inny PC”.
- **Na inny PC:** Skopiować `scripts/setup-android-emulator.ps1` i `run-android-emulator.ps1` (oraz opcjonalnie cały `~/.cursor/` i .vscode), uruchomić `setup-android-emulator.ps1` raz, potem `run-android-emulator.ps1` lub `run-android-emulator.ps1 -Expo`.
