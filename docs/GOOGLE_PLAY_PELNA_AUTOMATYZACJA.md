# Pełna automatyzacja wrzucania na konto Google Play Developer

Wszystkie dozwolone sposoby, żeby **agent / CI** mógł dokończyć publikację na **Twoim** koncie Play Console — API, GitHub Actions, fastlane, EAS. Konto wskazane przez Ciebie = sekrety (JSON konta usługi) w repo; reszta wykonywana z repozytorium.

---

## 1. Warunek wstępny: aplikacja w Play Console

**Nowej aplikacji nie da się utworzyć przez standardowe API.** Pierwszy raz:

- Wejdź na [Play Console](https://play.google.com/console) → **Utwórz aplikację** (nazwa, domyślny język, typ).
- Po utworzeniu **package name** musi zgadzać się z `app.json` → `expo.android.package` (**com.darkread.app**).

Dalej wszystko można automatyzować: AAB, listing, Data safety, release notes, ścieżki (internal → production).

---

## 2. Konto usługi (Service Account) — jeden raz

Bez tego żadna automatyzacja z zewnątrz nie zadziała. Kroki:

1. **Google Cloud Console** → projekt (lub nowy) → **APIs & Services** → **Enable API** → **Google Play Android Developer API**.
2. **IAM & Admin** → **Service accounts** → **Create** → nazwa (np. `play-upload-darkread`) → **Create key** → **JSON** → pobierz plik.
3. **Play Console** → **Użytkownicy i uprawnienia** → **Zaproszenie** → email konta usługi (z JSON: `client_email`).
4. Uprawnienia: **Zarządzaj zamówieniami i subskrypcjami** (lub minimum do publikacji), **Zarządzaj wpisem w sklepie** (listing), **Wersje** (wydania). Zapisz.
5. Aktywacja może potrwać do ok. 24 h; czasem przyspiesza ją dowolna zmiana w Console (np. zapis ustawień).

**W repozytorium:** treść JSON **nie** commitujesz — w GitHub **Settings → Secrets and variables → Actions** dodaj secret np. **`GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`** (cała zawartość pliku). Workflowy odczytują go i zapisują tymczasowo jako plik (np. `google-play-service-account.json`).

---

## 3. Sposoby wrzucania AAB na Play

### A) EAS Submit (już w repo)

- **Workflow:** `.github/workflows/eas-submit-android.yml` (trigger: ręcznie **Run workflow**).
- **Sekrety:** `EXPO_TOKEN`, `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`.
- **Działanie:** `eas submit --platform android --profile production --latest --non-interactive` — bierze **ostatni** build z EAS i wgrywa na track z `eas.json` (obecnie **internal**).
- **Modyfikacja tracku:** w `eas.json` → `submit.production.android.track` ustaw `internal` | `alpha` | `beta` | `production`.
- **Limit:** EAS ma limit buildów w darmowym planie; submit sam w sobie nie zużywa buildów.

### B) GitHub Action r0adkll/upload-google-play (AAB z URL + release notes)

- **Workflow:** `.github/workflows/play-upload-aab.yml`.
- **Użycie:** Actions → **Play Store – upload AAB (r0adkll)** → Run workflow → podaj **aab_download_url** (link do AAB, np. z EAS build), wybierz **track** (internal/alpha/beta/production), opcjonalnie **release_name**, **status** (completed/draft/…).
- **Release notes:** katalog **`distribution/whatsnew/`** — pliki `whatsnew-en-US`, `whatsnew-pl` (bez rozszerzenia). Action wgrywa je jako „What’s new” w sklepie.
- **Sekret:** `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` (ten sam co przy EAS Submit).

Daje pełną kontrolę: wybór tracku, nazwy wydania, wielojęzyczne „What’s new” z repo.

### C) Bezpośrednio Google Play Developer API

- **Endpoint AAB:** `POST https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles` ([dokumentacja](https://developers.google.com/android-publisher/api-ref/rest/v3/edits.bundles/upload)).
- **Model:** utworzenie **edytu** (`edits.insert`) → upload **bundle** → opcjonalnie `edits.tracks.update` → **commit** (`edits.commit`). Timeout żądania ≥ 2 min.
- **Autoryzacja:** OAuth2 (konto usługi) scope `https://www.googleapis.com/auth/androidpublisher`.
- **Skrypty:** np. [hrafnthor/google-play-developer-api](https://github.com/hrafnthor/google-play-developer-api) (bash) lub własny skrypt w Node/Python używający Google API client.

Przydatne, gdy nie chcesz polegać na EAS ani na Akcji GitHub — np. własny runner lub cron.

### D) Fastlane supply (upload_to_play_store)

- **Instalacja:** `gem install fastlane` (lub w CI: `bundler`).
- **Konfiguracja:** `fastlane supply init` — sciąga obecny listing do `fastlane/metadata/android/`. Potem `upload_to_play_store` wgrywa AAB + metadata + zrzuty z tego katalogu.
- **Credentials:** zmienna `SUPPLY_JSON_KEY_DATA` lub plik wskazany przez `SUPPLY_JSON_KEY`.
- **Listing:** pliki w `fastlane/metadata/android/` (title.txt, short_description.txt, full_description.txt, screenshots itd.) — można trzymać w repo i wersjonować.
- **Zrzuty:** `screengrab` (fastlane) generuje zrzuty na emulatorze; dla Expo/RN wymaga `expo prebuild` i konfiguracji Android (Espresso/UI Automator). Alternatywa: zrzuty ręcznie w Console albo z innego pipeline’u (np. Maestro + zrzut ekranu) i wgranie przez supply.

---

## 4. Listing sklepu (tytuł, opisy) — API i fastlane

- **API:** [edits.listings.update](https://developers.google.com/android-publisher/api-ref/rest/v3/edits.listings/update) — `PUT .../edits/{editId}/listings/{language}` (język w BCP-47, np. `en-US`, `pl`).
- **Fastlane:** katalog `fastlane/metadata/android/` — po `supply init` masz pliki per język; edycja w repo + `upload_to_play_store` nadpisuje listing w Console.
- **DarkRead:** teksty są w **docs/STORE_LISTING.md** — agent może z nich wygenerować pliki pod fastlane albo (przy własnym skrypcie) payload do API.

---

## 5. Data safety

- **API:** [applications.dataSafety](https://developers.google.com/android-publisher/api-ref/rest/v3/applications/dataSafety) — POST z treścią zgodną z szablonem Data safety (CSV/JSON według dokumentacji).
- **Ręcznie:** Play Console → **Ochrona danych** → kreator. Wystarczy raz; później można aktualizować przez API.
- **Źródło prawdy:** **docs/PRIVACY_POLICY.md** i **docs/CO_BRAKUJE_DO_GOOGLE_PLAY.md** — opis zbieranych danych; agent może mapować to na odpowiedzi w kreatorze / API.

---

## 6. Content rating, target audience, kategoria

- **Content rating:** zwykle przez kwestionariusz w Console (jednorazowo) lub przez API, jeśli dostępne dla danej wersji — warto sprawdzić [Android Publisher API](https://developers.google.com/android-publisher/api-ref/rest).
- **Target audience, kategoria:** ustawiane w Console; część można zmieniać przez API (listing). Pierwsze ustawienie często ręcznie w dashboardzie.

---

## 7. Release notes („What’s new”)

- **r0adkll/upload-google-play:** parametr **`whatsNewDirectory`** — katalog z plikami `whatsnew-<locale>` (np. `whatsnew-en-US`, `whatsnew-pl`). Zawartość = tekst widoczny użytkownikom w sklepie.
- **Fastlane:** w `fastlane/metadata/android/` — katalogi `changelogs/` z plikami np. `default.txt` lub per wersja.
- **EAS Submit:** dla Androida EAS nie przyjmuje release notes z CLI w standardowy sposób; można ustawić je w Console po uploadzie albo użyć ścieżki B (r0adkll) gdy AAB jest z artefaktu.

W repo: **distribution/whatsnew/** — szablony `whatsnew-en-US`, `whatsnew-pl` do uzupełnienia i użycia w workflow z r0adkll.

---

## 8. Zrzuty ekranu (screenshots)

- **Ręcznie:** minimum 2, zalecane 4–8 — upload w Play Console.
- **Fastlane screengrab:** automatyzacja na emulatorze (wymaga `expo prebuild`, Espresso/UI Automator, konfiguracji dla RN).
- **Alternatywy:** zrzuty z Maestro (ręczny przebieg + zapis ekranu), z E2E w chmurze (np. BrowserStack, jeśli integracja) — pliki potem wgrywane przez supply lub ręcznie.

---

## 9. Podsumowanie: co agent / CI może zrobić bez logowania

| Zadanie | Metoda | Gdzie w repo / sekrety |
|--------|--------|-------------------------|
| Wgranie AAB (ostatni build EAS) | EAS Submit | Workflow `eas-submit-android.yml`; EXPO_TOKEN + GOOGLE_PLAY_SERVICE_ACCOUNT_JSON |
| Wgranie AAB (URL do pliku) + release notes | r0adkll/upload-google-play | Workflow `play-upload-aab.yml`; wejście `aab_download_url`; GOOGLE_PLAY_SERVICE_ACCOUNT_JSON; `distribution/whatsnew/` |
| Listing (tytuł, opisy) | Fastlane supply / API | fastlane/metadata lub skrypt → API; ten sam JSON |
| Data safety | API / ręcznie raz | Dokumentacja API; PRIVACY_POLICY.md jako źródło |
| Content rating / kategoria | Console / API | Pierwszy raz często w Console |
| Zrzuty | supply / screengrab / ręcznie | fastlane lub upload w Console |

**Jednorazowo po Twojej stronie (konto):** utworzenie aplikacji w Play Console, utworzenie konta usługi + zaproszenie w Users & permissions, wgranie sekretu JSON do GitHub. Reszta — workflowy, skrypty, fastlane, API — może wykonywać agent / CI przy wskazanym koncie developer.

---

## 10. Linki

- [Google Play Developer API (v3)](https://developers.google.com/android-publisher/api-ref/rest/v3)
- [Rozpoczęcie (Getting Started)](https://developers.google.com/android-publisher/getting_started)
- [Autoryzacja (Service Account)](https://developers.google.com/android-publisher/authorization)
- [r0adkll/upload-google-play](https://github.com/r0adkll/upload-google-play)
- [Fastlane supply](https://docs.fastlane.tools/actions/upload_to_play_store/)
- [EAS Submit](https://docs.expo.dev/submit/introduction/)
