import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { tactics } from '../constants/tactics';
import { BottomNav } from '../components/BottomNav';

const MODULES = [
  { id: 'record', emoji: '⊕', nameKey: 'record', subKey: 'recordSub' },
  { id: 'upload', emoji: '◈', nameKey: 'upload', subKey: 'uploadSub' },
  { id: 'insights', emoji: '◉', nameKey: 'insights', subKey: 'insightsSub' },
  { id: 'learn', emoji: '○', nameKey: 'learn', subKey: 'learnSub' },
];

type Props = { onNav: (tab: string) => void };

export function HomeScreen({ onNav }: Props) {
  const { t, tStr } = useLanguage();
  const analysisCount = useAppStore((s) => s.analysisCount);
  const awareness = Math.min(100, analysisCount * 10);
  const tacticOfDay = tactics[Math.floor(Math.random() * tactics.length)];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.appName}>{t('appName')}</Text>
          <Text style={styles.tagline}>{t('tagline')}</Text>
        </View>
        <View style={styles.awarenessRow}>
          <Text style={styles.awarenessLabel}>{t('awarenessLevel')}</Text>
          <View style={styles.awarenessBar}>
            <View style={[styles.awarenessFill, { width: `${awareness}%` }]} />
          </View>
          <Text style={styles.awarenessPct}>{awareness}%</Text>
        </View>
        <View style={styles.tacticCard}>
          <View style={styles.tacticBar} />
          <Text style={styles.tacticLabel}>{t('tacticOfTheDay')}</Text>
          <Text style={styles.tacticName}>{tacticOfDay.name}</Text>
        </View>
        <View style={styles.grid}>
          {MODULES.map((m) => (
            <TouchableOpacity key={m.id} style={styles.moduleCard} onPress={() => onNav(m.id)}>
              <Text style={styles.moduleEmoji}>{m.emoji}</Text>
              <Text style={styles.moduleName}>{tStr(m.nameKey)}</Text>
              <Text style={styles.moduleSub}>{tStr(m.subKey)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <BottomNav active="record" onSelect={(id) => onNav(id)} t={tStr} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  header: { marginBottom: spacing.lg },
  appName: { fontSize: fontSizes.h2, color: colors.text, fontFamily: 'DMSerifDisplay_400Regular' },
  tagline: { fontSize: fontSizes.small, color: colors.muted, marginTop: 4 },
  awarenessRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  awarenessLabel: { fontSize: fontSizes.caption, color: colors.muted, width: 100 },
  awarenessBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  awarenessFill: { height: '100%', backgroundColor: colors.accent, borderRadius: 4 },
  awarenessPct: {
    fontSize: fontSizes.caption,
    color: colors.text,
    marginLeft: 8,
    width: 36,
    textAlign: 'right',
  },
  tacticCard: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
  },
  tacticBar: {},
  tacticLabel: { fontSize: fontSizes.caption, color: colors.muted },
  tacticName: { fontSize: fontSizes.h3, color: colors.text, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  moduleCard: {
    width: '47%',
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  moduleEmoji: { fontSize: 28, marginBottom: 4 },
  moduleName: { fontSize: fontSizes.body, color: colors.text },
  moduleSub: { fontSize: fontSizes.caption, color: colors.muted, marginTop: 2 },
});
