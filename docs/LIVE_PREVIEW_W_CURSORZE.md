# Live preview w Cursorze – realna aplikacja (bez mocków)

Chcesz widzieć **na żywo** w Cursorze to, co faktycznie działa – stronę lub aplikację z Twojego dev servera.

---

## Automatyczny podgląd (bez ręcznych kroków)

**Żeby nic nie robić ręcznie:**

1. Otwórz folder projektu Dark Read w Cursorze.
2. Przy pierwszym otwarciu Cursor może zapytać: **„Allow Automatic Tasks in this Folder?”** → wybierz **Allow** (wystarczy raz).
3. Od razu uruchomi się serwer Expo web i w panelu obok kodu otworzy się **Simple Browser** z adresem `http://localhost:8081` – to **realna** aplikacja (nie mock).

Jeśli automat nie wystartował: `Ctrl+Shift+P` → **Tasks: Run Task** → **Live Preview (auto przy otwarciu folderu)** albo **Live Preview**.

Konfiguracja jest w `.vscode/tasks.json` i `.vscode/settings.json` (zezwolenie na taski automatyczne). Serwer startuje przez `scripts/start-web-with-marker.js`, który uruchamia `npm run web` i daje sygnał „gotowe”, żeby Cursor mógł otworzyć przeglądarkę.

---

## Zasada (ręczny sposób)

1. **Uruchamiasz prawdziwy serwer** (Expo web, Next.js, Vite itd.) – dostajesz adres, np. `http://localhost:8081` lub `http://localhost:3000`.
2. **Ten adres otwierasz w panelu przeglądarki w Cursorze** – widzisz **realny** podgląd (to samo co w zwykłej przeglądarce), nie mock.

---

## Opcja A: Wbudowany „Simple Browser” (bez rozszerzeń)

1. **Otwórz paletę poleceń:** `Ctrl+Shift+P` (Windows/Linux) lub `Cmd+Shift+P` (Mac).
2. Wpisz: **`Simple Browser: Show`** (albo „Open in Simple Browser”).
3. Wskaż adres, np. `http://localhost:8081` (dla Expo) lub `http://localhost:3000` (dla Next.js).
4. W panelu obok kodu otworzy się przeglądarka z **prawdziwą** aplikacją. Odświeżasz (F5 / ikona), gdy coś zmienisz – widzisz na żywo.

---

## Opcja B: Rozszerzenie „Live Preview” (Microsoft)

1. W Cursorze: **Extensions** (`Ctrl+Shift+X`), wyszukaj **Live Preview** (Microsoft).
2. Zainstaluj.
3. Uruchom swój projekt (np. `npm run web` albo `npm run dev`).
4. W palecie poleceń (`Ctrl+Shift+P`) wybierz np. **`Live Preview: Show Preview (External Server)`** i podaj URL (np. `http://localhost:8081`).  
   Albo użyj **`Live Preview: Open URL`** i wklej ten sam adres.

Efekt: podgląd **tej samej** aplikacji, która działa na localhost – bez mocków.

---

## Dark Read (Expo) – krok po kroku

1. **Uruchom wersję web:**
   ```bash
   npm run web
   ```
2. W terminalu zobaczysz adres (zazwyczaj **http://localhost:8081** albo inny, jeśli 8081 jest zajęty).
3. **W Cursorze:** `Ctrl+Shift+P` → **Simple Browser: Show** → wklej ten adres (np. `http://localhost:8081`).
4. W panelu obok zobaczysz **realną** aplikację Dark Read w przeglądarce – onboarding, język, zgoda prawna, zakładki itd. Odświeżanie (F5) po zmianach w kodzie pokaże aktualny stan.

Uwaga: część funkcji (np. nagrywanie z mikrofonu, wybór plików) w wersji web może działać inaczej niż na telefonie, ale layout, nawigacja i teksty są te same – to nadal **real** build, nie mock.

---

## Inne projekty (Next.js, Vite, zwykły HTML)

- **Next.js / Vite / inny dev server:**  
  Uruchom `npm run dev` (albo `yarn dev`), weź URL z terminala (np. `http://localhost:3000`), otwórz go w **Simple Browser** lub **Live Preview** jak wyżej.  
- **Statyczny HTML:**  
  Rozszerzenie Live Preview może też hostować prosty serwer i pokazywać plik HTML – wtedy też widzisz „na żywo” to, co jest w pliku (realny HTML), nie mock.

---

## Podsumowanie

| Pytanie | Odpowiedź |
|--------|-----------|
| Czy w Cursorze da się widzieć realny podgląd? | **Tak** – przez Simple Browser lub Live Preview i URL z Twojego serwera. |
| Czy to mock? | **Nie** – to ta sama aplikacja, która działa na localhost. |
| Co muszę zrobić? | **Automat:** otworzyć folder w Cursorze (raz pozwolić na automatic tasks). **Ręcznie:** uruchomić dev server (np. `npm run web`), skopiować URL, otworzyć go w Simple Browser / Live Preview. |
