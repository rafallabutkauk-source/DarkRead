# Dark Read na Twoim koncie Play Store — krok po kroku

Aplikacja po stronie kodu jest **gotowa** (TypeScript, lint, testy, smoke, Expo Doctor przechodzą). Żeby znalazła się **na Twoim koncie Play**, zrób poniższe kroki w podanej kolejności. Wszystko, co da się zrobić z repozytorium (build AAB, upload przez workflow), jest już skonfigurowane — reszta to jednorazowa konfiguracja w konsolach i formularze w Play Console.

---

## Część A: Jednorazowa konfiguracja

### A1. Konto Google Play Developer

- Wejdź na [Play Console](https://play.google.com/console).
- Jeśli jeszcze nie masz konta deweloperskiego: **Zarejestruj się** (jednorazowa opłata).
- **Utwórz aplikację**: „Utwórz aplikację” → nazwa **Dark Read**, domyślny język (np. polski lub angielski), typ (aplikacja). **Package name** ustaw na **`com.darkread.app`** (musi być taki jak w `app.json`).

### A2. Strona polityki prywatności (URL)

- W repo: **Settings → Pages → Source: GitHub Actions** (żeby workflow „Deploy docs to GitHub Pages” mógł publikować).
- Zrób **push na `main`** — workflow zbuduje `docs/public` i opublikuje. URL będzie w stylu:  
  `https://TWOJ_USER.github.io/DarkRead/privacy-policy.html`
- Ten URL wkleisz w Play Console w polu **Polityka prywatności** (wymagane).

### A3. Konto usługi (Service Account) dla uploadu AAB

1. **Google Cloud Console** → wybierz lub utwórz projekt → **APIs & Services** → **Enable API** → **Google Play Android Developer API**.
2. **IAM & Admin** → **Service accounts** → **Utwórz konto** → nazwa np. `play-darkread` → **Utwórz klucz** → **JSON** → pobierz plik.
3. **Play Console** → **Użytkownicy i uprawnienia** → **Zaproszenie** → wklej **email** z JSON (`client_email`). Uprawnienia: m.in. **Zarządzaj wersjami**, **Zarządzaj wpisem w sklepie**. Zapisz.
4. W **GitHub** (repo DarkRead): **Settings → Secrets and variables → Actions** → dodaj secret **`GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`** = **cała treść** pobranego pliku JSON (Ctrl+A, Ctrl+C, wklej).

### A4. Token Expo (do budowania AAB w chmurze)

- [expo.dev](https://expo.dev) → zaloguj się → **Account** → **Access tokens** → **Create**.
- W GitHub (repo DarkRead): **Secrets → Actions** → dodaj **`EXPO_TOKEN`** = utworzony token.
- W katalogu projektu (lokalnie): `npx eas init` (jeśli jeszcze nie) → **commit** pliku **`.eas/project.json`** do repo (workflow EAS go wymaga).

---

## Część B: Zbudowanie AAB

Masz dwie opcje.

### B1. Przez GitHub Actions (bez `eas login` na PC)

- W repo: **Actions** → workflow **„EAS Android (production AAB)”** → **Run workflow**.
- Wymaga: sekret **EXPO_TOKEN** i plik **.eas/project.json** w repo (patrz A4).
- Build leci na serwerach Expo; link do AAB i status zobaczysz w logu workflowu i na [expo.dev](https://expo.dev).

### B2. Lokalnie

- W terminalu: `eas login` → `npm run build:production`.
- Po zakończeniu EAS poda link do pobrania AAB (albo możesz go pobrać z expo.dev).

---

## Część C: Wgranie AAB na Play (na Twoje konto)

### C1. Przez EAS Submit (gdy AAB jest z EAS)

- **Actions** → **„EAS Submit Android (Play)”** → **Run workflow**.
- Wymaga: **EXPO_TOKEN** i **GOOGLE_PLAY_SERVICE_ACCOUNT_JSON**.
- Workflow bierze **ostatni** build z EAS i wgrywa go na track **internal** (ustawienie z `eas.json`). Release notes są w `distribution/whatsnew/`.

### C2. Przez workflow „Play Store – upload AAB” (gdy masz URL do AAB)

- **Actions** → **„Play Store – upload AAB (r0adkll)”** → **Run workflow**.
- Wejście **aab_download_url**: wklej link do AAB (np. z EAS build). **track**: internal / alpha / beta / production.
- Wymaga: **GOOGLE_PLAY_SERVICE_ACCOUNT_JSON**. Release notes z katalogu `distribution/whatsnew/`.

---

## Część D: Uzupełnienie w Play Console (żeby aplikacja była „gotowa do wysłania”)

Po wgraniu AAB w Console musisz dokończyć wpis:

1. **Polityka prywatności** — URL z GitHub Pages (patrz A2), np.  
   `https://TWOJ_USER.github.io/DarkRead/privacy-policy.html`
2. **Wpis w sklepie (Store listing)** — skopiuj z **docs/STORE_LISTING.md**: tytuł, krótki opis, pełny opis (EN i PL).
3. **Dane kontaktowe** — wymagany **email**; opcjonalnie strona WWW (możesz podać ten sam URL co polityka lub osobny).
4. **Grafiki**:
   - Ikona **512×512** (np. wyeksportuj z `assets/icon.png`).
   - **Feature graphic** 1024×500 (baner na stronie aplikacji).
   - **Screenshots** — minimum 2, zalecane 4–8 (z emulatora lub telefonu po `npm start` → Android).
5. **Content rating** — wypełnij kwestionariusz w Console.
6. **Data safety** — opisz zbierane dane (mikrofon, pliki, eksport) zgodnie z **docs/PRIVACY_POLICY.md**.
7. **Grupa odbiorców** / **Target audience** — ustaw w Console (np. 18+ jeśli treści edukacyjne o perswazji).

Gdy wszystko będzie zielone, wyślij aplikację do **recenzji** (internal testing lub od razu production — zależnie od tracku).

---

## Skrót (kolejność)

| Krok | Gdzie | Co |
|------|--------|-----|
| 1 | Play Console | Utwórz aplikację, package `com.darkread.app` |
| 2 | GitHub | Pages → GitHub Actions; push `main` → URL polityki |
| 3 | Cloud + Play | Konto usługi + zaproszenie w Play + secret `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` |
| 4 | Expo + GitHub | EXPO_TOKEN, `.eas/project.json` w repo |
| 5 | Actions lub PC | Build AAB (EAS Android workflow lub `npm run build:production`) |
| 6 | Actions | Upload AAB (EAS Submit lub Play Store – upload AAB z URL) |
| 7 | Play Console | Listing, polityka URL, email, grafiki, Content rating, Data safety → wyślij do recenzji |

---

**Funkcjonalność aplikacji:** onboarding, nagrywanie, wgrywanie plików, analiza AI, Insights, Learn, eksport (PDF/CSV/TXT), O aplikacji, polityka/regulamin w aplikacji, PL/EN — wszystko to jest w kodzie i przechodzi weryfikację (`npm run verify:upload`). To, czego nie da się zrobić z samego repo, to: utworzenie wpisu w Play Console, wypełnienie formularzy (listing, rating, Data safety) i wgranie grafik — te kroki wykonujesz w panelu na swoim koncie.
