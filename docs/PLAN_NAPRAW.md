# Plan napraw Dark Read

## 1. Narzędzia i zależności
- [x] Dopasowanie wersji pakietów Expo (`expo-doctor`) — `npx expo install …`
- [x] Spójność `app.json` (kolory z motywem aplikacji)

## 2. Stan aplikacji (Zustand)
- [x] **incrementAnalysis** — zapis do AsyncStorage był błędny (`get().analysisCount + 1` po już zwiększonym stanie → rozjazd z pamięcią)
- [x] **Kolejka uploadu** — po udanej analizie pliku z kolejki usuwanie tego wpisu (`removeQueueItem`)

## 3. Eksport
- [x] **Export** — wybór konkretnego raportu po `reportId` z nawigacji (nie zawsze `reports[0]`)
- [x] **CSV / TXT** — faktyczny eksport (plik tymczasowy + udostępnianie), nie tylko PDF
- [x] **PDF** — escapowanie HTML w treści (bezpieczeństwo / stabilność)

## 4. UX / błędy
- [x] Nagrywanie — komunikat przy braku uprawnień do mikrofonu
- [x] Eksport — przycisk wstecz, stany ładowania i błędu, kolory zgodne z motywem

## 5. Nawigacja
- [x] Z raportu: eksport z ID ostatnio utworzonego raportu

---

Po zmianach uruchom:

```bash
npm run verify:upload
```

Oczekiwany wynik: TypeScript OK, smoke OK, **expo-doctor 17/17**.
