import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../hooks/useLanguage';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';

const FALLBACK_PRIVACY = 'https://YOUR_ORG.github.io/DarkRead/privacy-policy.html';
const FALLBACK_TERMS = 'https://YOUR_ORG.github.io/DarkRead/terms-of-use.html';

export function AboutScreen() {
  const { t } = useLanguage();
  const navigation = useNavigation();
  const nav = navigation as unknown as { goBack: () => void };

  const extra = Constants.expoConfig?.extra as
    | { privacyPolicyUrl?: string; termsUrl?: string }
    | undefined;
  const privacyUrl =
    process.env.EXPO_PUBLIC_PRIVACY_URL ?? extra?.privacyPolicyUrl ?? FALLBACK_PRIVACY;
  const termsUrl = process.env.EXPO_PUBLIC_TERMS_URL ?? extra?.termsUrl ?? FALLBACK_TERMS;
  const version = Constants.expoConfig?.version ?? '1.0.0';

  const open = (url: string) => Linking.openURL(url).catch(() => {});

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.backBtn} hitSlop={12}>
          <Text style={styles.backText}>‹ {t('back')}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('aboutTitle')}</Text>
        <Text style={styles.version}>
          {t('aboutVersion')}: {version}
        </Text>
        <Text style={styles.body}>{t('aboutBody')}</Text>
        <TouchableOpacity
          style={styles.linkBtn}
          onPress={() => open(privacyUrl)}
          activeOpacity={0.85}
        >
          <Text style={styles.linkBtnText}>{t('aboutPrivacy')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.linkBtnOutline}
          onPress={() => open(termsUrl)}
          activeOpacity={0.85}
        >
          <Text style={styles.linkBtnTextOutline}>{t('aboutTerms')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t('aboutSentryNote')}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  topBar: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  backBtn: { alignSelf: 'flex-start' },
  backText: { fontSize: fontSizes.body, color: colors.accent, fontWeight: '600' },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    marginBottom: spacing.sm,
  },
  version: { fontSize: fontSizes.small, color: colors.gold, marginBottom: spacing.lg },
  body: {
    fontSize: fontSizes.body,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  linkBtn: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.button,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  linkBtnText: { color: colors.text, fontWeight: '700', fontSize: fontSizes.body },
  linkBtnOutline: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.button,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  linkBtnTextOutline: { color: colors.text, fontWeight: '600', fontSize: fontSizes.body },
  note: { fontSize: fontSizes.caption, color: colors.muted, lineHeight: 20 },
});
