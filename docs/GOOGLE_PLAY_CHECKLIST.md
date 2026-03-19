# Google Play – checklist przed wrzuceniem (każdy szczegół)

Przejdź punkt po punkcie przed wysłaniem aplikacji do sklepu.

**Automatyzacja (workflowy, API, konto usługi):** [GOOGLE_PLAY_PELNA_AUTOMATYZACJA.md](GOOGLE_PLAY_PELNA_AUTOMATYZACJA.md).

---

## 1. Konfiguracja projektu

| # | Element | Gdzie sprawdzić | Status |
|---|--------|-----------------|--------|
| 1.1 | `app.json`: `version` (np. 1.0.0) | `app.json` → `expo.version` | |
| 1.2 | `app.json`: `android.package` (np. com.darkread.app) | `app.json` → `expo.android.package` | |
| 1.3 | `app.json`: `android.versionCode` (integer, np. 1) | `app.json` → `expo.android.versionCode` | |
| 1.4 | `eas.json`: profil `production` z `app-bundle` | `eas.json` → `build.production.android.buildType` | |
| 1.5 | EAS project: `eas init` / projectId w `app.config.js` lub `app.json` (jeśli używasz) | Expo account + `eas.json` | |

---

## 2. Zasoby graficzne

| # | Element | Wymaganie | Ścieżka / uwagi |
|---|--------|-----------|-----------------|
| 2.1 | Ikona aplikacji 1024×1024 (Expo) | PNG | `assets/icon.png` |
| 2.2 | Android adaptive icon: foreground, background, monochrome | PNG | `app.json` → android.adaptiveIcon |
| 2.3 | Splash | Obraz + kolor tła | `app.json` → splash |
| 2.4 | Play Store: ikona 512×512 | Do uploadu w Play Console | Wyeksportuj z `icon.png` |
| 2.5 | Feature Graphic 1024×500 | JPG/PNG w Play Console | `docs/STORE_LISTING.md` |
| 2.6 | Screenshots (min. 2) | Telefon; zalecane 4–8 | Emulator lub urządzenie fizyczne |

---

## 3. Uprawnienia Android

| # | Uprawnienie | Powód w aplikacji | Deklaracja |
|---|-------------|-------------------|------------|
| 3.1 | RECORD_AUDIO | Nagrywanie w zakładce Record | expo-av (automatycznie) |
| 3.2 | READ_EXTERNAL_STORAGE / READ_MEDIA_AUDIO | Wybór plików audio w Upload | expo-document-picker |
| 3.3 | Inne (np. WRITE dla eksportu) | Zapis/udostępnianie PDF/CSV/TXT | expo-print, expo-sharing |
| 3.4 | Opis w Play Console | Dla każdego uprawnienia „sensitive” krótki opis po angielsku (i opcjonalnie PL) | Wypełnij w Console |

---

## 4. Polityka prywatności

| # | Element | Status |
|---|--------|--------|
| 4.1 | Plik polityki (EN + PL) | `docs/PRIVACY_POLICY.md` |
| 4.2 | Hostowanie pod publicznym URL | GitHub Pages / strona / raw URL |
| 4.3 | Link w Play Console → Policy → Privacy policy | Wklej URL |

---

## 5. Wpis w sklepie (Play Console)

| # | Pole | Źródło |
|---|------|--------|
| 5.1 | Tytuł aplikacji (max 30 znaków) | `docs/STORE_LISTING.md` |
| 5.2 | Krótki opis (max 80 znaków) EN/PL | `docs/STORE_LISTING.md` |
| 5.3 | Pełny opis (max 4000 znaków) EN/PL | `docs/STORE_LISTING.md` |
| 5.4 | Kategoria | Edukacja / Narzędzia / Styl życia |
| 5.5 | Email kontaktowy | Uzupełnij |
| 5.6 | Strona WWW (opcjonalnie) | Uzupełnij |

---

## 6. Build i podpisanie

| # | Kroki | Komendy / uwagi |
|---|--------|------------------|
| 6.1 | Zainstaluj EAS CLI | `npm i -g eas-cli` |
| 6.2 | Zaloguj się | `eas login` |
| 6.3 | Powiąż projekt (jeśli nowy) | `eas init` → wybierz/utwórz projekt |
| 6.4 | Zbuduj AAB (production) | `eas build --platform android --profile production` |
| 6.5 | Po zakończeniu buildu | Pobierz .aab z Expo lub użyj `eas submit` |
| 6.6 | (Opcja) Submit z EAS | `eas submit --platform android --profile production --latest` (wymaga service account JSON z Play Console) |

---

## 7. Dwujęzyczność (PL/EN)

| # | Sprawdzenie | Gdzie |
|---|-------------|--------|
| 7.1 | Wszystkie etykiety z i18n (brak zahardkodowanych) | `src/screens`, `src/components` |
| 7.2 | Onboarding: wybór EN → cała aplikacja po angielsku | Manual test |
| 7.3 | Onboarding: wybór PL → cała aplikacja po polsku | Manual test |
| 7.4 | Klucze: appName, tagline, record, upload, insights, learn, exportReport, noReportToExport, loading, error, itd. | `src/i18n/strings.ts` |

---

## 8. Testy przed wysłaniem

| # | Test | Dokładny scenariusz |
|---|------|----------------------|
| 8.1 | Onboarding EN/PL | `docs/MANUAL_TEST_SCENARIOS.md` § 1 |
| 8.2 | Nawigacja (wszystkie zakładki) | § 2 |
| 8.3 | Record → Stop → Raport → Export | § 3, 7 |
| 8.4 | Upload pliku audio | § 4 |
| 8.5 | Insights, Learn (kategorie, wyszukiwarka) | § 5, 6 |
| 8.6 | Eksport bez raportu → komunikat „No report…” / „Brak raportu…” | § 7.4 |
| 8.7 | Orientacja portrait, ciemny motyw | § 9 |

---

## 9. Wersjonowanie przy kolejnych aktualizacjach

| # | Co zmienić | Gdzie |
|---|------------|--------|
| 9.1 | Zwiększ `version` (np. 1.0.0 → 1.0.1) | `app.json` → `expo.version` |
| 9.2 | Zwiększ `versionCode` o 1 (np. 1 → 2) | `app.json` → `expo.android.versionCode` |
| 9.3 | (Opcja) autoIncrement w EAS | `eas.json` → `build.production.autoIncrement: true` |

---

## 10. Po wgraniu AAB do Play Console

| # | W Console | Uwagi |
|---|-----------|--------|
| 10.1 | Wypełnij „Content rating” (kwestionariusz) | Zwykle bez przemocy, bez treści dla dorosłych |
| 10.2 | „Target audience” (grupa wiekowa) | Np. 13+ lub według polityki |
| 10.3 | „News app” / „COVID” – zaznacz NIE (jeśli nie dotyczy) | |
| 10.4 | „Ads” – aplikacja zawiera reklamy? NIE (jeśli nie ma) | |
| 10.5 | „Data safety” – jakie dane zbierasz (audio, lokalne) | Opisz zgodnie z PRIVACY_POLICY |
| 10.6 | Wybierz track (internal / closed / open / production) | Najpierw internal do testów |

---

*Odznacz każdy punkt po sprawdzeniu. Przed pierwszym wydaniem przejdź całą listę.*
