import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { useLanguage } from '../hooks/useLanguage';
import { VoiceOrb } from '../components/VoiceOrb';
import { colors, fontSizes, spacing, borderRadius, TAB_BAR_OFFSET } from '../constants/theme';

type Props = { onAnalysis: (audioUri: string, language?: string, filename?: string) => void };

export function RecordScreen({ onAnalysis }: Props) {
  const { t, lang } = useLanguage();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [livePitch] = useState(120);
  const [liveStress] = useState(1.0);
  const [livePause] = useState(0);

  const startRecording = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(rec);
    } catch {
      Alert.alert(t('errorGeneric'), t('micPermission'));
    }
  };

  const stopRecording = async () => {
    if (!recording) return;
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecording(null);
    if (uri) onAnalysis(uri, lang === 'pl' ? 'pl' : 'en', t('recording'));
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>{t('record')}</Text>
        <Text style={styles.subtitle}>{t('recordSub')}</Text>
      </View>

      <View style={styles.orbSection}>
        <VoiceOrb isActive={!!recording} />
      </View>

      <TouchableOpacity
        style={[styles.recordBtn, recording && styles.recordBtnStop]}
        onPress={recording ? stopRecording : startRecording}
        activeOpacity={0.85}
      >
        <Text style={styles.recordBtnText}>{recording ? t('recordStop') : t('recordStart')}</Text>
      </TouchableOpacity>

      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>{t('pitchHz')}</Text>
          <Text style={styles.metricValue}>{livePitch}</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>{t('stress')}</Text>
          <Text style={styles.metricValue}>{liveStress.toFixed(1)}</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>{t('pauseMs')}</Text>
          <Text style={styles.metricValue}>{livePause}</Text>
        </View>
      </View>

      <View style={[styles.liveStrip, recording && styles.liveStripOn]}>
        <View style={[styles.liveDot, recording && styles.liveDotOn]} />
        <Text style={styles.liveText}>
          {t('liveSignal')}: {recording ? t('recordingLive') : t('ready')}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: TAB_BAR_OFFSET + spacing.xl,
    alignItems: 'center',
  },
  header: { alignSelf: 'stretch', marginBottom: spacing.md },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: fontSizes.small, color: colors.textSecondary, marginTop: spacing.xs },
  orbSection: { marginVertical: spacing.lg },
  recordBtn: {
    marginTop: spacing.sm,
    backgroundColor: colors.accent,
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.xxl * 2,
    borderRadius: borderRadius.pill,
    minWidth: 200,
    alignItems: 'center',
  },
  recordBtnStop: {
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  recordBtnText: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  metricsRow: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    marginTop: spacing.xl,
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  metricCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: fontSizes.micro,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metricValue: {
    fontSize: fontSizes.h3,
    color: colors.text,
    fontFamily: 'IBMPlexMono_400Regular',
    marginTop: spacing.xs,
  },
  liveStrip: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  liveStripOn: { borderColor: colors.accentSoft, backgroundColor: colors.accentSoft },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.muted },
  liveDotOn: { backgroundColor: colors.accent },
  liveText: { fontSize: fontSizes.small, color: colors.textSecondary, flex: 1 },
});
