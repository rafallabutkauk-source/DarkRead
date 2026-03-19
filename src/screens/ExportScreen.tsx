import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../store/useAppStore';
import { useLanguage } from '../hooks/useLanguage';
import {
  generatePDF,
  generateCSV,
  generateTXT,
  shareReport,
  shareTextExport,
} from '../services/exportService';
import { PDFPreview } from '../components/PDFPreview';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';

export function ExportScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { t } = useLanguage();
  const reports = useAppStore((s) => s.reports);
  const params = (route.params || {}) as { reportId?: string };

  const report = useMemo(() => {
    if (!reports.length) return undefined;
    if (params.reportId) return reports.find((r) => r.id === params.reportId) ?? reports[0];
    return reports[0];
  }, [reports, params.reportId]);

  const [format, setFormat] = useState<'PDF' | 'CSV' | 'TXT'>('PDF');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const nav = navigation as unknown as { goBack: () => void };

  const onExport = async () => {
    if (!report) return;
    setErr(null);
    setBusy(true);
    setSaved(false);
    try {
      const opts = {
        includeTranscription: true,
        includeTacticBreakdown: true,
        includeToneCharts: false,
        includeDefenceAdvice: false,
      };
      if (format === 'PDF') {
        const uri = await generatePDF(report.analysis, opts);
        await shareReport(uri, 'application/pdf');
      } else if (format === 'CSV') {
        await shareTextExport(generateCSV(report.analysis), 'csv');
      } else {
        await shareTextExport(generateTXT(report.analysis), 'txt');
      }
      setSaved(true);
    } catch {
      setErr(t('exportFailed'));
    } finally {
      setBusy(false);
    }
  };

  if (!report) {
    return (
      <SafeAreaView style={styles.centered} edges={['top', 'bottom']}>
        <Text style={styles.text}>{t('noReportToExport')}</Text>
        <TouchableOpacity style={styles.backOutline} onPress={() => nav.goBack()}>
          <Text style={styles.backOutlineText}>{t('back')}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.topBarBtn} hitSlop={12}>
          <Text style={styles.backChevron}>‹</Text>
          <Text style={styles.topBarBack}>{t('back')}</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>{t('exportReport')}</Text>
        <View style={styles.topBarSpacer} />
      </View>

      <View style={styles.container}>
        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>{t('report')}</Text>
          <Text style={styles.meta}>
            {report.filename} · {report.language}
          </Text>
        </View>

        <Text style={styles.formatLabel}>{t('exportFormat')}</Text>
        <View style={styles.formatRow}>
          {(['PDF', 'CSV', 'TXT'] as const).map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFormat(f)}
              style={[styles.formatBtn, format === f && styles.formatBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.formatText, format === f && styles.formatTextActive]}>
                {t(f.toLowerCase() as 'pdf' | 'csv' | 'txt')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {format === 'PDF' && <PDFPreview title={report.filename} />}

        {err ? <Text style={styles.errText}>{err}</Text> : null}

        <TouchableOpacity
          style={styles.exportBtn}
          onPress={onExport}
          disabled={busy}
          activeOpacity={0.85}
        >
          {busy ? (
            <ActivityIndicator color={colors.text} />
          ) : (
            <Text style={styles.exportBtnText}>{t('share')}</Text>
          )}
        </TouchableOpacity>

        {saved && !err ? <Text style={styles.saved}>{t('shared')}</Text> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  text: { color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.lg },
  backOutline: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: borderRadius.button,
  },
  backOutlineText: { color: colors.accent, fontWeight: '600' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topBarBtn: { flexDirection: 'row', alignItems: 'center', minWidth: 80 },
  backChevron: { fontSize: 28, color: colors.accent, marginRight: -4 },
  topBarBack: { fontSize: fontSizes.small, color: colors.accent, fontWeight: '600' },
  topBarTitle: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  topBarSpacer: { width: 80 },
  container: { flex: 1, padding: spacing.lg },
  previewCard: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.lg,
  },
  previewTitle: {
    fontSize: fontSizes.h3,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
  },
  meta: { fontSize: fontSizes.small, color: colors.textSecondary, marginTop: spacing.xs },
  formatLabel: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
  },
  formatRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  formatBtn: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.button,
    backgroundColor: colors.surface,
  },
  formatBtnActive: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  formatText: { fontSize: fontSizes.small, color: colors.textSecondary },
  formatTextActive: { color: colors.text, fontWeight: '600' },
  exportBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.accent,
    paddingVertical: spacing.md + 4,
    borderRadius: borderRadius.pill,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  exportBtnText: { fontSize: fontSizes.body, color: colors.text, fontWeight: '700' },
  errText: {
    color: colors.accent,
    fontSize: fontSizes.small,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  saved: {
    marginTop: spacing.md,
    fontSize: fontSizes.small,
    color: colors.gold,
    textAlign: 'center',
  },
});
