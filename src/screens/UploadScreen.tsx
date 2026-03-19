import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as DocumentPicker from 'expo-document-picker';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { FileItem } from '../components/FileItem';
import { colors, fontSizes, spacing, borderRadius, TAB_BAR_OFFSET } from '../constants/theme';

export function UploadScreen() {
  const { t, lang } = useLanguage();
  const navigation = useNavigation();
  const queue = useAppStore((s) => s.recordingQueue);
  const addToQueue = useAppStore((s) => s.addToQueue);

  const enqueuePicked = useCallback(
    (uri: string, name: string) => {
      addToQueue({ uri, name, language: lang === 'pl' ? 'pl' : 'en' });
    },
    [addToQueue, lang]
  );

  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: 'audio/*',
      copyToCacheDirectory: true,
    });
    if (res.canceled) return;
    const file = res.assets[0];
    enqueuePicked(file.uri, file.name ?? 'audio');
  };

  /** Browser: drag-and-drop onto drop zone (no system file dialog). */
  const webDropHandlers =
    Platform.OS === 'web'
      ? {
          onDragOver: (e: { preventDefault: () => void }) => {
            e.preventDefault();
          },
          onDrop: (e: {
            preventDefault: () => void;
            dataTransfer?: { files?: FileList };
          }) => {
            e.preventDefault();
            const f = e.dataTransfer?.files?.[0];
            if (!f) return;
            const uri = URL.createObjectURL(f);
            enqueuePicked(uri, f.name || 'audio');
          },
        }
      : {};

  const runAnalysis = () => {
    if (queue.length === 0) return;
    const item = queue[0];
    (navigation as unknown as { navigate: (n: string, p: object) => void }).navigate(
      'AnalysisReport',
      {
        audioUri: item.uri,
        language: item.language,
        filename: item.name,
        queueItemId: item.id,
      }
    );
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('upload')}</Text>
          <Text style={styles.subtitle}>{t('uploadSub')}</Text>
        </View>

        <View
          style={styles.dropZoneOuter}
          // RN Web forwards these to the DOM node (div).
          {...(webDropHandlers as Record<string, unknown>)}
        >
          <TouchableOpacity style={styles.dropZone} onPress={pickFile} activeOpacity={0.85}>
            <Text style={styles.dropGlyph}>♪</Text>
            <Text style={styles.dropTitle}>{t('uploadTapTitle')}</Text>
            <Text style={styles.dropHint}>{t('uploadTapHint')}</Text>
            {Platform.OS === 'web' ? (
              <Text style={styles.dropWebDrag}>{t('uploadWebDrag')}</Text>
            ) : null}
          </TouchableOpacity>
        </View>

        {queue.length > 0 && (
          <View style={styles.queueSection}>
            <Text style={styles.queueLabel}>{t('uploadQueue')}</Text>
            {queue.map((item) => (
              <FileItem key={item.id} item={item} />
            ))}
            <TouchableOpacity
              style={[styles.analyseBtn, queue.length === 0 && styles.analyseBtnDisabled]}
              onPress={runAnalysis}
              disabled={queue.length === 0}
              activeOpacity={0.85}
            >
              <Text style={styles.analyseBtnText}>{t('analyseAll')}</Text>
            </TouchableOpacity>
            <Text style={styles.queueNote}>{t('uploadAnalyseNote')}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: spacing.lg, paddingBottom: TAB_BAR_OFFSET + spacing.xl },
  header: { marginBottom: spacing.lg },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: fontSizes.small, color: colors.textSecondary, marginTop: spacing.xs },
  dropZoneOuter: { marginBottom: spacing.lg },
  dropZone: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    borderRadius: borderRadius.card,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  dropWebDrag: {
    fontSize: fontSizes.caption,
    color: colors.muted,
    marginTop: spacing.md,
    textAlign: 'center',
    maxWidth: 280,
  },
  dropGlyph: { fontSize: 36, color: colors.accent, marginBottom: spacing.sm, opacity: 0.9 },
  dropTitle: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  dropHint: {
    fontSize: fontSizes.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  queueSection: { marginTop: spacing.sm },
  queueLabel: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.md,
  },
  analyseBtn: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md + 2,
    borderRadius: borderRadius.button,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  analyseBtnDisabled: { opacity: 0.45 },
  analyseBtnText: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  queueNote: {
    fontSize: fontSizes.caption,
    color: colors.muted,
    marginTop: spacing.md,
    lineHeight: 18,
  },
});
