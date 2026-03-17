# Dark Read – raport weryfikacji (działanie + outcome)

Data: 2025-03-16. Weryfikacja automatyczna (typecheck, smoke, przegląd kodu) oraz mapowanie na scenariusze z MANUAL_TEST_SCENARIOS.md.

---

## 1. Testy automatyczne – wynik

| Test | Polecenie | Outcome |
|------|-----------|---------|
| **TypeScript** | `npm run typecheck` | **PASS** – brak błędów kompilacji |
| **Smoke** | `npm run smoke` | **PASS** – app.json, package.json, assets, docs (PRIVACY_POLICY, TERMS_OF_USE, GOOGLE_PLAY_CHECKLIST, MANUAL_TEST_SCENARIOS, STORE_LISTING), App.tsx, src/i18n/strings.ts |

---

## 2. Przepływ aplikacji (kod)

| Scenariusz | Weryfikacja w kodzie | Outcome |
|------------|----------------------|---------|
| **1. Onboarding → Legal → Main** | `RootNavigator`: `!onboardingComplete` → Onboarding; `showLegal` → LegalNotice; else Main + AnalysisReport + Export. Store: `completedOnboarding()`, `acceptLegal()`, persist w AsyncStorage. | **OK** – flow zgodny z doc |
| **1.1–1.4 Onboarding** | `OnboardingScreen`: appName, tagline, lang cards (en/pl), bilingual, continue, skip. `t('continue')`, `t('langEn')`, `t('langPl')`. Po KONTYNUUJ: `setLanguage` + `completedOnboarding()`. | **OK** – i18n, przyciski |
| **1.4 Legal** | `LegalNoticeScreen`: legalNoticeTitle, legalNoticeBody, legalAccept. `acceptLegal()` → zapis `legalAcceptedAt`. | **OK** |
| **2. Nawigacja** | `MainTabs`: activeTab record/upload/insights/learn. `BottomNav` + RecordScreen, UploadScreen, InsightsScreen, LearnScreen. | **OK** – 4 zakładki |
| **3. Record** | `RecordScreen`: recordStart/recordStop, liveSignal (Ready/Recording…). `Audio.Recording`, stop → `onAnalysis(uri)`. RootNavigator: `goToAnalysis(uri)` → navigate('AnalysisReport', { audioUri, language, filename }). | **OK** – Record → Stop → raport |
| **3.4–3.5 Raport → Export** | `AnalysisReportScreen`: onExport → navigate('Export', { reportId: 'latest' }). Etykiety: aiSummary, tacticsSection, timeline, exportReport. | **OK** |
| **4. Upload** | `UploadScreen`: analyseAll, DocumentPicker, lista plików (queue). i18n: analyseAll, queued, analysing, done. | **OK** – etykiety i flow w kodzie |
| **5. Insights** | `InsightsScreen`: awarenessLevel, unlockPro, statystyki. | **OK** |
| **6. Learn** | `LearnScreen`: kategorie (all, mindControl, nlp, bodyLang, covert), search, karty taktyk (high, med, low). | **OK** |
| **7. Export** | `ExportScreen`: brak raportu → `t('noReportToExport')`. Z raportem: report, pdf/csv/txt, exportReport, share → `t('shared')`. | **OK** – no report + shared |
| **8. Język** | `strings`: en + pl pełne. useLanguage() z store.language. Wszystkie ekrany używają t()/tStr(). | **OK** – brak zahardkodowanych tekstów w ekranach |
| **9. Motyw** | `theme`: colors.background (#09090c), colors.text, colors.accent. | **OK** – ciemny motyw w stałych |

---

## 3. Mapowanie na MANUAL_TEST_SCENARIOS.md

- **§1 Onboarding i język** – zaimplementowane (OnboardingScreen, LegalNoticeScreen, store, i18n). **Ręcznie:** sprawdzić wyświetlanie PL/EN i przejście do Main.
- **§2 Nawigacja** – MainTabs + BottomNav. **Ręcznie:** przejść po zakładkach, brak crashy.
- **§3 Record** – RecordScreen, uprawnienia Audio, onAnalysis → AnalysisReport. **Ręcznie:** Record → Stop → raport, potem Export.
- **§4 Upload** – UploadScreen, DocumentPicker, kolejka. **Ręcznie:** wybór pliku, ANALYSE ALL.
- **§5 Insights** – InsightsScreen. **Ręcznie:** karta statystyk.
- **§6 Learn** – LearnScreen, kategorie, search. **Ręcznie:** filtrowanie, wyszukiwarka.
- **§7 Eksport** – ExportScreen, noReportToExport, formaty, share, shared. **Ręcznie:** eksport i udostępnienie pliku.
- **§8 Spójność języka** – i18n wszędzie. **Ręcznie:** pełna ścieżka EN i PL.
- **§9 Wygląd** – theme, portrait. **Ręcznie:** orientacja, splash, konsola bez błędów.
- **§10 Checklist Play** – build: `eas build --platform android --profile production`. **Ręcznie:** po przejściu §1–§9.

---

## 4. Podsumowanie

| Warstwa | Status | Uwagi |
|---------|--------|--------|
| Build / typecheck | **PASS** | `npm run typecheck` OK |
| Smoke (pliki, konfig) | **PASS** | `npm run smoke` OK |
| Flow (nawigacja, store) | **OK** | Onboarding → Legal → Main → Record → AnalysisReport → Export |
| i18n (PL/EN) | **OK** | strings.ts, wszystkie ekrany przez t() |
| Scenariusze manualne | **Do wykonania na urządzeniu** | Uruchom `npm start` → Android; przejdź docs/MANUAL_TEST_SCENARIOS.md i odznacz outcome (OK/FAIL) |

**Następny krok:** testy manualne na telefonie/emulatorze według MANUAL_TEST_SCENARIOS.md (kroki 1.1–9.4). Weryfikacja automatyczna nie zastępuje testów na urządzeniu (mikrofon, udostępnianie plików, wygląd).

---

## 5. Emulator Android (dla testów)

- **Instalacja (jednorazowo):** `.\scripts\setup-android-emulator.ps1` — instaluje Android Studio (winget). Potem uruchom raz Android Studio i dokończ Standard setup; opcjonalnie utwórz AVD w Device Manager.
- **Uruchomienie emulatora + app:** `.\scripts\run-android-emulator.ps1 -Expo` — start emulatora i `expo start --android`. Szczegóły: docs/ANDROID_EMULATOR.md.
