import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing, borderRadius } from '../constants/theme';
import type { TacticFound } from '../types';

type Props = { tactic: TacticFound };

export function TacticCard({ tactic }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.bar} />
      <Text style={styles.name}>{tactic.name}</Text>
      <Text style={styles.confidence}>{Math.round(tactic.confidence * 100)}%</Text>
      {tactic.quote ? <Text style={styles.quote}>&ldquo;{tactic.quote}&rdquo;</Text> : null}
      <Text style={styles.explanation}>{tactic.explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: borderRadius.card,
    padding: spacing.lg,
    marginBottom: spacing.md,
    paddingLeft: spacing.lg + 6,
    overflow: 'hidden',
  },
  bar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: colors.accent,
    borderTopLeftRadius: borderRadius.card,
    borderBottomLeftRadius: borderRadius.card,
  },
  name: { fontSize: fontSizes.h3, color: colors.text, fontFamily: 'DMSerifDisplay_400Regular' },
  confidence: { fontSize: fontSizes.caption, color: colors.textSecondary, marginTop: spacing.xs },
  quote: {
    fontSize: fontSizes.body,
    color: colors.gold,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  explanation: {
    fontSize: fontSizes.small,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 20,
  },
});
