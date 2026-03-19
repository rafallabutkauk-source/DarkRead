# Dark Read

Aplikacja do analizy głosu i rozmowy (perswazja, ciemna psychologia). **Dwujęzyczna: polski (PL) i angielski (EN).**  
Dla agentów AI: **[AGENTS.md](AGENTS.md)** — jak opisywać zadania (pipeline, nie „Ty musisz”).

## Jedna komenda (wszystko co da się zrobić lokalnie)

```bash
npm install
npm run ship
```

**`ship`** = Prettier → TypeScript → ESLint → Jest → `docs/public` → smoke → expo-doctor.  
**URL-e w aplikacji** (O aplikacji → polityka/regulamin) ustawia **`app.config.js`** automatycznie na GitHub Pages Twojego repo (`rafallabutkauk-source.github.io/DarkRead/...`). Zmiana repo: `EXPO_PUBLIC_GITHUB_USER` / `EXPO_PUBLIC_GITHUB_REPO`.

**CI / zdalnie:** **[docs/AUTOMATYZACJA_BEZ_CIE.md](docs/AUTOMATYZACJA_BEZ_CIE.md)** — Pages po `push`, build AAB i submit przez workflow (sekrety w GitHub). Lokalny build: `eas login` → `npm run build:production`.

## Szybki start

```bash
npm install
npm start
# Wybierz a (Android) lub i (iOS)
```

**Live preview w Cursorze (automatycznie, realna app):** Otwórz folder projektu w Cursorze; przy pierwszym razie wybierz **Allow** przy „Automatic Tasks”. Serwer Expo web i Simple Browser z podglądem uruchomią się same. Szczegóły: [docs/LIVE_PREVIEW_W_CURSORZE.md](docs/LIVE_PREVIEW_W_CURSORZE.md).

## Produkt oficjalny (co jeszcze zrobić)

**[docs/OFFICIAL_PRODUCT_CHECKLIST.md](docs/OFFICIAL_PRODUCT_CHECKLIST.md)** — warstwy: prawo, CI, testy E2E (Maestro/Playwright), Sentry, a11y, rollout w Play. Mapa narzędzi open source i kolejność działań.

**CI:** `.github/workflows/ci.yml` — typecheck, **eslint**, **jest**, smoke, expo-doctor. **Narzędzia OSS (agenci, E2E, build, MCP):** [docs/OPEN_SOURCE_NARZEDZIA_I_AGENCI.md](docs/OPEN_SOURCE_NARZEDZIA_I_AGENCI.md).  
**Jakość:** `npm test` · `npm run lint` · `npm run format` · **LICENSE** (MIT) · **CHANGELOG.md**.  
**E2E:** `.maestro/` (Expo Go + release). **Sentry:** `docs/ENV_TEMPLATE.md` + `EXPO_PUBLIC_SENTRY_DSN`.

## Testy

- **Smoke check (bez urządzenia):** `npm run smoke` – weryfikuje app.json, assets, dokumenty, strukturę.
- **Testy „jak człowiek” (start tutaj):** **[docs/HUMAN_TESTING_GUIDE.md](docs/HUMAN_TESTING_GUIDE.md)** — hosting prawny + jak prowadzić sesję.
- **Scenariusze krok po kroku:** **[docs/MANUAL_TEST_SCENARIOS.md](docs/MANUAL_TEST_SCENARIOS.md)** · **[docs/TEST_RUN_RECORD.md](docs/TEST_RUN_RECORD.md)** — szablon zapisu PASS/FAIL.
- **Dark Read na moim Play:** **[docs/NA_MOJ_PLAY_KROK_PO_KROKU.md](docs/NA_MOJ_PLAY_KROK_PO_KROKU.md)** — krok po kroku od zera do wysłania do recenzji na Twoim koncie. Lista luk: [docs/CO_BRAKUJE_DO_GOOGLE_PLAY.md](docs/CO_BRAKUJE_DO_GOOGLE_PLAY.md).

## Zabezpieczenia prawne i mądre odniesienia

- **Ekran zgody prawnej:** Po onboardingu użytkownik musi zaakceptować krótki komunikat (charakter edukacyjny, brak porady specjalistycznej, odpowiedzialność użytkownika) oraz Regulamin i Politykę prywatności. Akceptacja zapisywana lokalnie.
- **Analiza:** Prompt do AI używa ostrożnego języka („może sugerować”, „wzorce opisywane w badaniach”), bez definitywnych diagnoz. Na ekranie raportu wyświetlany jest disclaimer (analiza orientacyjna, nie zastępuje porady specjalisty).
- **Learn:** Krótka notka „Na podstawie wzorców opisywanych w badaniach psychologicznych i komunikacyjnych”.
- **Regulamin (Terms of Use)** i **Polityka prywatności** zawierają ograniczenie odpowiedzialności, brak gwarancji poprawności oraz zastrzeżenie, że aplikacja nie udziela porad zawodowych.

Dokumenty: [docs/TERMS_OF_USE.md](docs/TERMS_OF_USE.md), [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md).

## Wersja pod Google Play

1. **Checklist (każdy szczegół):** [docs/GOOGLE_PLAY_CHECKLIST.md](docs/GOOGLE_PLAY_CHECKLIST.md)
2. **Wpis w sklepie (opisy EN+PL):** [docs/STORE_LISTING.md](docs/STORE_LISTING.md)
3. **Polityka prywatności (EN+PL):** [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md)
4. **Regulamin (EN+PL):** [docs/TERMS_OF_USE.md](docs/TERMS_OF_USE.md) – do zhostowania i ewentualnego linku w sklepie / w aplikacji.
5. **Werdykt (czy można uploadować):** [docs/WERDYKT_UPLOAD_GOOGLE_PLAY.md](docs/WERDYKT_UPLOAD_GOOGLE_PLAY.md)

### Przed uploadem (w repo)

```bash
npm run verify:upload    # typecheck + smoke + expo-doctor
npm run host:prep        # build:docs + weryfikacja docs/public (gotowe do wgrania)
```

Hostowanie: [docs/HOSTING_POLICY.md](docs/HOSTING_POLICY.md) · w root **`netlify.toml`** (Netlify) · GitHub Actions **`.github/workflows/deploy-docs.yml`**. **Jeśli repo jest na GitHub:** wypchnij kod, w Settings → Pages ustaw Source = **GitHub Actions** – workflow opublikuje politykę/regulamin; URL = `https://<OWNER>.github.io/<REPO>/privacy-policy.html`. Kontakt: [docs/CONTACT_PLACEHOLDER.txt](docs/CONTACT_PLACEHOLDER.txt).

### Build AAB (production)

```bash
npx eas-cli login
npm run build:production
# lub: npx eas-cli build --platform android --profile production
```

Lub preview (APK): `npm run build:preview`

### Konfiguracja

- **app.json:** `version`, `android.package` (com.darkread.app), `android.versionCode`
- **eas.json:** profile `development`, `preview`, `production` (production = app-bundle)

Przed pierwszym wydaniem przejdź całą listę w `GOOGLE_PLAY_CHECKLIST.md`.
