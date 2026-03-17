# Dark Read – Scenariusze testów manualnych (PL/EN)

Testy do wykonania **jak człowiek** – każdy krok z oczekiwanym rezultatem (outcome). Aplikacja dwujęzyczna: polski (PL) i angielski (EN).

---

## Przygotowanie

- **Uruchom:** `npm start` → wybierz **Android** (a / emulator lub urządzenie).
- **W przeglądarce (Chrome):** `npm run web` (albo `npx expo start --web --port 8082`). Otwórz w **już otwartym** Chrome adres `http://localhost:8082` (nie wpisuj w wyszukiwarkę – wpisz w pasku adresu i Enter). Wymaga: `npx expo install react-dom react-native-web` (już w projekcie).
- **Czysty stan (opcjonalnie):** Wyczyść dane aplikacji lub odinstaluj i zainstaluj ponownie, żeby zobaczyć onboarding od zera.

---

## 1. Onboarding i wybór języka

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 1.1 | Otwórz aplikację po pierwszej instalacji | Ekran onboardingu: tytuł „Dark Read”, tagline, dwa przyciski języka (English 🇬🇧, Polski 🇵🇱), opcja „Bilingual mode PRO”, CONTINUE, Skip. |
| 1.2 | Kliknij **Polski 🇵🇱** | Zaznaczenie karty „Polski”; etykiety (np. KONTYNUUJ, Pomiń, Tryb dwujęzyczny) w języku polskim. |
| 1.3 | Kliknij **KONTYNUUJ** | Pojawia się ekran **Ważna informacja** / **Important notice** (regulamin i polityka prywatności w skrócie). |
| 1.4 | Kliknij **Rozumiem i akceptuję** / **I understand and accept** | Przejście do głównego ekranu (zakładka Nagrywaj). Cała aplikacja w wybranym języku (PL: Nagrywaj, Wgraj, Statystyki, Nauka; EN: Record, Upload, Insights, Learn). |
| 1.5 | Zamknij aplikację, wyczyść dane, uruchom ponownie. Wybierz **English 🇬🇧** → CONTINUE → I understand and accept | Po wejściu cały interfejs w **angielskim**. |
| 1.6 | (Opcja) Skip bez wyboru języka | Onboarding się kończy; potem ekran zgody prawnej, po akceptacji – wejście do aplikacji. |

---

## 2. Nawigacja i zakładki

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 2.1 | Na głównym ekranie dotknij kolejno: **Upload**, **Insights**, **Learn**, **Record** | Każda zakładka się otwiera; pasek dolny podświetla aktywną zakładkę; brak crashy. |
| 2.2 | W PL: to samo dla **Wgraj**, **Statystyki**, **Nauka**, **Nagrywaj** | To samo – wszystkie etykiety po polsku. |

---

## 3. Ekran Nagrywaj / Record

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 3.1 | Wejdź w zakładkę Record. Sprawdź etykiety (EN) | Przycisk „Record”, Live Signal: „Ready”, etykiety Pitch Hz, Stress, Pause ms. |
| 3.2 | W PL: zakładka Nagrywaj | Przycisk „Nagrywaj”, Sygnał na żywo: „Gotowy”, Częstotliwość Hz, Stres, Pauza ms. |
| 3.3 | Kliknij **Record** (lub **Nagrywaj**) | Prośba o uprawnienie do mikrofonu (jeśli pierwszy raz). Przycisk zmienia się na „Stop”, Live Signal: „Recording…” / „Nagrywanie…”. |
| 3.4 | Kliknij **Stop** | Nagrywanie się zatrzymuje; po chwili przejście do ekranu **Analiza raportu** (Analysing… / Analiza…, potem podsumowanie AI i taktyki). |
| 3.5 | Na ekranie raportu kliknij **EXPORT REPORT** / **EKSPORTUJ RAPORT** | Przejście do ekranu **Eksport** z wyborem PDF/CSV/TXT i przyciskiem eksportu. |

---

## 4. Ekran Upload

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 4.1 | Zakładka Upload / Wgraj | Widoczna etykieta „ANALYSE ALL” / „ANALIZUJ WSZYSTKO”, strefa „drop” na pliki audio. |
| 4.2 | Kliknij w strefę wyboru pliku | Otwiera się wybór pliku (audio/*). Wybierz plik audio. |
| 4.3 | Po wyborze pliku | Plik pojawia się na liście (np. nazwa, status QUEUED / W KOLEJCE). Przycisk ANALYSE ALL dostępny. |
| 4.4 | (Opcja) Kliknij ANALYSE ALL | Dla każdego pliku w kolejce uruchamia się analiza (status ANALYSING); po zakończeniu DONE / GOTOWE. (Implementacja może nawigować do raportu.) |

---

## 5. Ekran Insights / Statystyki

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 5.1 | Zakładka Insights (EN) / Statystyki (PL) | Karta z wynikami (np. Awareness / Poziom świadomości), tygodniowe statystyki, etykieta „Unlock Pro” / „Odblokuj Pro”. |
| 5.2 | Po wykonaniu co najmniej jednej analizy (z Record) | Wartości (np. liczba analiz, procent świadomości) są zaktualizowane. |

---

## 6. Ekran Learn / Nauka

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 6.1 | Zakładka Learn (EN) / Nauka (PL) | Lista kategorii: All/Wszystkie, Mind Control/Kontrola umysłu, NLP, Body Lang./Język ciała, Covert/Ukryte. Pole „Search” / „Szukaj”. Karty taktyk z nazwą, poziomem (HIGH/MED/LOW), cytatem. |
| 6.2 | Zmień kategorię (np. NLP) | Lista taktyk filtruje się do wybranej kategorii. |
| 6.3 | Wpisz tekst w Search / Szukaj | Lista taktyk filtruje się po wpisanym tekście. |

---

## 7. Eksport raportu

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 7.1 | Wejdź w Eksport (z raportu po Record lub z głównego flow) | Nagłówek „Report” / „Raport”, nazwa pliku i język, przyciski PDF, CSV, TXT, podgląd (PDF), przycisk „EXPORT REPORT” / „EKSPORTUJ RAPORT”. |
| 7.2 | Wybierz format (np. CSV, TXT) | Zaznaczenie przycisku formatu; w PL etykiety PDF/CSV/TXT bez zmian (skróty). |
| 7.3 | Kliknij EXPORT REPORT | System udostępnia plik (share) – wybór aplikacji do wysłania/zapisania. Po udanej akcji komunikat „Shared” / „Udostępniono”. |
| 7.4 | Wejdź w Eksport **bez** wcześniejszej analizy (np. po czystej instalacji, bez Record) | Komunikat „No report to export” / „Brak raportu do eksportu”. |

---

## 8. Spójność języka w całej aplikacji

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 8.1 | Ustaw język **EN** w onboardingu; przejdź przez: Onboarding → Record → Insights → Learn → Export (jeśli jest raport) | Wszystkie etykiety, przyciski i komunikaty po **angielsku** (bez polskich słów). |
| 8.2 | Ustaw język **PL**; to samo przejście | Wszystkie etykiety, przyciski i komunikaty po **polsku** (np. Nagrywaj, Wgraj, Statystyki, Nauka, Gotowy, Nagrywanie…, Brak raportu do eksportu, Udostępniono). |
| 8.3 | Sprawdź ekran analizy (Analysing… / Analiza…, AI Summary / Podsumowanie AI, Tactics / Taktyki, Timeline / Oś czasu) | Teksty zgodne z wybranym językiem. |

---

## 9. Wygląd i zachowanie (niezależne od języka)

| Krok | Działanie | Oczekiwany outcome |
|------|-----------|--------------------|
| 9.1 | Orientacja urządzenia | Aplikacja w **portrait**; brak rozwalenia layoutu. |
| 9.2 | Motyw | Ciemny motyw (ciemne tło #09090c, jasny tekst). |
| 9.3 | Splash / ikona | Po uruchomieniu widoczny splash; ikona aplikacji w launcherze zgodna z assets. |
| 9.4 | Brak błędów w konsoli | Przy normalnym przejściu przez flow nie widać czerwonych błędów (React/Expo). |

---

## 10. Szybka checklist przed wydaniem (Google Play)

- [ ] Onboarding: EN i PL wyświetlają się poprawnie.
- [ ] Po wyborze PL cała aplikacja po polsku; po EN – po angielsku.
- [ ] Record → Stop → przejście do raportu analizy.
- [ ] Raport: AI Summary, Tactics, Timeline; przycisk Export prowadzi do ekranu Eksport.
- [ ] Eksport: wybór PDF/CSV/TXT, udostępnienie pliku, komunikat Shared/Udział.
- [ ] Upload: wybór pliku audio, lista, ANALYSE ALL (jeśli zaimplementowane).
- [ ] Insights: karta statystyk i Pro.
- [ ] Learn: kategorie, wyszukiwarka, karty taktyk.
- [ ] Brak zahardkodowanych tekstów (wszystko z i18n).
- [ ] Build release (EAS) buduje się bez błędów.

---

*Po wykonaniu każdego scenariusza odznacz outcome (OK / FAIL). W razie FAIL opisz: krok, oczekiwanie, faktyczny wynik.*

---

## Raport z testów (web, 2026-03-17)

- **Problem:** Biały ekran na localhost:8082 do momentu hydratacji store (RootNavigator zwracał `null`).
- **Poprawka:** Dodany widok ładowania (ActivityIndicator na ciemnym tle) zamiast `null` w `src/navigation/RootNavigator.tsx`.
- **Weryfikacja:** `npm run verify:upload` – PASS (TypeScript, smoke, Expo Doctor).
- **Do zrobienia ręcznie:** Odśwież http://localhost:8082 w Chrome i przejdź scenariusze 1–10 z tej strony (onboarding → zakładki → eksport).
