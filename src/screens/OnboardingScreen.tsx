import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { colors, fontSizes, spacing } from '../constants/theme';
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
      <View style={styles.logo} />
      <Text style={styles.title}>{t('appName')}</Text>
      <Text style={styles.tagline}>{t('tagline')}</Text>
      <View style={styles.langRow}>
        <TouchableOpacity style={[styles.langCard, lang === 'en' && styles.langCardActive]} onPress={() => setLang('en')}>
          <View style={[styles.langBar, lang === 'en' && styles.langBarActive]} />
          <Text style={styles.langLabel}>{t('langEn')} 🇬🇧</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.langCard, lang === 'pl' && styles.langCardActive]} onPress={() => setLang('pl')}>
          <View style={[styles.langBar, lang === 'pl' && styles.langBarActive]} />
          <Text style={styles.langLabel}>{t('langPl')} 🇵🇱</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.bilingualRow} onPress={() => setBilingual(!bilingual)}>
        <Text style={styles.bilingualLabel}>{t('bilingual')}</Text>
        <View style={styles.proBadge}><Text style={styles.proText}>{t('pro')}</Text></View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.continueBtn} onPress={onContinue}>
        <Text style={styles.continueText}>{t('continue')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onContinue} style={styles.skip}>
        <Text style={styles.skipText}>{t('skip')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 80, height: 80, backgroundColor: colors.accent, transform: [{ rotate: '45deg' }], marginBottom: spacing.lg },
  title: { fontSize: fontSizes.h1, color: colors.text, fontFamily: 'DMSerifDisplay_400Regular' },
  tagline: { fontSize: fontSizes.h3, color: colors.accent, fontStyle: 'italic', marginTop: spacing.sm },
  langRow: { flexDirection: 'row', marginTop: spacing.xl, gap: spacing.md },
  langCard: { width: 140, padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.03)' },
  langCardActive: { borderColor: colors.accent },
  langBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, backgroundColor: 'transparent', borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
  langBarActive: { backgroundColor: colors.accent },
  langLabel: { fontSize: fontSizes.body, color: colors.text },
  bilingualRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg, gap: spacing.sm },
  bilingualLabel: { fontSize: fontSizes.body, color: colors.text },
  proBadge: { backgroundColor: colors.gold, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  proText: { fontSize: fontSizes.caption, color: colors.background },
  continueBtn: { marginTop: spacing.xl, backgroundColor: colors.accent, paddingVertical: spacing.md, paddingHorizontal: spacing.xl * 2, borderRadius: 8 },
  continueText: { fontSize: fontSizes.body, color: colors.background, fontWeight: '600' },
  skip: { marginTop: spacing.lg },
  skipText: { fontSize: fontSizes.small, color: colors.muted },
});
