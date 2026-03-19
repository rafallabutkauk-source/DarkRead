import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';

type Props = { title?: string };

export function PDFPreview({ title = 'Report' }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>PDF preview (expo-print)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.03)',
    minHeight: 200,
    justifyContent: 'center',
  },
  title: { fontSize: fontSizes.h3, color: colors.text },
  hint: { fontSize: fontSizes.small, color: colors.muted, marginTop: 8 },
});
