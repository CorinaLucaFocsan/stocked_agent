import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottleGauge } from '@/components/Bottle';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { NameChip } from '@/components/NameChip';
import { Radio } from '@/components/Radio';
import { SetupScreen } from '@/components/SetupScreen';
import { TextField } from '@/components/TextField';
import { roommateOrder, searchCatalog, type Level, type RoommateId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, imageTile, layout, radius, sizes, space, type } from '@/theme/tokens';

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
      <TextField
        value={query}
        onChangeText={(q) => {
          setQuery(q);
          setPicked(searchCatalog(q)[0]?.id ?? null);
        }}
        leading={<Icon name="search" size={sizes.icon.sm} color={colors.textMuted} />}
        placeholder="Search a product"
        autoCorrect={false}
        accessibilityLabel="Search a product"
      />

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
              <Icon name={p.itemId} size={sizes.icon.lg} color={colors.textMuted} />
            </View>
            <View style={styles.name}>
              <Text style={type.bodyStrong}>{p.name}</Text>
              <Text style={type.caption}>{p.size}</Text>
            </View>
            <Radio on={p.id === selected} />
          </Pressable>
        ))}
      </View>

      <Text style={[type.label, styles.labelGap]}>How much is left?</Text>
      <View style={styles.level}>
        <BottleGauge level={level} onChange={setLevel} />
      </View>

      <Text style={[type.label, styles.labelGap]}>Who brought it?</Text>
      <View style={styles.chips}>
        {roommateOrder.map((id) => (
          <NameChip key={id} person={id} selected={id === from} onPress={() => setFrom(id)} />
        ))}
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  result: {
    minHeight: layout.hitTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  resultLast: { borderBottomWidth: 0 },
  image: {
    width: imageTile.sm,
    height: imageTile.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1 },
  labelGap: { marginTop: space.xs },
  level: {
    paddingVertical: space.sm,
    paddingHorizontal: layout.cardPadding,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
