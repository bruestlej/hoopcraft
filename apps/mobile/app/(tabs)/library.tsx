import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { CATEGORY_LABELS, type Play, type PlayCategory } from '@hoopcraft/shared';
import { usePlays } from '../../src/lib/api';
import { colors, spacing } from '../../src/theme';

const ALL = 'all';

export default function LibraryScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(params.category ?? ALL);
  const { data = [], isFetching } = usePlays(query, category === ALL ? undefined : category);

  const filters = useMemo(
    () => [ALL, ...(Object.keys(CATEGORY_LABELS) as PlayCategory[])],
    [],
  );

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

      <FlatList
        horizontal
        data={filters}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => {
          const active = category === item;
          const label = item === ALL ? 'All' : CATEGORY_LABELS[item as PlayCategory];
          return (
            <Pressable
              onPress={() => setCategory(item)}
              style={[styles.filter, active && styles.filterActive]}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
            </Pressable>
          );
        }}
      />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={styles.meta}>
            {isFetching ? 'Syncing…' : `${data.length} actions`}
          </Text>
        }
        renderItem={({ item }) => <PlayRow play={item} />}
      />
    </View>
  );
}

function PlayRow({ play }: { play: Play }) {
  return (
    <Pressable style={styles.row} onPress={() => router.push(`/play/${play.slug}`)}>
      <View style={styles.indexBadge}>
        <Text style={styles.indexText}>{play.index}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{play.name}</Text>
        <Text style={styles.def} numberOfLines={2}>
          {play.definition}
        </Text>
        <Text style={styles.tags}>
          {CATEGORY_LABELS[play.category]} · {play.difficulty}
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
  filters: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: 8 },
  filter: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: colors.bgElevated,
  },
  filterActive: { backgroundColor: colors.hardwood, borderColor: colors.hardwood },
  filterText: { fontFamily: 'DMSans_500Medium', color: colors.chalkMuted, fontSize: 13 },
  filterTextActive: { color: colors.chalk },
  list: { paddingHorizontal: spacing.lg, paddingBottom: 40 },
  meta: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    marginBottom: spacing.sm,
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
