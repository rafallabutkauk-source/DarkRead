import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';
import type { FileQueueItem as FQI } from '../types';

type Props = { item: FQI };

export function FileItem({ item }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <View style={styles.meta}>
        {item.duration != null && <Text style={styles.metaText}>{item.duration}s</Text>}
        {item.size != null && <Text style={styles.metaText}>{(item.size / 1024).toFixed(1)} KB</Text>}
        <View style={[styles.badge, item.language === 'pl' && styles.badgePl]}>
          <Text style={styles.badgeText}>{item.language.toUpperCase()}</Text>
        </View>
        <Text style={styles.status}>{item.status}</Text>
      </View>
      {item.status === 'ANALYSING' && item.progress != null && (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 8, marginBottom: spacing.sm },
  name: { fontSize: fontSizes.body, color: colors.text },
  meta: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: spacing.sm },
  metaText: { fontSize: fontSizes.caption, color: colors.muted },
  badge: { backgroundColor: colors.accent, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgePl: { backgroundColor: colors.gold },
  badgeText: { fontSize: 10, color: colors.background },
  status: { fontSize: fontSizes.caption, color: colors.muted, marginLeft: 8 },
  progressTrack: { height: 4, backgroundColor: colors.border, borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.accent, borderRadius: 2 },
});
