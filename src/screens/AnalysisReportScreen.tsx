import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { transcribe } from '../services/transcriptionService';
import { analyse } from '../services/analysisService';
import { useAppStore } from '../store/useAppStore';
import { useLanguage } from '../hooks/useLanguage';
import { TacticCard } from '../components/TacticCard';
import { colors, fontSizes, spacing } from '../constants/theme';
import type { AnalysisResult, TranscriptionResult } from '../types';

export function AnalysisReportScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { t } = useLanguage();
  const params = (route.params || {}) as { audioUri?: string; language?: string; filename?: string };
  const addReport = useAppStore((s) => s.addReport);
  const incrementAnalysis = useAppStore((s) => s.incrementAnalysis);

  const [transcription, setTranscription] = useState<TranscriptionResult | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!params.audioUri) return;
      try {
        const lang = (params.language === 'pl' ? 'pl' : 'en') as 'en' | 'pl';
        const trans = await transcribe(params.audioUri, lang);
        setTranscription(trans);
        const anal = await analyse(trans.transcript, lang);
        setAnalysis(anal);
        const report = {
          id: `r_${Date.now()}`,
          audioUri: params.audioUri,
          filename: params.filename ?? t('recording'),
          language: lang,
          transcription: trans,
          analysis: anal,
          createdAt: Date.now(),
        };
        addReport(report);
        incrementAnalysis();
      } catch (e) {
        setError(e instanceof Error ? e.message : t('errorGeneric'));
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [params.audioUri, params.language]);

  const onExport = () => (navigation as unknown as { navigate: (name: string, params?: object) => void }).navigate('Export', { reportId: 'latest' });

  if (loading) return <View style={styles.centered}><Text style={styles.text}>{t('analysing')}…</Text></View>;
  if (error) return <View style={styles.centered}><Text style={styles.error}>{error}</Text></View>;
  if (!analysis) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onExport} style={styles.exportBtn}>
        <Text style={styles.exportBtnText}>{t('exportReport')}</Text>
      </TouchableOpacity>
      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>{t('disclaimerAnalysis')}</Text>
      </View>
      <View style={styles.summaryCard}>
        <View style={styles.summaryBar} />
        <Text style={styles.summaryTitle}>{t('aiSummary')}</Text>
        <Text style={styles.summaryText}>{analysis.summary}</Text>
      </View>
      <Text style={styles.sectionTitle}>{t('tacticsSection')}</Text>
      {analysis.tactics.map((tac, i) => <TacticCard key={i} tactic={tac} />)}
      <Text style={styles.sectionTitle}>{t('timeline')}</Text>
      {analysis.timeline.map((e, i) => (
        <View key={i} style={styles.timelineRow}>
          <View style={styles.timelineDot} />
          <Text style={styles.timelineText}>{e.time}s – {e.event} [{e.tag}]</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  text: { color: colors.text },
  error: { color: colors.accent },
  exportBtn: { alignSelf: 'flex-end', padding: spacing.sm },
  exportBtnText: { fontSize: fontSizes.small, color: colors.accent },
  disclaimerBox: { padding: spacing.sm, marginBottom: spacing.md, backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 8, borderLeftWidth: 3, borderLeftColor: colors.muted },
  disclaimerText: { fontSize: fontSizes.caption, color: colors.muted, lineHeight: 18 },
  summaryCard: { padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 12, marginBottom: spacing.lg, borderLeftWidth: 4, borderLeftColor: colors.accent },
  summaryBar: {},
  summaryTitle: { fontSize: fontSizes.h3, color: colors.text },
  summaryText: { fontSize: fontSizes.body, color: colors.text, marginTop: 8 },
  sectionTitle: { fontSize: fontSizes.h3, color: colors.text, marginBottom: spacing.sm },
  timelineRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  timelineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent, marginRight: spacing.sm },
  timelineText: { fontSize: fontSizes.small, color: colors.text },
});
