# Werdykt: czy można już uploadować do Google Play

**Data:** 2025-03-17  
**Projekt:** Dark Read  
**Weryfikacja:** testy automatyczne (agent) + checklista Play.

---

## 1. Testy automatyczne – wynik

| Test | Polecenie | Wynik |
|------|-----------|--------|
| **TypeScript** | `npm run typecheck` | **PASS** |
| **Smoke** | `npm run smoke` | **PASS** (app.json, package.json, assets, docs, src/i18n) |
| **Expo Doctor** | `npx expo-doctor` | **PASS** (17/17) |

**W trakcie weryfikacji dodatkowo:**

- Wykonano `npx expo install --fix` – pakiety dopasowane do SDK 55.
- Zainstalowano brakujący peer: `react-native-worklets` (wymagany przez react-native-reanimated).
- Poprawiono import w `src/services/exportService.ts`: użycie `expo-file-system/legacy` (SDK 55).
- W `package.json` dodano `expo.doctor.reactNativeDirectoryCheck.exclude: ["expo-av"]` (expo-av używane do nagrywania; ostrzeżenie „unmaintained” pomijane).

**EAS build:** nie uruchomiono buildu w chmurze – wymaga `eas login`. Konfiguracja projektu (eas.json, app.json, profile production → AAB) jest poprawna.

---

## 2. Co jest gotowe w repo

| Element | Status |
|--------|--------|
| app.json: version, android.package, android.versionCode | ✅ |
| eas.json: preview (APK), production (AAB) | ✅ |
| Zależności zgodne z SDK 55, expo-doctor 17/17 | ✅ |
| Dokumenty: PRIVACY_POLICY, TERMS_OF_USE, STORE_LISTING, GOOGLE_PLAY_CHECKLIST, MANUAL_TEST_SCENARIOS | ✅ |
| Jurysdykcja w TERMS_OF_USE (Polska / sądy RP) | ✅ |
| .gitignore: google-play-service-account.json, *.aab, *.apk | ✅ |

---

## 3. Co musisz zrobić przed uploadem

Te rzeczy **nie** da się zamknąć testami automatycznymi – wymagają Twoich danych i kont:

1. **Zalogować się do EAS i zbudować AAB**
   ```bash
   npx eas-cli login
   npx eas-cli build --platform android --profile production
   ```
   Po zakończeniu pobierz plik .aab z dashboardu Expo (lub użyj `eas submit` z service account).

2. **Polityka prywatności – publiczny URL**  
   Play Console wymaga linku do polityki. Zhostuj `docs/PRIVACY_POLICY.md` (np. GitHub Pages, strona) i wklej URL w Play Console → Policy → Privacy policy.

3. **Dane kontaktowe w sklepie**  
   W Play Console uzupełnij **email kontaktowy** (wymagany). Opcjonalnie strona WWW (zgodnie z docs/STORE_LISTING.md).

4. **Grafiki w Play Console**  
   Wgraj: ikonę 512×512, Feature Graphic 1024×500, **minimum 2 zrzuty ekranu** (zalecane 4–8). Zrzuty zrób z emulatora/telefonu (onboarding, główny ekran, raport, Learn, Export).

5. **Testy manualne na urządzeniu**  
   Przejdź scenariusze z **docs/MANUAL_TEST_SCENARIOS.md** na telefonie lub emulatorze (onboarding PL/EN, zgoda prawna, Record, Upload, Insights, Learn, Export). To jedyny sposób, by potwierdzić mikrofon, udostępnianie plików i pełny flow.

6. **Po wgraniu AAB w Play Console**  
   Wypełnij: Content rating, Data safety, Target audience (zgodnie z PRIVACY_POLICY i GOOGLE_PLAY_CHECKLIST.md). Opcjonalnie: `google-play-service-account.json` + `eas submit` do automatycznego wysyłania buildów.

---

## 4. Ostateczny werdykt

| Pytanie | Odpowiedź |
|---------|-----------|
| **Czy kod i konfiguracja są gotowe pod build AAB?** | **Tak.** Typecheck, smoke i expo-doctor przechodzą; EAS production jest ustawiony na AAB. |
| **Czy można już uploadować do Google Play?** | **Tak, pod warunkiem że:** (1) zbudujesz AAB po `eas login`, (2) podasz publiczny URL polityki prywatności, (3) uzupełnisz email i grafiki w Console, (4) wypełnisz Content rating, Data safety i Target audience. |
| **Czy coś blokuje upload z poziomu repo?** | **Nie.** Blokerem są wyłącznie kroki po stronie konta (EAS, Play Console) i hostowanie polityki. |

**Rekomendacja:**  
Wykonaj testy manualne z MANUAL_TEST_SCENARIOS.md na urządzeniu. Jeśli przejdą bez krytycznych problemów – zbuduj AAB, uzupełnij Console według GOOGLE_PLAY_CHECKLIST.md i wyślij aplikację do recenzji.

---

## 5. Szybka lista przed wysłaniem do recenzji

- [ ] `npm run verify:upload` (już przechodzi w repo)
- [ ] `npm run build:docs` → wgrać `docs/public/` (instrukcja: **HOSTING_POLICY.md**) → wkleić URL polityki w Play Console
- [ ] Uzupełnić email (i opcjonalnie WWW) – **CONTACT_PLACEHOLDER.txt**, Play Console
- [ ] `npx eas-cli login` → `npm run build:production`
- [ ] Ikona 512×512, Feature Graphic 1024×500, min. 2 screenshots
- [ ] Testy manualne (MANUAL_TEST_SCENARIOS.md) na urządzeniu
- [ ] W Console: wgrać AAB, wypełnić Content rating, Data safety, Target audience
- [ ] Wybrać track (np. internal) i wysłać do recenzji
