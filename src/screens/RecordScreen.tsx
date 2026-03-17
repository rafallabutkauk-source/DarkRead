import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { useLanguage } from '../hooks/useLanguage';
import { VoiceOrb } from '../components/VoiceOrb';
import { BottomNav } from '../components/BottomNav';
import { colors, fontSizes, spacing } from '../constants/theme';

type Props = { onAnalysis: (audioUri: string) => void; onNav: (tab: string) => void };

export function RecordScreen({ onAnalysis, onNav }: Props) {
  const { t, tStr } = useLanguage();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [livePitch, setLivePitch] = useState(120);
  const [liveStress, setLiveStress] = useState(1.0);
  const [livePause, setLivePause] = useState(0);

  const startRecording = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true, staysActiveInBackground: false, shouldDuckAndroid: true, playThroughEarpieceAndroid: false });
      const { recording: rec } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      setRecording(rec);
    } catch (e) {
      console.warn(e);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecording(null);
    if (uri) onAnalysis(uri);
  };

  return (
    <View style={styles.container}>
      <VoiceOrb isActive={!!recording} />
      <TouchableOpacity style={[styles.recordBtn, recording && styles.recordBtnStop]} onPress={recording ? stopRecording : startRecording}>
        <Text style={styles.recordBtnText}>{recording ? t('recordStop') : t('recordStart')}</Text>
      </TouchableOpacity>
      <View style={styles.metrics}>
        <Text style={styles.metricLabel}>{t('pitchHz')}</Text>
        <Text style={styles.metricValue}>{livePitch}</Text>
        <Text style={styles.metricLabel}>{t('stress')}</Text>
        <Text style={styles.metricValue}>{liveStress.toFixed(1)}</Text>
        <Text style={styles.metricLabel}>{t('pauseMs')}</Text>
        <Text style={styles.metricValue}>{livePause}</Text>
      </View>
      <View style={styles.liveStrip}>
        <Text style={styles.liveText}>{t('liveSignal')}: {recording ? t('recordingLive') : t('ready')}</Text>
      </View>
      <BottomNav active="record" onSelect={onNav} t={tStr} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, alignItems: 'center' },
  recordBtn: { marginTop: spacing.lg, backgroundColor: colors.accent, paddingVertical: spacing.md, paddingHorizontal: spacing.xl * 2, borderRadius: 8 },
  recordBtnStop: { backgroundColor: colors.muted },
  recordBtnText: { fontSize: fontSizes.body, color: colors.background, fontWeight: '600' },
  metrics: { flexDirection: 'row', marginTop: spacing.xl, gap: spacing.lg },
  metricLabel: { fontSize: fontSizes.caption, color: colors.muted },
  metricValue: { fontSize: fontSizes.body, color: colors.text, fontFamily: 'IBMPlexMono_400Regular' },
  liveStrip: { marginTop: spacing.md, padding: spacing.sm, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, width: '100%' },
  liveText: { fontSize: fontSizes.caption, color: colors.muted },
});
