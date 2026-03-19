# Instrukcje dla agenta (Cursor / CI)

## Ton i odpowiedzialność

- **Nie** formułuj pracy jako „użytkownik musi / Ty zrób”.
- Opisuj **co robi kod**: skrypty (`npm run ship`, `verify:upload`), workflow GitHub Actions, generowane pliki.
- Zadania poza repozytorium (Play Console, Expo, sekrety w GitHub) to **wymagania platform zewnętrznych** albo **konfiguracja sekretów** — nie obciążaj nimi adresu „Ty”.
- Gdy coś wymaga konta zewnętrznego: napisz *„wymaga sekretu X w Settings → Actions”* lub *„wykonuje workflow po ustawieniu EXPO_TOKEN”*.

## Standardowe komendy w tym repo

- `npm run ship` — pełna bramka lokalna + `docs/public`.
- `npm run verify:upload` — bez zapisu Prettier (jak CI).
- Dokumentacja pipeline: `docs/AUTOMATYZACJA_BEZ_CIE.md` (nazwa pliku historyczna; treść = opis automatyki, nie „bez ciebie”).

## Zewnętrzne narzędzia OSS (do użycia przy dokończeniu projektu)

**`docs/OPEN_SOURCE_NARZEDZIA_I_AGENCI.md`** — lista programów i agentów open source (agenci kodowi, CI/build bez EAS, Maestro, Playwright, MCP, generatory prawne, Sentry, Firecrawl). Agent może z tej listy wybierać narzędzia do implementacji, CI lub researchu.

**`docs/GOOGLE_PLAY_PELNA_AUTOMATYZACJA.md`** — wszystko do wrzucenia na konto Google Play Developer: API, EAS Submit, r0adkll, fastlane, konto usługi, listing, Data safety, release notes. Workflowy: `eas-submit-android.yml`, `play-upload-aab.yml` (AAB z URL + `distribution/whatsnew/`).

## Priorytet

Implementacja i naprawy w kodzie > dokumentacja. Dokumentacja bez tonu „użytkownik wykonuje”.
