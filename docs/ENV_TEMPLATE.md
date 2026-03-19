# Zmienne środowiskowe (EAS Secrets)

```
EXPO_PUBLIC_SENTRY_DSN=     # produkcja — z panelu Sentry
SENTRY_AUTH_TOKEN=         # EAS build: upload map (opcjonalnie)
SENTRY_ORG=                # jeśli expo-doctor ostrzega o Sentry plugin
SENTRY_PROJECT=
EXPO_PUBLIC_PRIVACY_URL=   # nadpisuje app.json extra
EXPO_PUBLIC_TERMS_URL=
```

W `app.json` → `extra` ustaw też `privacyPolicyUrl` / `termsUrl` na **prawdziwy** URL po deployu.
