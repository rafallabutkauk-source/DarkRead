import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';
import { BottomNav } from '../components/BottomNav';
import { colors, fontSizes, spacing } from '../constants/theme';

type Props = { onNav: (tab: string) => void };

export function InsightsScreen({ onNav }: Props) {
  const { t, tStr } = useLanguage();
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.weekHeader}>{weekStart.toLocaleDateString()} – {new Date().toLocaleDateString()}</Text>
        <View style={styles.scoreCard}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>42</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statBox}><Text style={styles.statValue}>5</Text><Text style={styles.statLabel}>Tactics</Text></View>
            <View style={styles.statBox}><Text style={styles.statValue}>2</Text><Text style={styles.statLabel}>People</Text></View>
            <View style={styles.statBox}><Text style={styles.statValue}>3</Text><Text style={styles.statLabel}>Sessions</Text></View>
          </View>
        </View>
        <View style={styles.insightList}>
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>◉</Text>
            <Text style={styles.insightTitle}>Pattern detected</Text>
            <Text style={styles.insightDesc}>Gaslighting appeared in 2 sessions</Text>
          </View>
          <View style={styles.insightItem}>
            <Text style={styles.insightIcon}>◉</Text>
            <Text style={styles.insightTitle}>Awareness growth</Text>
            <Text style={styles.insightDesc}>+15% this week</Text>
          </View>
        </View>
        <View style={styles.proBanner}>
          <Text style={styles.proBannerText}>{t('unlockPro')}</Text>
        </View>
      </ScrollView>
      <BottomNav active="insights" onSelect={onNav} t={tStr} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  weekHeader: { fontSize: fontSizes.small, color: colors.muted, marginBottom: spacing.lg },
  scoreCard: { padding: spacing.lg, borderWidth: 1, borderColor: colors.border, borderRadius: 12, marginBottom: spacing.lg, alignItems: 'center' },
  scoreCircle: { width: 80, height: 80, borderRadius: 40, borderWidth: 4, borderColor: colors.accent, justifyContent: 'center', alignItems: 'center' },
  scoreValue: { fontSize: fontSizes.h1, color: colors.text },
  statsRow: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.lg },
  statBox: { flex: 1, padding: spacing.sm, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 8 },
  statValue: { fontSize: fontSizes.h3, color: colors.text },
  statLabel: { fontSize: fontSizes.caption, color: colors.muted },
  insightList: { marginBottom: spacing.lg },
  insightItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 8, marginBottom: spacing.sm },
  insightIcon: { marginRight: spacing.sm },
  insightTitle: { flex: 1, fontSize: fontSizes.body, color: colors.text },
  insightDesc: { fontSize: fontSizes.small, color: colors.muted },
  proBanner: { borderWidth: 2, borderColor: colors.gold, borderRadius: 12, padding: spacing.lg, alignItems: 'center' },
  proBannerText: { fontSize: fontSizes.body, color: colors.gold },
});
