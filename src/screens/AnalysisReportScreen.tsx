import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { transcribe } from '../services/transcriptionService';
import { analyse } from '../services/analysisService';
import { useAppStore } from '../store/useAppStore';
import { useLanguage } from '../hooks/useLanguage';
import { TacticCard } from '../components/TacticCard';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';
import type { AnalysisResult } from '../types';

export function AnalysisReportScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { t } = useLanguage();
  const params = (route.params || {}) as {
    audioUri?: string;
    language?: string;
    filename?: string;
    queueItemId?: string;
  };
  const addReport = useAppStore((s) => s.addReport);
  const incrementAnalysis = useAppStore((s) => s.incrementAnalysis);
  const removeQueueItem = useAppStore((s) => s.removeQueueItem);

  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [exportReportId, setExportReportId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!params.audioUri) return;
      try {
        const lang = (params.language === 'pl' ? 'pl' : 'en') as 'en' | 'pl';
        const trans = await transcribe(params.audioUri, lang);
        const anal = await analyse(trans.transcript, lang);
        setAnalysis(anal);
        const id = `r_${Date.now()}`;
        addReport({
          id,
          audioUri: params.audioUri,
          filename: params.filename ?? t('recording'),
          language: lang,
          transcription: trans,
          analysis: anal,
          createdAt: Date.now(),
        });
        setExportReportId(id);
        incrementAnalysis();
        if (params.queueItemId) removeQueueItem(params.queueItemId);
      } catch (e) {
        setError(e instanceof Error ? e.message : t('errorGeneric'));
      } finally {
        setLoading(false);
      }
    };
    run();
    // Intentionally run once per navigation params (avoid double analysis on store updates)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- addReport/incrementAnalysis stable from zustand
  }, [params.audioUri, params.language, params.filename, params.queueItemId]);

  const nav = navigation as unknown as {
    navigate: (name: string, params?: object) => void;
    goBack: () => void;
  };
  const onExport = () => {
    if (exportReportId) nav.navigate('Export', { reportId: exportReportId });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered} edges={['top', 'bottom']}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>{t('analysing')}…</Text>
      </SafeAreaView>
    );
  }
  if (error) {
    return (
      <SafeAreaView style={styles.centered} edges={['top', 'bottom']}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => nav.goBack()}>
          <Text style={styles.backBtnText}>{t('back')}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
  if (!analysis) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.topBarBtn} hitSlop={12}>
          <Text style={styles.backChevron}>‹</Text>
          <Text style={styles.topBarBack}>{t('back')}</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>{t('report')}</Text>
        <TouchableOpacity
          onPress={onExport}
          style={styles.topBarBtnRight}
          disabled={!exportReportId}
        >
          <Text style={[styles.exportLink, !exportReportId && styles.exportLinkDisabled]}>
            {t('exportReport')}
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.disclaimerBox}>
          <Text style={styles.disclaimerText}>{t('disclaimerAnalysis')}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>{t('aiSummary')}</Text>
          <Text style={styles.summaryText}>{analysis.summary}</Text>
        </View>
        <Text style={styles.sectionTitle}>{t('tacticsSection')}</Text>
        {analysis.tactics.map((tac, i) => (
          <TacticCard key={i} tactic={tac} />
        ))}
        <Text style={styles.sectionTitle}>{t('timeline')}</Text>
        {analysis.timeline.map((e, i) => (
          <View key={i} style={styles.timelineRow}>
            <View style={styles.timelineLine}>
              <View style={styles.timelineDot} />
            </View>
            <Text style={styles.timelineText}>
              {e.time}s – {e.event} [{e.tag}]
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  loadingText: { marginTop: spacing.md, color: colors.textSecondary, fontSize: fontSizes.body },
  error: { color: colors.accent, textAlign: 'center', marginBottom: spacing.lg },
  backBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  backBtnText: { color: colors.accent, fontSize: fontSizes.body, fontWeight: '600' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topBarBtn: { flexDirection: 'row', alignItems: 'center', minWidth: 72 },
  backChevron: { fontSize: 28, color: colors.accent, marginRight: -4, marginTop: -2 },
  topBarBack: { fontSize: fontSizes.small, color: colors.accent, fontWeight: '600' },
  topBarTitle: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '700',
    fontFamily: 'DMSerifDisplay_400Regular',
  },
  topBarBtnRight: { minWidth: 72, alignItems: 'flex-end' },
  exportLink: {
    fontSize: fontSizes.micro,
    color: colors.accent,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  exportLinkDisabled: { opacity: 0.35 },
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  disclaimerBox: {
    padding: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderLeftWidth: 4,
    borderLeftColor: colors.gold,
  },
  disclaimerText: { fontSize: fontSizes.caption, color: colors.textSecondary, lineHeight: 20 },
  summaryCard: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: borderRadius.card,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
  },
  summaryTitle: { fontSize: fontSizes.h3, color: colors.text, fontWeight: '700' },
  summaryText: {
    fontSize: fontSizes.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  timelineRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  timelineLine: { width: 12, alignItems: 'center', marginRight: spacing.sm, paddingTop: 6 },
  timelineDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent },
  timelineText: { flex: 1, fontSize: fontSizes.small, color: colors.text, lineHeight: 20 },
});
