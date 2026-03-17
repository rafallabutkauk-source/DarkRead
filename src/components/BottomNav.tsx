import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';

type TabId = 'record' | 'upload' | 'insights' | 'learn';
const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'record', label: 'Record', icon: '⊕' },
  { id: 'upload', label: 'Upload', icon: '◈' },
  { id: 'insights', label: 'Insights', icon: '◉' },
  { id: 'learn', label: 'Learn', icon: '○' },
];

type Props = {
  active: TabId;
  onSelect: (id: TabId) => void;
  t: (key: string) => string;
};

export function BottomNav({ active, onSelect, t }: Props) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        const label = t(tab.id === 'record' ? 'record' : tab.id === 'upload' ? 'upload' : tab.id === 'insights' ? 'insights' : 'learn');
        return (
          <TouchableOpacity key={tab.id} onPress={() => onSelect(tab.id)} style={styles.tab} activeOpacity={0.7}>
            <Text style={[styles.icon, isActive && styles.iconActive]}>{tab.icon}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  icon: { fontSize: 20, color: colors.muted },
  iconActive: { color: colors.accent },
  label: { fontSize: fontSizes.caption, color: colors.muted, marginTop: 2 },
  labelActive: { color: colors.accent },
});
