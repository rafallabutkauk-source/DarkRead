# Dark Read – przewodnik testów „jak człowiek”

Ten dokument to **start**: jak przygotować sesję, gdzie zapisać wyniki, jak hostować strony prawne.

---

## 1. Co hostujemy (nie sama aplikacja mobilna)

| Co | Gdzie | Po co |
|----|--------|--------|
| **Polityka + regulamin (HTML)** | Folder `docs/public/` po `npm run build:docs` | URL w Google Play (privacy policy) |
| **Aplikacja** | Expo Go / build AAB | Prawdziwe testy nagrywania, share, mikrofon |

Strony prawne **nie zastępują** testów aplikacji — tylko spełniają wymagania sklepu.

---

## 2. Jak zhostować `docs/public` (wybierz jedną ścieżkę)

### A) GitHub + GitHub Actions (zalecane jeśli masz repo)

1. Wypchnij projekt na GitHub (`main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Workflow `.github/workflows/deploy-docs.yml` przy pushu buduje i publikuje `docs/public`.
4. URL (podstaw `OWNER` i `REPO`):
   - Polityka: `https://OWNER.github.io/REPO/privacy-policy.html`
   - Regulamin: `https://OWNER.github.io/REPO/terms-of-use.html`
   - Strona startowa: `.../index.html`

### B) Netlify (szybki deploy)

1. W katalogu projektu: `npm run build:docs`
2. [Netlify](https://app.netlify.com) → Add new site → Deploy manually → przeciągnij folder **`docs/public`**  
   *albo* podłącz repo — w root jest `netlify.toml` (build: `npm run build:docs`, publish: `docs/public`).
3. Skopiuj URL produkcyjny + ścieżki `/privacy-policy.html`, `/terms-of-use.html`.

### C) Cloudflare Pages

Nowy projekt → Connect repo **lub** Upload assets → katalog wyjściowy = zawartość `docs/public` (po lokalnym `npm run build:docs`).

---

## 3. Po deployu – wpisz URL (dla siebie i Play Console)

Skopiuj szablon do notatek lub `docs/CONTACT_PLACEHOLDER.txt`:

```
Data deployu: ___________
Index:        https://__________________/index.html
Privacy:      https://__________________/privacy-policy.html   ← Play Console
Terms:        https://__________________/terms-of-use.html
```

---

## 4. Jak testować aplikację (urządzenie vs web)

| Środowisko | Nagrywanie | Upload pliku | Share eksportu |
|------------|------------|--------------|----------------|
| **Telefon / emulator (Expo)** | Tak | Tak | Tak |
| **Web (`npm run web`, port 8082)** | Ograniczone / zależy od przeglądarki | Zależy od przeglądarki | Ograniczone |

**Zalecenie:** sesja „release” = **minimum 1 przejście na prawdziwym Androidzie** (nagrywanie + eksport).

---

## 5. Dokumenty testowe (kolejność czytania)

1. **`docs/MANUAL_TEST_SCENARIOS.md`** — pełne kroki z oczekiwanym rezultatem (PASS/FAIL).
2. **`docs/TEST_RUN_RECORD.md`** — jedna sesja = jedna kopia tabeli (data, tester, wynik).

---

## 6. Przed sesją (checklista 2 min)

- [ ] `npm run verify:upload` → wszystko PASS  
- [ ] `npm run build:docs` → istnieje `docs/public/index.html`  
- [ ] Znasz URL privacy (jeśli już zdeployowany)  
- [ ] Telefon: Expo Go lub zainstalowany build; USB debugging / ta sama sieć Wi‑Fi co PC  

---

## 7. Po sesji

- Uzupełnij **TEST_RUN_RECORD.md** (lub arkusz z niego).
- Przy FAIL: krok ID, oczekiwane vs faktyczne, wersja buildu, model telefonu, zrzut ekranu.
