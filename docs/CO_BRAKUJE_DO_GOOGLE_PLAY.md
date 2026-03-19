# Co jeszcze brakuje przed / przy publikacji w Google Play

Lista **pozycji poza samym kodem aplikacji** (hosting URL, formularze Play, konto deweloperskie). Aplikacja w repo ich nie „wypełni” — wymagają paneli zewnętrznych lub urządzenia do testów.

**Ścieżka „aplikacja na moim Play”:** **[NA_MOJ_PLAY_KROK_PO_KROKU.md](NA_MOJ_PLAY_KROK_PO_KROKU.md)** — jedna lista kroków od zera do wysłania do recenzji.  
**Automatyzacja (API, workflowy, sekrety):** [GOOGLE_PLAY_PELNA_AUTOMATYZACJA.md](GOOGLE_PLAY_PELNA_AUTOMATYZACJA.md).

---

## 1. Testowanie „jak człowiek”

**Stan w repo:** Metro startuje; smoke check weryfikuje strukturę. **Emulator/urządzenie** nie są częścią CI — scenariusze wymagają środowiska z ekranem i dźwiękiem.

**Procedura (odtwarzalna):**

1. `npm start` → Android (a) lub Expo Go z QR.
2. Przejście **docs/MANUAL_TEST_SCENARIOS.md** (onboarding, język, zgody, Record, Upload, Insights, Learn, Export).
3. Zapis wyników OK/FAIL w **docs/TEST_RUN_RECORD.md** lub w samym scenariuszu.

---

## 2. Google Play – co jest już w projekcie

| Element | Status |
|--------|--------|
| `app.json`: version, android.package, android.versionCode | ✅ |
| `eas.json`: preview, production (AAB) | ✅ |
| Opisy sklepu (EN+PL) | ✅ docs/STORE_LISTING.md |
| Polityka / regulamin | ✅ docs + `docs/public/*.html` |
| Checklist, scenariusze | ✅ docs/ |

---

## 3. Google Play – luki do domknięcia w konsoli / hostingu

### 3.1 Publiczny URL polityki

- **Repo:** `npm run build:docs` → `docs/public/`.
- **Hosting:** workflow **Deploy docs to GitHub Pages** (po włączeniu Pages → GitHub Actions) albo Netlify — patrz **HOSTING_POLICY.md**.
- **Play Console:** pole Privacy policy URL musi wskazywać działający HTTPS.

### 3.2 Dane kontaktowe w sklepie

- **STORE_LISTING.md** — placeholdery email/WWW.
- **Play Console** — wymagany email kontaktowy; WWW opcjonalnie.

### 3.3 Grafiki sklepu

- Ikona 512×512, Feature Graphic 1024×500, min. 2 screenshots — upload w Play Console (źródło: `assets/icon.png`, emulator/telefon).

### 3.4 Jurysdykcja w regulaminie

- Ustawione w **docs/TERMS_OF_USE.md** (PL).

### 3.5 AAB i konto deweloperskie

- **EAS:** `eas build` (lokalnie z tokenem lub workflow z `EXPO_TOKEN`).
- **Play:** konto deweloperskie; po AAB — Content rating, Data safety, Target audience w Console.

### 3.6 (Opcjonalnie) Wersje pakietów

- Przed wydaniem: `npx expo install --fix` przy ostrzeżeniach Expo.

---

## 4. Checklist przed wysłaniem do recenzji

- [ ] `npm run verify:upload` — zielone.
- [ ] Scenariusze z **MANUAL_TEST_SCENARIOS.md** na urządzeniu/emulatorze.
- [ ] Polityka pod publicznym URL (Pages workflow lub inny host).
- [ ] Email/WWW w Console (patrz CONTACT / STORE_LISTING).
- [ ] Ikona, feature graphic, screenshots w Console.
- [ ] AAB z EAS; upload + formularze Play ukończone.
