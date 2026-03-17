import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';
import { tactics } from '../constants/tactics';
import { BottomNav } from '../components/BottomNav';
import { colors, fontSizes, spacing } from '../constants/theme';

const CATEGORIES = ['All', 'Mind Control', 'NLP', 'Body Lang.', 'Covert'];

type Props = { onNav: (tab: string) => void };

export function LearnScreen({ onNav }: Props) {
  const { t, tStr, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = tactics.filter((tac) => {
    const matchSearch = !search || tac.name.toLowerCase().includes(search.toLowerCase()) || tac.namepl.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || tac.category === category;
    return matchSearch && matchCat;
  });

  return (
    <View style={styles.container}>
      <TextInput style={styles.search} placeholder={t('search')} value={search} onChangeText={setSearch} placeholderTextColor={colors.muted} />
      <Text style={styles.sourceNote}>{t('tacticsSourceNote')}</Text>
      <ScrollView horizontal style={styles.pills} contentContainerStyle={styles.pillsContent}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity key={c} onPress={() => setCategory(c)} style={[styles.pill, category === c && styles.pillActive]}>
            <Text style={[styles.pillText, category === c && styles.pillTextActive]}>{t(c === 'All' ? 'all' : c === 'Mind Control' ? 'mindControl' : c === 'NLP' ? 'nlp' : c === 'Body Lang.' ? 'bodyLang' : 'covert')}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {filtered.map((tac) => (
          <View key={tac.id} style={styles.row}>
            <Text style={styles.rowNum}>{tactics.indexOf(tac) + 1}</Text>
            <View style={styles.rowBody}>
              <Text style={styles.rowName}>{lang === 'pl' ? tac.namepl : tac.name}</Text>
              <Text style={styles.rowCat}>{tac.category}</Text>
            </View>
            <View style={[styles.dangerBadge, tac.danger === 'HIGH' && styles.dangerHigh, tac.danger === 'MED' && styles.dangerMed]}>
              <Text style={styles.dangerText}>{t(tac.danger.toLowerCase() as 'high' | 'med' | 'low')}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <BottomNav active="learn" onSelect={onNav} t={tStr} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  search: { margin: spacing.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 8, color: colors.text },
  sourceNote: { fontSize: fontSizes.caption, color: colors.muted, marginHorizontal: spacing.lg, marginBottom: spacing.sm },
  pills: { maxHeight: 44, marginBottom: spacing.sm },
  pillsContent: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  pill: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 999 },
  pillActive: { borderColor: colors.accent },
  pillText: { fontSize: fontSizes.small, color: colors.muted },
  pillTextActive: { color: colors.accent },
  list: { flex: 1 },
  listContent: { padding: spacing.lg, paddingBottom: 100 },
  row: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: 8, marginBottom: spacing.sm },
  rowNum: { width: 28, fontSize: fontSizes.small, color: colors.muted },
  rowBody: { flex: 1 },
  rowName: { fontSize: fontSizes.body, color: colors.text },
  rowCat: { fontSize: fontSizes.caption, color: colors.muted },
  dangerBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: colors.muted },
  dangerHigh: { backgroundColor: colors.accent },
  dangerMed: { backgroundColor: colors.gold },
  dangerText: { fontSize: 10, color: colors.background },
});
