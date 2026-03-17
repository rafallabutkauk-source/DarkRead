# Co jeszcze brakuje przed / przy publikacji w Google Play

Lista rzeczy, które **musisz zrobić sam** (aplikacja nie ma ich „w środku” albo wymagają danych z zewnątrz).

---

## 1. Testowanie „jak człowiek”

**Czy aplikacja jest przetestowana poza kodem?**  
Tak – w ograniczonym zakresie z tej strony:

- **Uruchomienie:** Serwer Metro (`npm start`) startuje poprawnie po poprawce konfiguracji (usunięcie `expo-print` z `plugins`).
- **Smoke check:** Skrypt `node scripts/smoke-check.js` weryfikuje: `app.json`, `package.json`, assets, dokumenty, strukturę `src`.
- **Brak możliwości:** Nie mam dostępu do emulatora ani fizycznego urządzenia, więc nie mogę sam przejść ekranów, naciskać przycisków ani nagrywać dźwięku.

**Co zrobić po Twojej stronie:**

1. Uruchom na telefonie lub emulatorze Android:
   ```bash
   npm start
   ```
   W terminalu wybierz **a** (Android) lub zeskanuj QR kod w Expo Go.
2. Przejdź **krok po kroku** scenariusze z **docs/MANUAL_TEST_SCENARIOS.md** (onboarding, język PL/EN, ekran zgody, Record, Upload, Insights, Learn, Export).
3. Odhaczaj w dokumencie: OK / FAIL; przy FAIL zapisz, co się stało.

Dopiero taki test „jak człowiek” daje pewność, że wszystko działa na urządzeniu.

---

## 2. Google Play – co jest już w projekcie

| Element | Status |
|--------|--------|
| `app.json`: version, android.package, android.versionCode | ✅ |
| `eas.json`: profile preview, production (AAB) | ✅ |
| Opisy sklepu (EN+PL) – tytuł, short, full | ✅ docs/STORE_LISTING.md |
| Polityka prywatności (EN+PL) | ✅ docs/PRIVACY_POLICY.md |
| Regulamin (EN+PL) | ✅ docs/TERMS_OF_USE.md |
| Checklist przed publikacją | ✅ docs/GOOGLE_PLAY_CHECKLIST.md |
| Scenariusze testów manualnych | ✅ docs/MANUAL_TEST_SCENARIOS.md |

---

## 3. Google Play – czego **brakuje** (musisz uzupełnić)

### 3.1 Polityka prywatności i regulamin – publiczny link

- **Obecnie:** Pliki w repo (`.md`) oraz generowane HTML: `npm run build:docs` → `docs/public/privacy-policy.html`, `docs/public/terms-of-use.html`.
- **Wymagane:** Play Console wymaga **publicznego URL** do polityki prywatności (obowiązkowo).
- **Do zrobienia:** Zobacz **docs/HOSTING_POLICY.md** – wgraj folder `docs/public/` na GitHub Pages / Netlify / inny host i wklej URL polityki w Play Console → Policy → Privacy policy.

### 3.2 Dane kontaktowe w sklepie

- **Obecnie:** W docs/STORE_LISTING.md jest placeholder „(uzupełnij)” przy emailu i WWW.
- **Do zrobienia:** W Play Console uzupełnij **email kontaktowy** (wymagany). Opcjonalnie strona WWW.

### 3.3 Grafiki do sklepu (upload w Play Console)

- **Ikona 512×512 px** – do uploadu w Console (np. wygeneruj z `assets/icon.png`).
- **Feature Graphic 1024×500 px** – baner na stronie aplikacji; trzeba przygotować i wgrać.
- **Screenshots** – minimum 2, zalecane 4–8 (telefon). Zrób z emulatora lub telefonu po uruchomieniu aplikacji (onboarding, główny ekran, raport, Learn itd.).

### 3.4 Jurysdykcja w Regulaminie

- **Status:** Zrobione. W docs/TERMS_OF_USE.md ustawiono prawo polskie i sądy Rzeczypospolitej Polskiej.

### 3.5 Build AAB i konto deweloperskie

- **EAS:** `eas login` → (opcjonalnie) `eas init` → `eas build --platform android --profile production`.
- **Play Console:** Konto deweloperskie Google (jednorazowa opłata). Po zbudowaniu AAB wgraj plik w Console.
- **Content rating, Data safety, Target audience:** Wypełnij w Console po wgraniu AAB (kwestionariusz, opisy zbieranych danych – zgodnie z PRIVACY_POLICY).

### 3.6 (Opcjonalnie) Zgodność wersji pakietów

Przy `npm start` Expo może pokazać komunikaty o zalecanych wersjach pakietów (np. expo-document-picker, expo-print, react-native-screens). Aplikacja startuje; przed wydaniem warto dopasować wersje do zalecanych przez Expo (np. `npx expo install --fix`), żeby uniknąć problemów na różnych urządzeniach.

---

## 4. Szybka lista „do odhaczenia” przed wrzuceniem

- [ ] **Weryfikacja w repo:** `npm run verify:upload` (typecheck + smoke + expo-doctor).
- [ ] Przetestować aplikację ręcznie według **MANUAL_TEST_SCENARIOS.md** (na urządzeniu/emulatorze).
- [ ] **Polityka:** `npm run build:docs` → wgraj `docs/public/` (zob. **HOSTING_POLICY.md**) → podaj URL w Play Console.
- [ ] Uzupełnić email (i opcjonalnie WWW) – zob. **CONTACT_PLACEHOLDER.txt** i Play Console.
- [ ] Przygotować i wgrać: ikona 512×512, Feature Graphic 1024×500, min. 2 screenshots.
- [ ] ~~Jurysdykcja w TERMS_OF_USE~~ – zrobione (Polska).
- [ ] Zalogować się: `npx eas-cli login` → Zbudować AAB: `npm run build:production` (lub `npx eas-cli build --platform android --profile production`).
- [ ] W Play Console: wgrać AAB, wypełnić Content rating, Data safety, Target audience.

Po odhaczeniu powyższego aplikacja jest gotowa do wysłania do recenzji w Google Play.
