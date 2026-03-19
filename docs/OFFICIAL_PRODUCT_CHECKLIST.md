# Dark Read → produkt oficjalny: luki, narzędzia, kolejność działań

Dokument odpowiada na pytanie: **co jeszcze trzeba zrobić / czym się posłużyć**, żeby aplikacja była traktowana jak **produkt komercyjny** (nie tylko „działający kod w repo”), oraz **jakie narzędzia (w tym open source)** pozwalają weryfikować system **pod wieloma kątami**.

---

## 1. Co już jest (baza)

| Warstwa | Stan w repo |
|---------|-------------|
| Build / typy | TypeScript, Expo Doctor, EAS production AAB |
| Dokumentacja prawna | Privacy, Terms, store listing, hosting `docs/public` |
| Proces testów | Scenariusze manualne, szablon sesji, werdykt ekspercki |
| CI (częściowo) | GitHub Actions → deploy dokumentów prawnych |

**Czego brakuje do „oficjalnego produktu”:** poniżej — według warstw.

---

## 2. Warstwy „produktu oficjalnego”

### A) Prawo i sklep (bez tego nie ma „oficjalnej” publikacji)

| Element | Narzędzia / źródła | Gdzie wykonane |
|---------|-------------------|----------------|
| Publiczna polityka + URL | `npm run host:prep`; CI Pages / Netlify | Repo + GitHub |
| Zgodność opisu z rzeczywistością | `STORE_LISTING.md` vs funkcje w kodzie | Przegląd + ewent. konsultacja |
| Data safety w Play | Kreator w Console vs `PRIVACY_POLICY.md` | Play Console |
| Znak towarowy / nazwa | UPRP, EUIPO itd. | Rejestry zewnętrzne |

*Nie ma jednego OSS „sprawdź zgodność z prawem” — to ludzie + szablony.*

---

### B) Jakość inżynierska (automaty w CI)

| Cel | Narzędzie (głównie OSS / darmowe) | Status Dark Read |
|-----|-----------------------------------|------------------|
| Typy + struktura | `tsc`, `npm run smoke` | ✅ |
| CI na każdy push/PR | GitHub Actions | ✅ `ci.yml`: typecheck, eslint, jest, smoke, doctor |
| Lint | `eslint` + `eslint-config-expo` | ✅ `npm run lint` |
| Testy jednostkowe | **Jest** + **ts-jest** | ✅ `npm test` (escapeHtml, CSV, store) |
| E2E na urządzeniu | **Maestro** `.maestro/` | ✅ flow Expo Go + release (rozbuduj) |
| E2E web | **Playwright** (OSS) | 🔲 opcjonalnie |
| Formatowanie | **Prettier** | ✅ `npm run format` |

**Cursor / add-ons przydatne przy kodzie:**  
reguły TypeScript (exhaustive switch), skill **check-compiler-errors**, **run-smoke-tests** (Playwright), **security-sentinel** (przegląd bezpieczeństwa), **loop-on-ci** (iteracja po failach CI).  
**Pełna lista OSS (agenci, CI, E2E, MCP, prawo):** **[docs/OPEN_SOURCE_NARZEDZIA_I_AGENCI.md](OPEN_SOURCE_NARZEDZIA_I_AGENCI.md)**.

---

### C) Bezpieczeństwo i zależności

| Cel | Narzędzie |
|-----|-----------|
| Podatności w npm | `npm audit` (w CI), **Socket.dev** / **Snyk** (freemium) |
| SBOM / licencje | **`license-checker`**, **`cyclonedx-npm`** (OSS) |
| Sekrety w repo | **gitleaks**, **trufflehog** (OSS), GitHub Secret scanning (włączyć w repo) |
| Zależności | Dependabot / Renovate w GitHub |

---

### D) Niezawodność na urządzeniach (produkcja)

| Cel | Narzędzie |
|-----|-----------|
| Crashe w terenie | **Sentry** w kodzie; ustaw `EXPO_PUBLIC_SENTRY_DSN` + org/project w EAS (`docs/ENV_TEMPLATE.md`) |
| Aktualizacje OTA (opcjonalnie) | **expo-updates** + kanały |
| Monitoring API (jeśli backend) | OpenTelemetry, albo logi serwera |

Bez crash reportingu „oficjalny” produkt w sklepie jest **ślepy** po wydaniu.

---

### E) Dostępność (a11y) i UX

| Cel | Narzędzie |
|-----|-----------|
| Web | **axe DevTools** (przeglądarka), Lighthouse Accessibility |
| React Native | **`@react-native-community/eslint-plugin`** reguły a11y; testy manualne VoiceOver/TalkBack |
| Kontrast / touch targets | Wytycznice WCAG 2.1 — checklista w `MANUAL_TEST_SCENARIOS` (można rozszerzyć) |

---

### F) Wydajność

| Platforma | Narzędzie |
|-------------|-----------|
| Web | **Lighthouse** (Chrome), **WebPageTest** |
| Android | Android Studio **Profiler**, **Systrace** |
| RN | React DevTools, `why-did-you-render` (dev) |

---

### G) Operacje i wersjonowanie

| Element | Praktyka |
|---------|----------|
| Changelog | **Keep a Changelog** + semver w `app.json` / tagi git |
| Środowiska | dev / preview (EAS preview) / production |
| Rollout | Play: **staged rollout** 5% → 100% |
| Beta | **Internal testing** → **Closed** → production |

---

### H) Wsparcie użytkownika

| Element | Minimum |
|---------|---------|
| Email w Console | Już w checklistach |
| Strona kontakt / FAQ | Jedna strona w `docs/public` lub osobna witryna |
| Wersja w aplikacji | Ekran „O aplikacji” z `expo-constants` version (🔲 do dodania) |

---

## 3. Co „agent / AI” może, a czego nie może

| Może (w Cursorze + skrypty) | Nie może zastąpić |
|----------------------------|-------------------|
| CI, lint, testy jednostkowe, skany npm audit | Fizyczny mikrofon, recenzja Google, decyzje prawne |
| Generowanie scenariuszy i checklist | Podpis prawny, konto Play, hosting na Twojej domenie |
| Code review (security-sentinel, architektura) | Zgoda użytkownika na mikrofon w prawdziwym OS |

Dlatego **pełne** pokrycie = **automaty w repo + urządzenie w ręku + wypełnione formularze Play**.

---

## 4. Sugerowana kolejność (największy zwrot)

1. ~~**CI**~~ — `ci.yml`: typecheck, lint, test, smoke, doctor.  
2. **Sentry DSN** w EAS Secrets przed publicznym releasem.  
3. ~~**Maestro**~~ — `.maestro/`; rozbuduj flow pod swój build.  
4. ~~**eslint + Prettier**~~ — `npm run lint` / `npm run format`.  
5. ~~**Ekran „O aplikacji”**~~ — Insights → „O aplikacji”.  
6. **Internal track** w Play przed produkcją.

---

## 5. Skrót: narzędzia OSS / darmowe (do bookmarków)

| Nazwa | Po co |
|-------|--------|
| **Maestro** | E2E mobile, proste YAML |
| **Playwright** | E2E web |
| **Jest** + **RNTL** | Testy komponentów / logiki |
| **Sentry** | Crash + performance (free tier) |
| **Lighthouse** | Web perf + a11y |
| **npm audit** / **Socket** | Zależności |
| **gitleaks** | Sekrety w git |
| **GitHub Actions** | CI/CD |
| **Dependabot** | Aktualizacje zależności |

---

*Ten plik jest „mapą”. Implementację kolejnych kroków (eslint, Jest, Maestro, Sentry) można robić iteracyjnie — zacznij od CI i crash reportingu.*
