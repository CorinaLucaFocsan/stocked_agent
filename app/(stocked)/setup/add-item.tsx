import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BottleGauge } from '@/components/Bottle';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { NameChip } from '@/components/NameChip';
import { Radio } from '@/components/Radio';
import { SetupScreen, setupBox, setupText } from '@/components/SetupScreen';
import { roommateOrder, searchCatalog, type Level, type RoommateId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

// S2b: Add an item
export default function AddItem() {
  const { addToCupboard } = useHousehold();
  const [query, setQuery] = useState('dish so');
  const results = searchCatalog(query);
  const [picked, setPicked] = useState<string | null>(results[0]?.id ?? null);
  const [level, setLevel] = useState<Level>(0.5);
  const [from, setFrom] = useState<RoommateId>('jordan');

  const selected = results.some((r) => r.id === picked) ? picked : null;

  const add = () => {
    if (!selected) return;
    addToCupboard(selected, level, from);
    router.back();
  };

  return (
    <SetupScreen
      title="Add an item"
      leading="close"
      scroll={false}
      footer={<Button label="Add to cupboard" onPress={add} disabled={!selected} />}
    >
      <View style={[setupBox.row, setupBox.selected, styles.search]}>
        <Icon name="search" size={18} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={(q) => {
            setQuery(q);
            setPicked(searchCatalog(q)[0]?.id ?? null);
          }}
          placeholder="Search a product"
          placeholderTextColor={colors.muted}
          selectionColor={colors.primary}
          style={styles.searchInput}
          autoCorrect={false}
          accessibilityLabel="Search a product"
        />
      </View>

      <View>
        {results.map((p, i) => (
          <Pressable
            key={p.id}
            onPress={() => setPicked(p.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: p.id === selected }}
            style={[styles.result, i === results.length - 1 && styles.resultLast]}
          >
            <View style={styles.image}>
              <Icon name={p.itemId} size={26} color={colors.muted} />
            </View>
            <View style={styles.name}>
              <Text style={styles.nameText}>{p.name}</Text>
              <Text style={setupText.small}>{p.size}</Text>
            </View>
            <Radio on={p.id === selected} />
          </Pressable>
        ))}
      </View>

      <Text style={[setupText.label, styles.labelTight]}>How much is left?</Text>
      <View style={[setupBox.row, styles.level]}>
        <BottleGauge level={level} onChange={setLevel} />
      </View>

      <Text style={[setupText.label, styles.labelTight]}>Who brought it?</Text>
      <View style={styles.chips}>
        {roommateOrder.map((id) => (
          <NameChip key={id} person={id} selected={id === from} onPress={() => setFrom(id)} />
        ))}
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  search: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, borderWidth: 2.5 },
  searchInput: { flex: 1, color: colors.ink, fontSize: 15, height: '100%' },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  resultLast: { borderBottomWidth: 0 },
  image: {
    width: 42,
    height: 42,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1 },
  nameText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  labelTight: { marginTop: spacing.xs },
  level: { paddingTop: 10, paddingBottom: 8, paddingHorizontal: spacing.lg },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
});
