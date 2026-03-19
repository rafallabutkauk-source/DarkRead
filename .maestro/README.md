# Maestro E2E

Install: https://maestro.mobile.dev — `curl -Ls "https://get.maestro.mobile.dev" | bash`

**Expo Go (development):**
```bash
maestro test .maestro/flow_expo_go.yaml
```
`appId: host.exp.exponent` — po uruchomieniu Dark Read w Expo Go.

**Production / preview build (package `com.darkread.app`):**
```bash
maestro test .maestro/flow_release.yaml
```
