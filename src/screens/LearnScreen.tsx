import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';
import { tactics } from '../constants/tactics';
import { colors, fontSizes, spacing, borderRadius, TAB_BAR_OFFSET } from '../constants/theme';

const CATEGORIES = ['All', 'Mind Control', 'NLP', 'Body Lang.', 'Covert'];

export function LearnScreen() {
  const { t, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = tactics.filter((tac) => {
    const matchSearch =
      !search ||
      tac.name.toLowerCase().includes(search.toLowerCase()) ||
      tac.namepl.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || tac.category === category;
    return matchSearch && matchCat;
  });

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('learn')}</Text>
        <Text style={styles.subtitle}>{t('learnSub')}</Text>
      </View>
      <TextInput
        style={styles.search}
        placeholder={t('search')}
        value={search}
        onChangeText={setSearch}
        placeholderTextColor={colors.muted}
      />
      <Text style={styles.sourceNote}>{t('tacticsSourceNote')}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pills}
        contentContainerStyle={styles.pillsContent}
      >
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.pill, category === c && styles.pillActive]}
            activeOpacity={0.8}
          >
            <Text style={[styles.pillText, category === c && styles.pillTextActive]}>
              {t(
                c === 'All'
                  ? 'all'
                  : c === 'Mind Control'
                    ? 'mindControl'
                    : c === 'NLP'
                      ? 'nlp'
                      : c === 'Body Lang.'
                        ? 'bodyLang'
                        : 'covert'
              )}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.map((tac) => (
          <View key={tac.id} style={styles.row}>
            <View style={styles.rowNumWrap}>
              <Text style={styles.rowNum}>{tactics.indexOf(tac) + 1}</Text>
            </View>
            <View style={styles.rowBody}>
              <Text style={styles.rowName}>{lang === 'pl' ? tac.namepl : tac.name}</Text>
              <Text style={styles.rowCat}>{tac.category}</Text>
            </View>
            <View
              style={[
                styles.dangerBadge,
                tac.danger === 'HIGH' && styles.dangerHigh,
                tac.danger === 'MED' && styles.dangerMed,
              ]}
            >
              <Text style={styles.dangerText}>
                {t(tac.danger.toLowerCase() as 'high' | 'med' | 'low')}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingTop: 0, marginBottom: spacing.sm },
  title: {
    fontSize: fontSizes.h2,
    color: colors.text,
    fontFamily: 'DMSerifDisplay_400Regular',
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: fontSizes.small, color: colors.textSecondary, marginTop: spacing.xs },
  search: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: borderRadius.button,
    color: colors.text,
    fontSize: fontSizes.body,
    backgroundColor: colors.surface,
  },
  sourceNote: {
    fontSize: fontSizes.caption,
    color: colors.muted,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  pills: { maxHeight: 44, marginBottom: spacing.sm },
  pillsContent: { paddingHorizontal: spacing.lg, gap: spacing.sm, paddingRight: spacing.xl },
  pill: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.pill,
    backgroundColor: colors.surface,
  },
  pillActive: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  pillText: { fontSize: fontSizes.small, color: colors.textSecondary },
  pillTextActive: { color: colors.text, fontWeight: '600' },
  list: { flex: 1 },
  listContent: { paddingHorizontal: spacing.lg, paddingBottom: TAB_BAR_OFFSET + spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.sm,
  },
  rowNumWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowNum: { fontSize: fontSizes.small, color: colors.textSecondary, fontWeight: '600' },
  rowBody: { flex: 1 },
  rowName: { fontSize: fontSizes.body, color: colors.text, fontWeight: '500' },
  rowCat: { fontSize: fontSizes.caption, color: colors.muted, marginTop: 2 },
  dangerBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.muted,
  },
  dangerHigh: { backgroundColor: colors.accent },
  dangerMed: { backgroundColor: colors.gold },
  dangerText: { fontSize: 10, color: '#fffcf7', fontWeight: '700' },
});
