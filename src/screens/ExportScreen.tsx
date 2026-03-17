import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useLanguage } from '../hooks/useLanguage';
import { generatePDF, shareReport } from '../services/exportService';
import { PDFPreview } from '../components/PDFPreview';
import { colors, fontSizes, spacing } from '../constants/theme';

export function ExportScreen() {
  const { t } = useLanguage();
  const reports = useAppStore((s) => s.reports);
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'TXT'>('PDF');
  const [saved, setSaved] = useState(false);

  const report = reports[0];
  if (!report) {
    return (
      <View style={styles.centered}>
        <Text style={styles.text}>{t('noReportToExport')}</Text>
      </View>
    );
  }

  const onExport = async () => {
    const uri = await generatePDF(report.analysis, { includeTranscription: true, includeTacticBreakdown: true, includeToneCharts: false, includeDefenceAdvice: false });
    await shareReport(uri);
    setSaved(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>{t('report')}</Text>
        <Text style={styles.meta}>{report.filename} • {report.language}</Text>
      </View>
      <View style={styles.formatRow}>
        {(['PDF', 'CSV', 'TXT'] as const).map((f) => (
          <TouchableOpacity key={f} onPress={() => setFormat(f)} style={[styles.formatBtn, format === f && styles.formatBtnActive]}>
            <Text style={[styles.formatText, format === f && styles.formatTextActive]}>{t(f.toLowerCase() as 'pdf' | 'csv' | 'txt')}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {format === 'PDF' && <PDFPreview title={report.filename} />}
      <TouchableOpacity style={styles.exportBtn} onPress={onExport}>
        <Text style={styles.exportBtnText}>{t('exportReport')}</Text>
      </TouchableOpacity>
      {saved && <Text style={styles.saved}>{t('shared')}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: colors.text },
  previewCard: { padding: spacing.lg, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, marginBottom: spacing.lg },
  previewTitle: { fontSize: fontSizes.h2, color: colors.text },
  meta: { fontSize: fontSizes.small, color: colors.muted, marginTop: 4 },
  formatRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  formatBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 8 },
  formatBtnActive: { borderColor: colors.accent, backgroundColor: 'rgba(255,59,59,0.2)' },
  formatText: { fontSize: fontSizes.small, color: colors.muted },
  formatTextActive: { color: colors.accent },
  exportBtn: { marginTop: spacing.xl, backgroundColor: colors.accent, paddingVertical: spacing.md, borderRadius: 8, alignItems: 'center' },
  exportBtnText: { fontSize: fontSizes.body, color: colors.background, fontWeight: '600' },
  saved: { marginTop: spacing.sm, fontSize: fontSizes.small, color: colors.gold },
});
