# Open source: narzędzia i agenci do dokończenia projektu

Przeszukanie sieci (2024–2025): programy i agenci OSS, które **agent w Cursorze może wykorzystać** albo które **CI / pipeline** może dodać do DarkRead. Kategorie: agenci kodowi, CI/build, E2E, MCP, prawo, monitoring.

---

## 1. Agenci kodowi (autonomiczne wykonywanie zadań)

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **OpenCode** | Agent OSS, 75+ dostawców LLM, terminal/IDE, prywatność (brak przechowywania kodu). | Uruchamiany obok Cursor — drugi agent do code review, testów, refaktoru. |
| **OpenDev** | Rust, terminal, compound AI (subagenci), 9 providerów (OpenAI, Anthropic, Google, Groq…). | Równoległe zadania (np. lint w jednym, testy w drugim). |
| **Codive** | Rust, CLI/TUI, głos, MCP, shell. | Rozszerzenie kontekstu (MCP) i zdalny dostęp do zadań. |
| **Kilo** | Agent w VS Code / JetBrains / CLI, cloud agents, code review. | Opcjonalna integracja w IDE przy code review przed PR. |

**Źródła:** [OpenCode](https://open-code.dev/), [OpenDev](https://github.com/opendev-to/opendev), [Codive](https://codive.dev/), [Kilo](https://www.kilocode.ai/).

---

## 2. CI/CD i build (bez limitu EAS / bez EAS)

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **expo-react-native-cicd** (TanayK07) | GitHub Actions: nieograniczone APK/AAB, bez EAS. Rclone → Releases, Google Drive, Zoho. MIT. | Alternatywa dla EAS przy >30 buildach/mies. Workflow można wygenerować na [expobuilder.vercel.app](https://expobuilder.vercel.app). |
| **expo-pipeline-cicd** (mowaisfarid) | Boilerplate RN/Expo + Actions: testy, build, deploy; Prettier, ESLint, CommitLint, Husky. | Wzór dla drugiego workflow (jakość + build w jednym). |
| **EAS Workflows** (Expo) | Oficjalne YAML: build, submit, update, Maestro, deploy. | Już używane (eas-build-android, eas-submit). Można dodać job Maestro w EAS Workflows zamiast tylko lokalnie. |

**Źródła:** [expo-react-native-cicd](https://github.com/TanayK07/expo-react-native-cicd), [expo-pipeline-cicd](https://github.com/mowaisfarid/expo-pipeline-cicd), [EAS Workflows](https://docs.expo.dev/eas/workflows/introduction/).

---

## 3. E2E i testy

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **Maestro** | E2E mobile (Expo Go, dev build, EAS). YAML, warstwa a11y, zero instrumentacji w aplikacji. | Już: `.maestro/`. Rozbudowa flowów; integracja z EAS Workflows (job `maestro`). |
| **Playwright** | E2E web, Chromium/WebKit/Firefox, auto-wait, codegen. | `npm run web` (port 8082) — automatyzacja przeglądarki (onboarding, nawigacja, formularze). Cursor skill **run-smoke-tests** (Playwright). |
| **react-native-eas-maestro** (lingvano) | Integracja Maestro z EAS. | Wzór konfiguracji Maestro w CI EAS. |

**Źródła:** [Maestro](https://maestro.dev/), [Playwright](https://playwright.dev/), [react-native-eas-maestro](https://github.com/lingvano/react-native-eas-maestro).

---

## 4. MCP (Model Context Protocol) — rozszerzenie kontekstu agenta

| Serwer / zestaw | Opis | Zastosowanie w DarkRead |
|-----------------|------|-------------------------|
| **Oficjalne MCP (modelcontextprotocol/servers)** | Fetch (web), Filesystem, Git, GitHub, Puppeteer, PostgreSQL, SQLite, Memory (knowledge graph), Time. | Fetch → aktualizacja polityk z zewnątrz; Git/GitHub → commity, PR; Memory → trwałe fakty o projekcie. |
| **Awesome MCP Servers** (appcypher, mctrinh) | Listy setek serwerów (Algolia, Cloudflare, E2B, Exa, Axiom…). | Cloudflare (hosting), bazy, wyszukiwanie — gdy DarkRead zyska backend lub API. |
| **Firecrawl MCP** | Scraping → markdown/JSON dla LLM. | Już w skills Cursor (Firecrawl). Research dokumentacji Expo, Play, prawo. |

**Źródła:** [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers), [awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers), [registry](https://registry.modelcontextprotocol.io).

---

## 5. Dokumenty prawne (polityka, regulamin)

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **OpenPolicy** | Policy-as-code (TypeScript), GDPR/CCPA, HTML/PDF/MD/React, Vite plugin, GPL-3.0. | Opcjonalna migracja `docs/PRIVACY_POLICY.md` i TERMS do kodu — wersjonowanie i generowanie wielu formatów z jednego źródła. |
| **PolicyGen** | JSON → polityka + terms, HTML/Astro, wiele języków, npm. | Generowanie wariantów językowych (PL/EN) z jednej definicji. |

**Źródła:** [OpenPolicy](https://github.com/jamiedavenport/openpolicy), [PolicyGen](https://policygen.xyz/).

---

## 6. Monitoring i crash reporting

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **Sentry (sentry-react-native)** | SDK OSS (MIT), JS + native crashes, Expo, Hermes. | Już w projekcie (`@sentry/react-native`, `initSentry.ts`). Dokończenie: DSN w EAS, upload source maps. |
| **Sentry self-hosted** | Docker Compose, własna infrastruktura. | Opcja przy wymogu pełnej kontroli nad danymi (np. RODO). |

**Źródła:** [sentry-react-native](https://github.com/getsentry/sentry-react-native), [Sentry self-hosted](https://docs.sentry.io/server/integrations/github/).

---

## 7. Web i research (już w Cursorze / uzupełnienie)

| Narzędzie | Opis | Zastosowanie w DarkRead |
|-----------|------|-------------------------|
| **Firecrawl** | Scraping → LLM-ready markdown/JSON, crawl, agent. AGPL-3.0. | Skill Cursor (Firecrawl) — docs Expo, Play Console, wytyczne prawne. |
| **rclone** | Sync do S3, R2, Google Drive, Dropbox. | Skill Cursor (rclone) — backup artefaktów, `docs/public` na storage. |

---

## 8. Bezpieczeństwo i zależności (z OFFICIAL_PRODUCT_CHECKLIST)

| Narzędzie | Opis |
|-----------|------|
| **gitleaks / trufflehog** | Skanowanie sekretów w repo. |
| **license-checker / cyclonedx-npm** | Licencje, SBOM. |
| **Dependabot / Renovate** | Aktualizacje zależności. |

---

## Jak agent może z tego skorzystać

1. **W tej sesji:** używać MCP (Fetch, Git, Memory), Firecrawl do researchu; sugerować konkretne workflow (np. expo-react-native-cicd) gdy limit EAS jest problemem.
2. **W kodzie / CI:** dodać job Playwright dla `npm run web`; rozbudować `.maestro/`; opcjonalnie drugi workflow AAB oparty na TanayK07.
3. **W dokumentacji:** link do tego pliku z **AGENTS.md** i **OFFICIAL_PRODUCT_CHECKLIST** — „pełna lista OSS do dokończenia projektu”.

Plik można uzupełniać przy kolejnych przeszukaniach (nowe agenci, nowe MCP, nowe wersje EAS/Maestro).
