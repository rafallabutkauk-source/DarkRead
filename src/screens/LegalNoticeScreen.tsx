import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';
import { useAppStore } from '../store/useAppStore';
import { colors, fontSizes, spacing } from '../constants/theme';

export function LegalNoticeScreen() {
  const { t } = useLanguage();
  const acceptLegal = useAppStore((s) => s.acceptLegal);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('legalNoticeTitle')}</Text>
        <Text style={styles.body}>{t('legalNoticeBody')}</Text>
      </ScrollView>
      <TouchableOpacity style={styles.acceptBtn} onPress={acceptLegal} activeOpacity={0.8}>
        <Text style={styles.acceptText}>{t('legalAccept')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xl },
  title: { fontSize: fontSizes.h2, color: colors.text, fontFamily: 'DMSerifDisplay_400Regular', marginBottom: spacing.md },
  body: { fontSize: fontSizes.body, color: colors.muted, lineHeight: 24 },
  acceptBtn: { backgroundColor: colors.accent, paddingVertical: spacing.md, borderRadius: 8, alignItems: 'center', marginTop: spacing.md },
  acceptText: { fontSize: fontSizes.body, color: colors.background, fontWeight: '600' },
});
