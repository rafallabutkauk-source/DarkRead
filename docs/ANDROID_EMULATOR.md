# Emulator Android do testów Dark Read

Asystent wykonuje wszystkie kroki: instalacja (bez uprawnień admin), uruchomienie emulatora + Expo (gdy SDK/AVD są gotowe).

---

## 1. Instalacja (bez administratora, bez GUI)

Jeden skrypt robi wszystko (Android Studio ZIP + SDK + emulator + AVD z linii poleceń):

```powershell
.\scripts\setup-android-emulator.ps1
```

- **Faza 1:** Pobiera Android Studio (ZIP ~1,4 GB) i rozpakowuje do `%LOCALAPPDATA%\Programs\android-studio`. Nie wymaga uprawnień administratora.
- **Faza 2:** Gdy brak SDK – pobiera command-line tools, instaluje przez `sdkmanager` (platform-tools, emulator, Android 34, obraz systemu), akceptuje licencje, tworzy AVD „Pixel_6_API_34”. **Nie trzeba uruchamiać Android Studio ani kreatora.**

Po zakończeniu od razu działają: `.\scripts\run-android-emulator.ps1` oraz `.\scripts\run-android-emulator.ps1 -Expo`. Android Studio (GUI) możesz uruchomić opcjonalnie: `%LOCALAPPDATA%\Programs\android-studio\bin\studio64.exe`.

---

## 2. Uruchomienie emulatora i aplikacji

Gdy SDK i co najmniej jeden AVD są gotowe:

```powershell
# Tylko emulator (okno emulatora)
.\scripts\run-android-emulator.ps1

# Emulator + Expo (aplikacja Dark Read na emulatorze)
.\scripts\run-android-emulator.ps1 -Expo
```

Skrypt:

- ustawia ścieżkę SDK (`%LOCALAPPDATA%\Android\Sdk`, ewentualnie `ANDROID_HOME`),
- uruchamia pierwszy dostępny AVD,
- czeka na boot (adb get-state),
- z `-Expo`: uruchamia `npx expo start --android` w katalogu projektu.

---

## 3. Co asystent może zrobić

- **Uruchomić** `setup-android-emulator.ps1` (instalacja Android Studio z ZIP do katalogu użytkownika, bez admin).
- **Uruchomić** `run-android-emulator.ps1 -Expo` — gdy SDK i AVD już są; wtedy aplikacja pojawi się na emulatorze.
- **Nie może** samodzielnie „klikać” w emulatorze ani zweryfikować wizualnie ekranów — do pełnych testów manualnych (MANUAL_TEST_SCENARIOS.md) nadal potrzebne jest przejście scenariuszy przez Ciebie na emulatorze lub telefonie.

Po uruchomieniu z `-Expo` możesz samodzielnie przejść scenariusze z `docs/MANUAL_TEST_SCENARIOS.md` i odznaczyć outcome.
