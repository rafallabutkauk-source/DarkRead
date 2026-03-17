# Dark Read

Aplikacja do analizy głosu i rozmowy (perswazja, ciemna psychologia). **Dwujęzyczna: polski (PL) i angielski (EN).**

## Szybki start

```bash
npm install
npm start
# Wybierz a (Android) lub i (iOS)
```

**Live preview w Cursorze (automatycznie, realna app):** Otwórz folder projektu w Cursorze; przy pierwszym razie wybierz **Allow** przy „Automatic Tasks”. Serwer Expo web i Simple Browser z podglądem uruchomią się same. Szczegóły: [docs/LIVE_PREVIEW_W_CURSORZE.md](docs/LIVE_PREVIEW_W_CURSORZE.md).

## Testy

- **Smoke check (bez urządzenia):** `npm run smoke` – weryfikuje app.json, assets, dokumenty, strukturę.
- **Testy manualne (jak człowiek):** **[docs/MANUAL_TEST_SCENARIOS.md](docs/MANUAL_TEST_SCENARIOS.md)** – scenariusze krok po kroku z oczekiwanym rezultatem (PL/EN, onboarding, zgoda prawna, nawigacja, Record, Upload, Insights, Learn, Export). **Trzeba je przejść na telefonie lub emulatorze.**
- **Co brakuje do Google Play:** **[docs/CO_BRAKUJE_DO_GOOGLE_PLAY.md](docs/CO_BRAKUJE_DO_GOOGLE_PLAY.md)** – lista rzeczy do zrobienia przed publikacją (link do polityki, email, grafiki, jurysdykcja, build AAB itd.).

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
npm run build:docs       # generuje docs/public/*.html do hostingu polityki/regulaminu
```

Hostowanie polityki: [docs/HOSTING_POLICY.md](docs/HOSTING_POLICY.md). **Jeśli repo jest na GitHub:** wypchnij kod, w Settings → Pages ustaw Source = **GitHub Actions** – workflow opublikuje politykę/regulamin; URL = `https://<OWNER>.github.io/<REPO>/privacy-policy.html`. Kontakt: [docs/CONTACT_PLACEHOLDER.txt](docs/CONTACT_PLACEHOLDER.txt).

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
