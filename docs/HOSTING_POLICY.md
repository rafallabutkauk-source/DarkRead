# Hostowanie polityki prywatności i regulaminu (pod Google Play)

Play Console wymaga **publicznego URL** do polityki prywatności. Regulamin — link w opisie lub na tej samej stronie.

**Szybki start:** `npm run host:prep` → wgrać cały folder **`docs/public`** (zawiera `index.html` + polityka + regulamin).

**Pełny przewodnik testów + hosting:** [HUMAN_TESTING_GUIDE.md](./HUMAN_TESTING_GUIDE.md)

---

## Sposób 1: GitHub Actions (bez ręcznego hostingu)

Jeśli projekt jest w repozytorium na GitHubie:

1. **Wypchnij ten kod** (w tym folder `.github/workflows/deploy-docs.yml`) na branch `main`.
2. W repozytorium: **Settings → Pages**. W sekcji **Build and deployment** ustaw:
   - **Source:** GitHub Actions.
3. Przy każdym pushu na `main` workflow buduje dokumenty i publikuje na GitHub Pages. Pierwsze uruchomienie: **Actions → Deploy docs to GitHub Pages → Run workflow**.
4. **URL** (podstaw `OWNER` i `REPO`):
   - Strona startowa: `https://OWNER.github.io/REPO/` lub `.../index.html`
   - **Polityka (Play Console):** `https://OWNER.github.io/REPO/privacy-policy.html`
   Np. dla `github.com/jkowalski/DarkRead`:
   ```
   https://jkowalski.github.io/DarkRead/privacy-policy.html
   ```
5. Ten sam adres (z `/privacy-policy.html`) wklej w Play Console → Policy → Privacy policy. Regulamin: `https://OWNER.github.io/REPO/terms-of-use.html`.

Żadnego ręcznego wgrywania plików – wystarczy push i włączenie Pages z GitHub Actions.

---

## Sposób 2: Ręczne wygenerowanie i host

### Krok 1: Wygeneruj pliki HTML

```bash
npm run build:docs
```

Powstają pliki:
- `docs/public/privacy-policy.html`
- `docs/public/terms-of-use.html`

### Krok 2: Wgraj na host

**Opcja A – GitHub Pages (ręcznie)**

1. Repo na GitHubie: włącz Pages w Settings → Pages → Source: branch `main`, folder `/docs` (albo utwórz branch `gh-pages` i wrzuć tam zawartość `docs/public/`).
2. Albo osobne repo, np. `twoja-nazwa.github.io`, i wrzuć do niego zawartość `docs/public/`.
3. URL np. `https://twoja-nazwa.github.io/REPO/privacy-policy.html`.

**Opcja B – Netlify**

1. W root projektu jest **`netlify.toml`**: build `npm run build:docs`, publish `docs/public`.
2. Netlify → Import repo **albo** **Deploy manually**: po `npm run host:prep` przeciągnij folder **`docs/public`**.
3. URL np. `https://twoj-projekt.netlify.app/privacy-policy.html`.

**Opcja C – Dowolny hosting**

Wgraj zawartość folderu `docs/public/` na swoją domenę (np. `https://twoja-domena.com/darkread/privacy-policy.html`).

---

## Krok 3: Wklej URL w Play Console

- **Policy → Privacy policy:** wklej URL do **polityki prywatności** (obowiązkowo).
- W opisie aplikacji lub na stronie: link do regulaminu (`terms-of-use.html`).

## Kontakt (email / WWW)

W Play Console w sekcji kontaktu podaj:
- **E-mail** (wymagany) – np. support@twoja-domena.com
- **Strona WWW** (opcjonalnie) – np. strona produktu lub link do regulaminu

W projekcie w pliku `docs/STORE_LISTING.md` w sekcji „Kontakt” zamień *(uzupełnij)* na swoje dane; te same wpisz w Console.
