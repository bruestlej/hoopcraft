import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  CATEGORY_LABELS,
  type Difficulty,
  type PlayCategory,
} from '@hoopcraft/shared';
import { usePlays, unlockCatalogPlay, type CatalogPlay } from '../../src/lib/api';
import { useIsPro } from '../../src/lib/useIsPro';
import { colors, spacing } from '../../src/theme';

const ALL = 'all';

const DIFFICULTY_ORDER: Difficulty[] = ['intro', 'intermediate', 'advanced'];

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  intro: 'Intro',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

type DifficultySection = {
  title: string;
  difficulty: Difficulty;
  data: CatalogPlay[];
};

function resolveCategoryParam(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || raw === ALL) return ALL;
  return raw in CATEGORY_LABELS ? raw : ALL;
}

export default function LibraryScreen() {
  const params = useLocalSearchParams<{ category?: string | string[] }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(() => resolveCategoryParam(params.category));
  const { data: remotePlays = [], isFetching } = usePlays(query, category === ALL ? undefined : category);
  const isPro = useIsPro();
  const data = useMemo(
    () => remotePlays.map((play) => unlockCatalogPlay(play, isPro)),
    [remotePlays, isPro],
  );

  useEffect(() => {
    if (params.category == null) return;
    setCategory(resolveCategoryParam(params.category));
    setQuery('');
  }, [params.category]);

  const filters = useMemo(
    () => [ALL, ...(Object.keys(CATEGORY_LABELS) as PlayCategory[])],
    [],
  );

  const curriculumMode = category !== ALL;

  const allItems = useMemo(
    () => [...data].sort((a, b) => a.index - b.index),
    [data],
  );

  const sections = useMemo((): DifficultySection[] => {
    if (!curriculumMode) return [];
    return DIFFICULTY_ORDER.map((difficulty) => {
      const plays = data
        .filter((p) => p.difficulty === difficulty)
        .sort((a, b) => a.name.localeCompare(b.name));
      return {
        title: DIFFICULTY_LABELS[difficulty],
        difficulty,
        data: plays,
      };
    }).filter((section) => section.data.length > 0);
  }, [curriculumMode, data]);

  const metaLabel = isFetching
    ? 'Syncing…'
    : curriculumMode && category in CATEGORY_LABELS
      ? `${data.length} actions · ${CATEGORY_LABELS[category as PlayCategory]}${isPro ? '' : ' · Free + Pro'}`
      : `${data.length} actions${isPro ? '' : ' · Free + locked Pro'}`;

  const emptyMessage = query.trim()
    ? `No actions match “${query.trim()}”.`
    : 'No actions found.';

  return (
    <View style={styles.screen}>
      <View style={styles.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search actions, aliases, tags…"
          placeholderTextColor={colors.chalkMuted}
          style={styles.search}
          autoCorrect={false}
        />
      </View>

      <View style={styles.filtersWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {filters.map((item) => {
            const active = category === item;
            const label = item === ALL ? 'All' : CATEGORY_LABELS[item as PlayCategory];
            return (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                style={[styles.filter, active && styles.filterActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {curriculumMode ? (
        <SectionList
          style={styles.listFlex}
          sections={sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          stickySectionHeadersEnabled={false}
          ListHeaderComponent={<Text style={styles.meta}>{metaLabel}</Text>}
          ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionHeader}>
              {section.title}
              <Text style={styles.sectionCount}> · {section.data.length}</Text>
            </Text>
          )}
          renderItem={({ item }) => <PlayRow play={item} hideDifficulty category={category} />}
        />
      ) : (
        <FlatList
          style={styles.listFlex}
          data={allItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<Text style={styles.meta}>{metaLabel}</Text>}
          ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
          renderItem={({ item }) => <PlayRow play={item} />}
        />
      )}
    </View>
  );
}

function PlayRow({
  play,
  hideDifficulty = false,
  category,
}: {
  play: CatalogPlay;
  hideDifficulty?: boolean;
  category?: string;
}) {
  const locked = Boolean(play.locked);
  return (
    <Pressable
      style={[styles.row, locked && styles.rowLocked]}
      onPress={() =>
        router.push(
          category && category !== ALL
            ? { pathname: '/play/[slug]', params: { slug: play.slug, category } }
            : { pathname: '/play/[slug]', params: { slug: play.slug } },
        )
      }
    >
      <View style={styles.indexBadge}>
        <Text style={styles.indexText}>{play.index}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{play.name}</Text>
          {locked ? <Text style={styles.proBadge}>PRO</Text> : null}
        </View>
        <Text style={styles.def} numberOfLines={2}>
          {play.definition}
        </Text>
        <Text style={styles.tags}>
          {CATEGORY_LABELS[play.category]}
          {hideDifficulty ? '' : ` · ${play.difficulty}`}
          {play.aliases.length ? ` · ${play.aliases.join(', ')}` : ''}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  searchWrap: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  search: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.chalk,
    fontFamily: 'DMSans_400Regular',
  },
  filtersWrap: { flexGrow: 0, flexShrink: 0 },
  filters: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  filter: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: colors.bgElevated,
    alignSelf: 'center',
  },
  filterActive: { backgroundColor: colors.hardwood, borderColor: colors.hardwood },
  filterText: { fontFamily: 'DMSans_500Medium', color: colors.chalkMuted, fontSize: 13 },
  filterTextActive: { color: colors.chalk },
  listFlex: { flex: 1 },
  list: { paddingHorizontal: spacing.lg, paddingBottom: 40, flexGrow: 1 },
  meta: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    marginBottom: spacing.sm,
  },
  sectionHeader: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 22,
    color: colors.hardwoodSoft,
    letterSpacing: 1,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionCount: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.chalkMuted,
    letterSpacing: 0,
  },
  empty: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    padding: spacing.md,
    borderRadius: 14,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  rowLocked: { opacity: 0.92 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  proBadge: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    letterSpacing: 0.6,
    color: colors.bg,
    backgroundColor: colors.hardwoodSoft,
    overflow: 'hidden',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  indexBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: { fontFamily: 'BebasNeue_400Regular', color: colors.hardwoodSoft, fontSize: 18 },
  name: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 16 },
  def: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, marginTop: 4, lineHeight: 18 },
  tags: { fontFamily: 'DMSans_400Regular', color: colors.lane, marginTop: 6, fontSize: 12 },
});
