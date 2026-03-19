# Werdykt ekspercki: Google Play – Dark Read

**Rola oceny:** przegląd techniczny + gotowość procesowa (nie zastępuje decyzji prawnej ani wyniku recenzji Google).  
**Data werdyktu:** 2026-03-18  
**Projekt:** Dark Read (Expo SDK 55, React Native 0.83)

---

## Executive summary

| Obszar | Ocena | Komentarz |
|--------|--------|-----------|
| **Kod i build** | **Gotowe** | TypeScript, smoke, expo-doctor 17/17; zależności zsynchronizowane z SDK 55. |
| **Produkt / UX** | **Gotowe w repo** | Flow: onboarding → zgoda prawna → 4 zakładki → analiza → eksport (PDF/CSV/TXT). Poprawiono m.in. podwójną nawigację, eksport powiązany z raportem, kolejkę uploadu. |
| **Zgodność deklaratywna** | **Dobra baza** | Disclaimer na raporcie, Terms/Privacy EN+PL, jurysdykcja PL w regulaminie. |
| **Ryzyko recenzji** | **Średnie** | Kategoria „świadomość / psychologia / rozmowa” bywa poddawana dodatkowej uwadze; spójny opis w sklepie + uczciwe opisy Data safety są kluczowe. |
| **Blokery z repo** | **Brak** | Żaden element w repozytorium nie uniemożliwia złożenia AAB. |

**Jednozdaniowy werdykt:** *Repozytorium jest **technicznie gotowe do złożenia buildu i wypełnienia Play Console**; **publikacja** wymaga jeszcze działań po stronie konta (host URL polityki, AAB, grafiki, ankiety sklepu) oraz **potwierdzenia testami na urządzeniu**.*

---

## 1. Stan techniczny (fakty zweryfikowalne)

| Kontrola | Polecenie / źródło | Oczekiwany wynik |
|----------|-------------------|------------------|
| TypeScript | `npm run typecheck` | PASS |
| Smoke (struktura, docs, assets) | `npm run smoke` | PASS |
| Expo Doctor | `npx expo-doctor` | 17/17 |
| Pełna weryfikacja przed buildem | `npm run verify:upload` | PASS (gdy sieć pozwala na doctor) |
| Artefakty prawne do hosta | `npm run host:prep` | `docs/public/index.html` + privacy + terms |

**Ustalenie eksperckie:** Brak błędów kompilacji i zgodność z Expo SDK to **warunek konieczny**, nie wystarczający do „zero ryzyka” w sklepie — dalej decydują treść store listing, Data safety i zachowanie na fizycznym Androidzie.

---

## 2. Co repo już domyka (bez Ciebie)

- Konfiguracja **Android package**, **versionCode**, **EAS production → AAB**.
- **Dwujęzyczność** UI (PL/EN), ekran zgody prawnej, disclaimery w analizie i w Learn.
- **Eksport:** PDF (druk do pliku), CSV/TXT (plik + share), nawigacja wstecz z ekranu eksportu.
- **Store copy:** `STORE_LISTING.md`; checklista: `GOOGLE_PLAY_CHECKLIST.md`.
- **Hosting pipeline:** `host:prep`, `netlify.toml`, workflow GitHub Pages dla `docs/public`.
- **Testy manualne:** `HUMAN_TESTING_GUIDE.md`, zaktualizowane `MANUAL_TEST_SCENARIOS.md`, szablon `TEST_RUN_RECORD.md`.

---

## 3. Co musi zostać zrobione poza kodem (blokery operacyjne)

Te punkty **nie są w git** — bez nich upload lub akceptacja są niemożliwe albo ryzykowne:

1. **Publiczny URL** `privacy-policy.html` (Play Console → Privacy policy).  
2. **EAS login + build AAB** (`npm run build:production` lub `eas build --platform android --profile production`).  
3. **Play Console:** email, grafiki (min. ikona 512, feature graphic, ≥2 screenshoty).  
4. **Po wgraniu AAB:** Content rating, **Data safety**, Target audience — spójne z `PRIVACY_POLICY.md`.  
5. **Testy na prawdziwym Androidzie** (minimum ścieżka 🔴 z `MANUAL_TEST_SCENARIOS.md`: nagrywanie → raport → share PDF).

---

## 4. Ocena ryzyka (skala: niski / średni / wysoki)

| Ryzyko | Poziom | Mitygacja |
|--------|--------|-----------|
| Odrzucenie za „misleading” lub wrażliwą treść | Średni | Opis w sklepie: edukacja, brak diagnozy; unikanie obietnic „wykrywania kłamstw w 100%”. |
| Niezgodność Data safety z faktycznymi danymi | Średni | Uczciwie opisać: audio do analizy, ewentualne API; bez zbierania danych, których nie ma. |
| Crash na konkretnym urządzeniu | Niski–średni | Testy manualne przed produkcją. |
| Brak polityki pod działającym URL | Wysoki (blokada formularza) | `host:prep` + deploy. |

---

## 5. Werdykt końcowy (decyzja)

| Pytanie | Odpowiedź ekspercka |
|---------|---------------------|
| Czy **kod** jest gotowy pod production AAB? | **Tak** — przy aktualnym stanie repo i `verify:upload` = PASS. |
| Czy można **już teraz** wcisnąć „Publish” bez niczego więcej? | **Nie** — brakuje hosta polityki, buildu, assetów sklepu i wypełnionych ankiet. |
| Czy coś w **repozytorium** blokuje ścieżkę do sklepu? | **Nie.** |
| Czy warto wysłać do recenzji po domknięciu listy z §3? | **Tak**, o ile testy na urządzeniu nie wykazują krytycznych FAIL. |

**Skala gotowości (subiektywna, od 0 do 10):**  
**7,5 / 10** — repo i procesy dokumentacji na wysokim poziomie; brakujące ~2,5 to wyłącznie kroki operatorskie + potwierdzenie na urządzeniu + świadome wypełnienie Console.

---

## 6. Lista zamykająca przed „Send for review”

- [ ] `npm run verify:upload` → PASS  
- [ ] `npm run host:prep` → deploy → URL polityki w Console  
- [ ] Testy: `MANUAL_TEST_SCENARIOS.md` + zapis w `TEST_RUN_RECORD.md`  
- [ ] `eas login` → AAB production → upload w Console  
- [ ] Grafiki + copy ze `STORE_LISTING.md`  
- [ ] Content rating, Data safety, Target audience  
- [ ] Pierwszy release na **internal / closed testing** (zalecane przed publicznym trackiem)

---

## 7. Podpis werdyktu

**Status dokumentu:** werdykt końcowy z perspektywy **readiness technicznego i procesowego** projektu Dark Read. Nie stanowi porady prawnej. Ostateczna decyzja o publikacji należy do właściciela aplikacji i wyniku polityki Google Play.

*Ostatnia aktualizacja: 2026-03-18.*

---

## 8. Po publikacji — droga do „produktu oficjalnego”

Upload do sklepu to **krok 1**. Pełna dojrzałość produktowa (monitoring crashy, E2E, lint, wsparcie, staged rollout) opisana jest w **[OFFICIAL_PRODUCT_CHECKLIST.md](./OFFICIAL_PRODUCT_CHECKLIST.md)**.
