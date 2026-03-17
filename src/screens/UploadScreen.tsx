import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { FileItem } from '../components/FileItem';
import { BottomNav } from '../components/BottomNav';
import { colors, fontSizes, spacing } from '../constants/theme';

type Props = { onNav: (tab: string) => void };

export function UploadScreen({ onNav }: Props) {
  const { t, tStr, lang } = useLanguage();
  const queue = useAppStore((s) => s.recordingQueue);
  const addToQueue = useAppStore((s) => s.addToQueue);

  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: 'audio/*', copyToCacheDirectory: true });
    if (res.canceled) return;
    const file = res.assets[0];
    addToQueue({ uri: file.uri, name: file.name, language: lang === 'pl' ? 'pl' : 'en' });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.langBar}>
          <Text style={styles.langLabel}>EN / PL</Text>
        </View>
        <TouchableOpacity style={styles.dropZone} onPress={pickFile}>
          <Text style={styles.dropText}>Tap to pick audio (mp3, m4a, wav, ogg, mp4)</Text>
        </TouchableOpacity>
        {queue.map((item) => (
          <FileItem key={item.id} item={item} />
        ))}
        {queue.length > 0 && (
          <TouchableOpacity style={styles.analyseBtn}>
            <Text style={styles.analyseBtnText}>{t('analyseAll')}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      <BottomNav active="upload" onSelect={onNav} t={tStr} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  langBar: { flexDirection: 'row', marginBottom: spacing.md },
  langLabel: { fontSize: fontSizes.small, color: colors.muted },
  dropZone: { borderWidth: 2, borderStyle: 'dashed', borderColor: colors.accent, borderRadius: 12, padding: spacing.xl, alignItems: 'center', marginBottom: spacing.lg },
  dropText: { fontSize: fontSizes.small, color: colors.muted },
  analyseBtn: { backgroundColor: colors.accent, paddingVertical: spacing.md, borderRadius: 8, alignItems: 'center', marginTop: spacing.sm },
  analyseBtnText: { fontSize: fontSizes.body, color: colors.background, fontWeight: '600' },
});
