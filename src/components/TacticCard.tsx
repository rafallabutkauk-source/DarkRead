import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';
import type { TacticFound } from '../types';

type Props = { tactic: TacticFound };

export function TacticCard({ tactic }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.bar} />
      <Text style={styles.name}>{tactic.name}</Text>
      <Text style={styles.confidence}>{Math.round(tactic.confidence * 100)}%</Text>
      {tactic.quote ? <Text style={styles.quote}>"{tactic.quote}"</Text> : null}
      <Text style={styles.explanation}>{tactic.explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: spacing.md, marginBottom: spacing.md, borderLeftWidth: 0 },
  bar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, backgroundColor: colors.accent, borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
  name: { fontSize: fontSizes.h3, color: colors.text, fontFamily: 'DMSerifDisplay_400Regular' },
  confidence: { fontSize: fontSizes.small, color: colors.muted, marginTop: 4 },
  quote: { fontSize: fontSizes.body, color: colors.gold, fontStyle: 'italic', marginTop: 8 },
  explanation: { fontSize: fontSizes.small, color: colors.text, marginTop: 8 },
});
