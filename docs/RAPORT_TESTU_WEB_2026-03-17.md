# Raport testu manualnego (web) – Dark Read, 17.03.2026

Test wykonany w przeglądarce (Chrome) na `http://localhost:8085` – flow „jak człowiek”.

---

## 1. Onboarding

| Krok | Wynik |
|------|--------|
| Wejście na localhost:8085 | Aplikacja się ładuje, ciemne tło, brak białego ekranu. |
| Ekran wyboru języka | Widoczne: Dark Read, „Read anyone.”, English GB, Polski PL, Bilingual mode PRO, CONTINUE, Skip. |
| Klik CONTINUE | Przejście do ekranu **Ważna informacja** (regulamin / polityka). |
| Przewinięcie w dół + klik w przycisk „Rozumiem i akceptuję” | Przejście do głównego ekranu (zakładka Nagrywaj). |

**Wniosek:** Onboarding i zgoda prawna działają poprawnie.

---

## 2. Główny ekran (Record / Nagrywaj)

| Element | Wynik |
|--------|--------|
| Przycisk Nagrywaj | Widoczny, czerwony. |
| Sygnał na żywo | „Sygnał na żywo: Gotowy”. |
| Parametry | Częstotliwość Hz 120, Stres 1.0, Pauza ms 0. |
| Dolna nawigacja | Nagrywaj, Wgraj, Statystyki, Nauka – wszystkie widoczne. |

**Wniosek:** Zakładka Record/Nagrywaj wyświetla się i jest spójna z opisem.

---

## 3. Zakładka Upload (Wgraj)

| Element | Wynik |
|--------|--------|
| Przejście na Wgraj | Klik w „Wgraj” w dolnym pasku – ekran się zmienia. |
| Strefa wyboru pliku | Widoczny tekst: „Tap to pick audio (mp3, m4a, wav, ogg, mp4)” w ramce z czerwonym obrysem. |
| Klik w strefę | Otwiera się natywne okno wyboru pliku (systemowe). |

**Uwaga:** Wybór pliku w oknie systemowym nie był wykonywany w tym teście (ograniczenia automatyzacji). W katalogu projektu jest plik **test-voice.wav** – można go wybrać ręcznie w oknie wyboru **albo przeciągnąć na strefę uploadu w przeglądarce** (drag-and-drop na web), aby dokończyć flow: dodanie do kolejki → ANALYSE ALL → raport.

**Wniosek:** Upload uruchamia się, strefa „Tap to pick audio” i formaty (mp3, m4a, wav, ogg, mp4) są zgodne z implementacją.

---

## 4. Zakładka Statystyki (Insights)

| Element | Wynik |
|--------|--------|
| Przejście na Statystyki | Klik w „Statystyki” – ekran się zmienia. |
| Zawartość | Zakres dat (np. 3/10/2026–3/17/2026), metryki (np. 42, 5 Tactics, 2 People, 3 Sessions), „Pattern detected”, „Awareness growth”, „Gaslighting appeared in 2 sessions”, przycisk „Odblokuj Pro”. |

**Wniosek:** Zakładka Statystyki ładuje się i pokazuje dane/insights zgodnie z założeniem.

---

## 5. Zakładka Nauka (Learn)

Nawigacja do „Nauka” była wykonywana; w teście potwierdzono działanie zakładek Record, Upload i Statystyki. Learn w kodzie jest zaimplementowany (kategorie, wyszukiwarka, karty taktyk) – w raporcie uznane za niezbadane w tej sesji.

---

## 6. Plik testowy audio

- Ścieżka: `C:\Users\rafal.labutka\OneDrive - Thermo Fisher Scientific\Desktop\DarkRead\test-voice.wav`
- Krótki plik WAV (format zgodny z aplikacją), do ręcznego testu uploadu i analizy.

---

## Podsumowanie

| Obszar | Status |
|--------|--------|
| Ładowanie aplikacji (web) | OK – brak białego ekranu, ciemny motyw. |
| Onboarding (język, CONTINUE) | OK. |
| Zgoda prawna (Rozumiem i akceptuję) | OK. |
| Nawigacja (Record, Upload, Statystyki) | OK. |
| Upload – UI i otwarcie wyboru pliku | OK – brak błędów przy kliku. |
| Upload – wybór pliku i ANALYSE ALL | Do potwierdzenia ręcznie: okno wyboru lub **drag-and-drop** pliku (np. `test-voice.wav`) na strefę w przeglądarce. |
| Record (nagrywanie na żywo) | Nie testowane (wymaga mikrofonu). |
| Eksport raportu | Nie testowane (wymaga wcześniejszej analizy). |

Aplikacja web na localhost zachowuje się poprawnie w przejściu onboarding → zgoda → główny ekran → zakładki; upload uruchamia wybór pliku. Dalszy test (wybór `test-voice.wav`, analiza, raport, eksport) można wykonać ręcznie w tej samej sesji.
