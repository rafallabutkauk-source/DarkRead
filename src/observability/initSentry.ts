import * as Sentry from '@sentry/react-native';

export function initSentry(): void {
  const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    enabled: !__DEV__,
    debug: false,
    tracesSampleRate: __DEV__ ? 1 : 0.2,
  });
}

export { Sentry };
