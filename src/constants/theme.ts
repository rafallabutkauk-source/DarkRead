/** Design aligned with premium audio / wellness apps (Calm, Otter-style): deep layers, one warm accent. */
export const colors = {
  background: '#07070c',
  backgroundMuted: '#0c0c14',
  surface: '#12121c',
  surface2: '#181824',
  elevated: '#1e1e2a',
  accent: '#e85d4c',
  accentSoft: 'rgba(232, 93, 76, 0.14)',
  accentGlow: 'rgba(232, 93, 76, 0.35)',
  gold: '#c9a84c',
  goldSoft: 'rgba(201, 168, 76, 0.12)',
  teal: '#4a9e8e',
  tealSoft: 'rgba(74, 158, 142, 0.15)',
  text: '#f4f2ed',
  textSecondary: '#9898ac',
  muted: '#6b6b7e',
  border: 'rgba(255, 255, 255, 0.06)',
  borderStrong: 'rgba(255, 255, 255, 0.10)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.45)',
};

export const fontSizes = {
  hero: 44,
  h1: 34,
  h2: 26,
  h3: 19,
  body: 16,
  small: 14,
  caption: 12,
  micro: 11,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 10,
  card: 16,
  button: 14,
  pill: 999,
  nav: 22,
};

/** Space reserved above floating tab bar + safe area */
export const TAB_BAR_OFFSET = 88;

export const shadows = {
  nav: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
};
