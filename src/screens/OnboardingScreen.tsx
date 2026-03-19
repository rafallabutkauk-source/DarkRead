import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';
import { useLanguage } from '../hooks/useLanguage';

export function OnboardingScreen() {
  const { t } = useLanguage();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const completedOnboarding = useAppStore((s) => s.completedOnboarding);
  const [lang, setLang] = useState<'en' | 'pl'>('en');
  const [bilingual, setBilingual] = useState(false);

  const onContinue = () => {
    setLanguage(bilingual ? 'bilingual' : lang);
    completedOnboarding();
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.logoOuter}>
          <View style={styles.logoInner} />
        </View>
        <Text style={styles.title}>{t('appName')}</Text>
        <Text style={styles.tagline}>{t('tagline')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>{t('onboardingLangSection')}</Text>
        <View style={styles.langRow}>
          <TouchableOpacity
            style={[styles.langCard, lang === 'en' && styles.langCardActive]}
            onPress={() => setLang('en')}
            activeOpacity={0.85}
          >
            <Text style={styles.langEmoji}>🇬🇧</Text>
            <Text style={[styles.langLabel, lang === 'en' && styles.langLabelActive]}>
              {t('langEn')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langCard, lang === 'pl' && styles.langCardActive]}
            onPress={() => setLang('pl')}
            activeOpacity={0.85}
          >
            <Text style={styles.langEmoji}>🇵🇱</Text>
            <Text style={[styles.langLabel, lang === 'pl' && styles.langLabelActive]}>
              {t('langPl')}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.bilingualRow}
          onPress={() => setBilingual(!bilingual)}
          activeOpacity={0.8}
        >
          <View style={[styles.check, bilingual && styles.checkOn]}>
            {bilingual ? <Text style={styles.checkMark}>✓</Text> : null}
          </View>
          <Text style={styles.bilingualLabel}>{t('bilingual')}</Text>
          <View style={styles.proBadge}>
            <Text style={styles.proText}>{t('pro')}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.continueBtn} onPress={onContinue} activeOpacity={0.9}>
        <Text style={styles.continueText}>{t('continue')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onContinue} style={styles.skip} hitSlop={{ top: 12, bottom: 12 }}>
        <Text style={styles.skipText}>{t('skip')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  hero: { alignItems: 'center', marginBottom: spacing.xl },
  logoOuter: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoInner: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.accent,
    transform: [{ rotate: '45deg' }],
  },
  title: {
    fontSize: fontSizes.hero,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: fontSizes.h3,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardLabel: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.md,
  },
  langRow: { flexDirection: 'row', gap: spacing.md },
  langCard: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.button,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
  },
  langCardActive: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  langEmoji: { fontSize: 28, marginBottom: spacing.xs },
  langLabel: { fontSize: fontSizes.small, color: colors.textSecondary },
  langLabelActive: { color: colors.text, fontWeight: '600' },
  bilingualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  checkMark: { color: colors.text, fontSize: 12, fontWeight: '800' },
  bilingualLabel: { flex: 1, fontSize: fontSizes.body, color: colors.text },
  proBadge: {
    backgroundColor: colors.gold,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  proText: { fontSize: fontSizes.micro, color: colors.background, fontWeight: '800' },
  continueBtn: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md + 4,
    borderRadius: borderRadius.pill,
    alignItems: 'center',
  },
  continueText: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  skip: { marginTop: spacing.lg, alignItems: 'center' },
  skipText: { fontSize: fontSizes.small, color: colors.muted },
});
