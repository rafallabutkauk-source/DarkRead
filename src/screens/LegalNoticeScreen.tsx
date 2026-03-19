import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';

export function LegalNoticeScreen() {
  const { t } = useLanguage();
  const acceptLegal = useAppStore((s) => s.acceptLegal);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconBadge}>
          <Text style={styles.iconText}>!</Text>
        </View>
        <Text style={styles.title}>{t('legalNoticeTitle')}</Text>
        <Text style={styles.body}>{t('legalNoticeBody')}</Text>
      </ScrollView>
      <TouchableOpacity style={styles.acceptBtn} onPress={acceptLegal} activeOpacity={0.9}>
        <Text style={styles.acceptText}>{t('legalAccept')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xl },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    alignSelf: 'center',
  },
  iconText: { fontSize: 24, color: colors.gold, fontWeight: '800' },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  body: {
    fontSize: fontSizes.body,
    color: colors.textSecondary,
    lineHeight: 26,
    textAlign: 'center',
  },
  acceptBtn: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md + 4,
    borderRadius: borderRadius.pill,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  acceptText: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
