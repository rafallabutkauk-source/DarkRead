import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';

type Props = { label: string; value: number };

export function ToneBar({ label, value }: Props) {
  const pct = Math.min(100, Math.max(0, value * 100));
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.value}>{Math.round(pct)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  label: { width: 80, fontSize: fontSizes.caption, color: colors.muted },
  track: {
    flex: 1,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginHorizontal: spacing.sm,
  },
  fill: { height: '100%', backgroundColor: colors.accent, borderRadius: 3 },
  value: { width: 36, fontSize: fontSizes.caption, color: colors.text, textAlign: 'right' },
});
