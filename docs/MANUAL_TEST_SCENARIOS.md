# Dark Read – scenariusze testów manualnych (PL/EN)

**Wersja dokumentu:** 2026-03 · Zgodne z aktualnym flow (jedna belka nawigacji, eksport przez **Udostępnij**, upload = analiza **pierwszego** pliku w kolejce).

**Powiązane:** [HUMAN_TESTING_GUIDE.md](./HUMAN_TESTING_GUIDE.md) · [TEST_RUN_RECORD.md](./TEST_RUN_RECORD.md)

---

## Jak prowadzić test

1. Dla każdego kroku zapisz: **PASS** / **FAIL** / **SKIP** (np. brak mikrofonu na web).
2. Przy **FAIL**: numer kroku, *oczekiwane*, *faktyczne*, zrzut ekranu.
3. **Priorytet release:** oznaczony 🔴 — musi być PASS na **Androidzie (urządzenie lub emulator)**.

---

## Przygotowanie środowiska

| # | Działanie | Oczekiwany wynik |
|---|-----------|------------------|
| P.1 | `npm run verify:upload` | TypeScript + smoke + expo-doctor = PASS |
| P.2 | `npm run build:docs` | Istnieją `docs/public/index.html`, `privacy-policy.html`, `terms-of-use.html` |
| P.3 | **Android:** `npm start` → **a** (emulator) lub QR w Expo Go | Aplikacja się uruchamia bez czerwonego ekranu błędu |
| P.4 | **Web (opcjonalnie):** `npm run web` → w pasku adresu Chrome: `http://localhost:8082` | Onboarding widoczny; tło ciemne (#07070c), nie białe |
| P.5 | Czysty start (opcjonalnie) | Ustawienia → aplikacja → **Wyczyść dane** lub odinstaluj i zainstaluj ponownie |

---

## 1. Onboarding i zgoda prawna 🔴

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 1.1 | Pierwsze uruchomienie | Ekran: **Dark Read**, tagline, karty języka (🇬🇧 / 🇵🇱), tryb dwujęzyczny (PRO), **KONTYNUUJ** / **CONTINUE**, **Pomiń** / **Skip** |
| 1.2 | Wybierz **Polski**, **KONTYNUUJ** | Ekran **Ważna informacja** po polsku |
| 1.3 | **Rozumiem i akceptuję** | Wejście do appki; dolny pasek: **Nagrywaj**, **Wgraj**, **Statystyki**, **Nauka** (tylko **jeden** pasek) |
| 1.4 | (Opcja) Reset danych, wybierz **English** → CONTINUE → accept | Cały UI po angielsku: Record, Upload, Insights, Learn |
| 1.5 | **Skip** na onboardingu | Nadal pojawia się ekran zgody prawnej przed wejściem do appki |

---

## 2. Nawigacja 🔴

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 2.1 | Dotknij kolejno: Wgraj → Statystyki → Nauka → Nagrywaj | Każda zakładka się otwiera; **aktywna** pozycja wizualnie wyróżniona na **jednym** dolnym pasku |
| 2.2 | Upewnij się, że **nie ma dwóch** identycznych belek nawigacji jedna pod drugą | Tylko jedna „kapsuła” na dole |

---

## 3. Nagrywaj / Record 🔴

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 3.1 | Zakładka Nagrywaj | Nagłówek „Nagrywaj” / „Record”, orb, przycisk **Nagrywaj** / **Record**, karty metryk, pasek sygnału **Gotowy** / **Ready** |
| 3.2 | **Nagrywaj** (pierwszy raz) | System pyta o mikrofon; po zgodzie — przycisk **Stop**, sygnał **Nagrywanie…** / **Recording…** |
| 3.3 | Odmowa mikrofonu (test) | **Alert** z komunikatem o potrzebie dostępu (PL/EN), brak crasha |
| 3.4 | **Stop** po kilku sekundach | Ekran ładowania analizy, potem raport: podsumowanie, taktyki, oś czasu |
| 3.5 | Na raporcie **EKSPORTUJ RAPORT** / **EXPORT REPORT** | Przejście do ekranu eksportu **tego** raportu (nazwa pliku widoczna) |

---

## 4. Upload / Wgraj 🔴

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 4.1 | Zakładka Wgraj | Strefa dodania audio, opis formatów (mp3, m4a, …) |
| 4.2 | Dotknij strefy → wybierz plik audio | Plik na liście **Kolejka** z językiem (EN/PL) |
| 4.3 | **ANALIZUJ WSZYSTKO** / **ANALYSE ALL** | Start analizy **pierwszego** pliku; po sukcesie ten plik **znika z kolejki** |
| 4.4 | Drugi plik w kolejce | Po zakończeniu pierwszej analizy i powrocie na Wgraj — drugi plik nadal w kolejce; ponowne **ANALIZUJ** przetwarza go jako pierwszy |

---

## 5. Statystyki / Insights

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 5.1 | Przed pierwszą analizą | Karta „Ten tydzień” z tekstem zachęcającym do pierwszej analizy |
| 5.2 | Po ≥1 analizie | Liczba **Analiz**, raportów i taktyk **zmienia się** sensownie (nie zawsze „42”) |
| 5.3 | Link **O aplikacji** / **About this app** (na dole ekranu) | Ekran: wersja, opis, przyciski **Polityka prywatności** / **Regulamin** (otwierają przeglądarkę), **Wstecz** |

---

## 6. Nauka / Learn

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 6.1 | Lista taktyk, filtry kategorii, pole **Szukaj** | Widok czytelny, przewijanie działa nad dolnym paskiem |
| 6.2 | Zmiana kategorii (np. NLP) | Lista się filtruje |
| 6.3 | Wpisanie tekstu w szukaj | Filtrowanie po nazwie (PL/EN) |

---

## 7. Eksport 🔴

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 7.1 | Wejście z raportu (eksport) | Górny pasek: **Wstecz** / **Back**, tytuł eksportu, karta z nazwą raportu |
| 7.2 | Format **PDF** → **Udostępnij** / **Share** | Sheet systemowy udostępniania; po sukcesie **Udostępniono** / **Shared** |
| 7.3 | **CSV** → **Udostępnij** | Udostępnianie pliku CSV (nie tylko zmiana etykiety przycisku) |
| 7.4 | **TXT** → **Udostępnij** | Udostępnianie pliku TXT |
| 7.5 | **Wstecz** z eksportu | Powrót do poprzedniego ekranu |
| 7.6 | Eksport bez raportu (świeża instalacja, bez analizy) | Komunikat **Brak raportu** + możliwość **Wstecz** |

---

## 8. Spójność języka

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 8.1 | Cała ścieżka PL | Brak angielskich nagłówków na głównych ekranach (oprócz skrótów PDF/CSV/TXT jeśli tak zostawione) |
| 8.2 | Cała ścieżka EN | Analogicznie po angielsku |

---

## 9. Wygląd i stabilność

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 9.1 | Tylko **pion** (portrait) | Layout nie „pęka” |
| 9.2 | Motyw | Ciemne tło (~**#07070c**), akcent koralowy, czytelny tekst |
| 9.3 | Splash / ikona | Zgodne z brandingiem, brak białego flasha na web (jeśli testujesz web) |
| 9.4 | 5 min swobodnego klikania | Brak czerwonego ekranu React, brak zawieszenia |

---

## 10. Hosting prawny (poza aplikacją)

| Krok | Działanie | Oczekiwany wynik |
|------|-----------|------------------|
| 10.1 | Otwórz w przeglądarce URL **index.html** po deployu | Strona z linkami do Privacy i Terms |
| 10.2 | **privacy-policy.html** | Pełna treść polityki, czytelna na telefonie |
| 10.3 | **terms-of-use.html** | Pełny regulamin |

---

## Szybka checklist przed wydaniem

- [ ] 🔴 Android: nagrywanie → raport → eksport PDF (Share)
- [ ] 🔴 Upload → analiza → kolejka się zmniejsza
- [ ] 🔴 Jeden dolny pasek nawigacji
- [ ] PL i EN — osobno przetestowane lub potwierdzone
- [ ] URL privacy policy **publiczny** i działający (Play Console)
- [ ] `npm run verify:upload` = PASS

---

*Koniec scenariuszy. Zapisz wyniki w [TEST_RUN_RECORD.md](./TEST_RUN_RECORD.md).*
