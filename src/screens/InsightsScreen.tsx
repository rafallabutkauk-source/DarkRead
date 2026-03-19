import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { colors, fontSizes, spacing, borderRadius, TAB_BAR_OFFSET } from '../constants/theme';

export function InsightsScreen() {
  const navigation = useNavigation();
  const { t } = useLanguage();
  const goAbout = () =>
    (navigation as unknown as { navigate: (n: string) => void }).navigate('About');
  const analysisCount = useAppStore((s) => s.analysisCount);
  const reports = useAppStore((s) => s.reports);

  const weekRange = useMemo(() => {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    return `${weekStart.toLocaleDateString()} – ${new Date().toLocaleDateString()}`;
  }, []);

  const tacticsDetected = reports.reduce((acc, r) => acc + (r.analysis?.tactics?.length ?? 0), 0);
  const scoreDisplay = Math.min(99, 12 + analysisCount * 7 + tacticsDetected * 2);

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{t('insights')}</Text>
        <Text style={styles.subtitle}>{t('insightsSub')}</Text>
      </View>

      <Text style={styles.weekRange}>{weekRange}</Text>

      <View style={styles.scoreCard}>
        <View style={styles.scoreRing}>
          <Text style={styles.scoreValue}>{scoreDisplay}</Text>
          <Text style={styles.scoreHint}>{t('awarenessLevel')}</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{tacticsDetected || '—'}</Text>
            <Text style={styles.statLabel}>{t('tacticsSection')}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{reports.length || '—'}</Text>
            <Text style={styles.statLabel}>{t('report')}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{analysisCount}</Text>
            <Text style={styles.statLabel}>{t('analysesRun')}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionHeading}>{t('tacticOfTheDay')}</Text>
      <View style={styles.insightList}>
        <View style={styles.insightItem}>
          <View style={styles.insightAccent} />
          <View style={styles.insightBody}>
            <Text style={styles.insightTitle}>{t('insightsWeekTitle')}</Text>
            <Text style={styles.insightDesc}>
              {analysisCount > 0 ? t('insightsActiveHint') : t('insightsEmptyHint')}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.proBanner}>
        <Text style={styles.proBannerTitle}>{t('unlockPro')}</Text>
        <Text style={styles.proBannerText}>
          {t('fullTranscription')} · {t('toneCharts')} · {t('defenceAdvice')}
        </Text>
      </View>

      <TouchableOpacity style={styles.aboutRow} onPress={goAbout} activeOpacity={0.75}>
        <Text style={styles.aboutLink}>{t('aboutLink')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: TAB_BAR_OFFSET + spacing.xl },
  header: { marginBottom: spacing.sm },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: fontSizes.small, color: colors.textSecondary, marginTop: spacing.xs },
  weekRange: { fontSize: fontSizes.caption, color: colors.muted, marginBottom: spacing.lg },
  scoreCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  scoreRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 3,
    borderColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.accentSoft,
  },
  scoreValue: {
    fontSize: fontSizes.hero,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
  },
  scoreHint: { fontSize: fontSizes.micro, color: colors.textSecondary, marginTop: 2 },
  statsRow: { flexDirection: 'row', marginTop: spacing.lg, alignSelf: 'stretch', gap: spacing.sm },
  statBox: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.backgroundMuted,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: { fontSize: fontSizes.h3, color: colors.text, fontWeight: '700' },
  statLabel: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  sectionHeading: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.md,
  },
  insightList: { marginBottom: spacing.lg },
  insightItem: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  insightAccent: {
    width: 4,
    backgroundColor: colors.gold,
    borderRadius: 2,
    marginRight: spacing.md,
  },
  insightBody: { flex: 1 },
  insightTitle: { fontSize: fontSizes.body, color: colors.text, fontWeight: '600' },
  insightDesc: {
    fontSize: fontSizes.small,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  proBanner: {
    borderRadius: borderRadius.card,
    padding: spacing.lg,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  proBannerTitle: {
    fontSize: fontSizes.body,
    color: colors.gold,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  proBannerText: { fontSize: fontSizes.small, color: colors.textSecondary, lineHeight: 20 },
  aboutRow: { alignItems: 'center', paddingVertical: spacing.md, marginTop: spacing.sm },
  aboutLink: {
    fontSize: fontSizes.small,
    color: colors.accent,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
