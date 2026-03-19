/**
 * Dynamiczna konfiguracja Expo — URL-e prawne i Sentry bez ręcznego grzebania w wielu plikach.
 * Nadpisz przez zmienne środowiskowe (EAS Secrets / .env).
 */
/* eslint-env node */
const appJson = require('./app.json');

const GH_USER = process.env.EXPO_PUBLIC_GITHUB_USER || 'rafallabutkauk-source';
const GH_REPO = process.env.EXPO_PUBLIC_GITHUB_REPO || 'DarkRead';

module.exports = ({ config }) => {
  const base = config || appJson.expo;
  const plugins = (base.plugins || []).map((p) => {
    if (p === '@sentry/react-native') {
      return [
        '@sentry/react-native/expo',
        {
          url: 'https://sentry.io/',
          organization: process.env.SENTRY_ORG || 'darkread',
          project: process.env.SENTRY_PROJECT || 'darkread-mobile',
        },
      ];
    }
    return p;
  });

  return {
    ...base,
    extra: {
      ...(base.extra || {}),
      privacyPolicyUrl:
        process.env.EXPO_PUBLIC_PRIVACY_URL ||
        `https://${GH_USER}.github.io/${GH_REPO}/privacy-policy.html`,
      termsUrl:
        process.env.EXPO_PUBLIC_TERMS_URL ||
        `https://${GH_USER}.github.io/${GH_REPO}/terms-of-use.html`,
    },
    plugins,
  };
};
