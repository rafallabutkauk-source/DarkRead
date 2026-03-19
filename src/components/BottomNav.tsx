import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fontSizes, spacing, borderRadius, shadows } from '../constants/theme';

type TabId = 'record' | 'upload' | 'insights' | 'learn';

const TABS: { id: TabId; glyph: string }[] = [
  { id: 'record', glyph: '●' },
  { id: 'upload', glyph: '▴' },
  { id: 'insights', glyph: '◆' },
  { id: 'learn', glyph: '◇' },
];

type Props = {
  active: TabId;
  onSelect: (id: TabId) => void;
  t: (key: string) => string;
};

export function BottomNav({ active, onSelect, t }: Props) {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, spacing.sm);

  return (
    <View style={[styles.wrap, { paddingBottom: bottom }]}>
      <View style={styles.bar}>
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          const label =
            tab.id === 'record'
              ? t('record')
              : tab.id === 'upload'
                ? t('upload')
                : tab.id === 'insights'
                  ? t('insights')
                  : t('learn');
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onSelect(tab.id)}
              style={styles.tab}
              activeOpacity={0.65}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={label}
            >
              <View style={[styles.glyphWrap, isActive && styles.glyphWrapActive]}>
                <Text style={[styles.glyph, isActive && styles.glyphActive]}>{tab.glyph}</Text>
              </View>
              <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.nav,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.xs,
    ...shadows.nav,
    ...Platform.select({
      web: { boxShadow: '0 12px 40px rgba(0,0,0,0.45)' } as object,
      default: {},
    }),
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
    minWidth: 0,
  },
  glyphWrap: {
    width: 36,
    height: 28,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  glyphWrapActive: {
    backgroundColor: colors.accentSoft,
  },
  glyph: {
    fontSize: 14,
    color: colors.muted,
  },
  glyphActive: {
    color: colors.accent,
  },
  label: {
    fontSize: fontSizes.micro,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  labelActive: {
    color: colors.text,
  },
});
