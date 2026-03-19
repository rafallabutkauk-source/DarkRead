# Dark Read – stan repo vs platformy zewnętrzne



## Zrobione w repozytorium



- **Ścieżka do Google Play:** dokumenty (polityka, regulamin, checklisty, scenariusze), workflow deploy-docs, `npm run verify:upload` przechodzi.

- **Web:** `npm run web` na porcie **8082**; `public/index.html` z ciemnym tłem; loading w RootNavigator przed hydratacją store.

- **Weryfikacja:** TypeScript, smoke, Expo Doctor — zielone przy `ship`.



## Poza samym kodem (środowisko / przeglądarka / sklepy)



1. **Testy w przeglądarce** — uruchamia się `npm run web`, adres `http://localhost:8082`, scenariusze w `docs/MANUAL_TEST_SCENARIOS.md`.

2. **Google Play** — szczegóły w `docs/KROKI_W_PRZEGLADARCE.md` i `docs/GOOGLE_PLAY_CHECKLIST.md`; hosting polityki przez workflow Pages; AAB przez EAS (lokalnie lub workflow).


