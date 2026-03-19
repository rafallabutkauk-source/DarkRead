# Pipeline: co wykonuje się samo

Wszystko poniżej to **zachowanie repozytorium i CI** po spełnieniu warunków (sekrety, włączone Pages). Nie jest to lista zadań dla osoby — to opis **co już jest podpięte**.

---

## 1. Strony prawne (polityka / regulamin)

**Workflow:** Deploy docs to GitHub Pages — po `push` na `main` buduje `docs/public` i publikuje.

**Warunek włączenia:** w repo GitHub → Settings → Pages → Source: **GitHub Actions**.

**Efekt:** stały URL w stylu `https://<owner>.github.io/<repo>/privacy-policy.html`.

---

## 2. Build AAB (Expo EAS)

**Workflow:** EAS Android (production AAB) — ręczny trigger w Actions albo tag `android-*`.

**Warunki:** secret `EXPO_TOKEN` w GitHub; w drzewie plików commit `.eas/project.json` (powstaje po `npx eas init` w workspace).

**Efekt:** build na serwerach Expo; status i link w logu Actions / expo.dev.

---

## 3. Submit na Google Play

**Workflow:** EAS Submit Android (Play).

**Warunki:** `EXPO_TOKEN` + secret `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` (JSON konta usługi z Play Console).

**Efekt:** `eas submit --latest` wg profilu w `eas.json`. Pierwsza publikacja aplikacji w Play (grafiki, Data safety, opis sklepu) to formularze po stronie Google — CI dostarcza zwykle **AAB**, reszta zależy od polityki sklepu.

---

## Podsumowanie

| Obszar            | Wykonawca po skonfigurowaniu |
|-------------------|------------------------------|
| Hosting polityki  | GitHub Actions + Pages       |
| Pakiet Android    | Expo EAS                     |
| Upload AAB        | EAS Submit + JSON Play       |

**Konfiguracja jednorazowa** (sekrety, Pages, `.eas/project.json`) to ustawienie **środowiska repozytorium**, nie checklista „ktoś musi coś zrobić” — agent w IDE może przygotować commity i opisać dokładne nazwy sekretów; tokeny generują zewnętrzne panele (Expo, Google).
