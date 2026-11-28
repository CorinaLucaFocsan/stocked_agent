import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottleIcon } from '@/components/Bottle';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle } from '@/components/SetupScreen';
import { levelLabel, roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, imageTile, layout, radius, sizes, space, stock, stockLevel, type } from '@/theme/tokens';

const DOT = space.sm; // roommate attribution dot

// S2: What do you already have?
export default function Cupboard() {
  const { cupboard } = useHousehold();

  return (
    <SetupScreen step={2} footer={<Button label="Next" onPress={() => router.push('/setup/essentials')} />}>
      <SetupTitle>What do you already have?</SetupTitle>

      <Pressable
        onPress={() => router.push('/setup/add-item')}
        accessibilityRole="search"
        style={({ pressed }) => [styles.search, pressed && styles.pressed]}
      >
        <Icon name="search" size={sizes.icon.sm} color={colors.textMuted} />
        <Text style={[type.body, styles.placeholder]}>Search a product</Text>
      </Pressable>

      <View style={styles.section}>
        <Text style={type.label}>In the cupboard</Text>
        <Text style={type.label}>{cupboard.length} items</Text>
      </View>

      <View style={styles.list}>
        {cupboard.map((entry) => {
          const fraction = entry.amount.kind === 'level' ? entry.amount.level : entry.amount.fraction;
          const level = stockLevel(fraction);
          // Low/out: the quantity turns butter. Nothing else changes color (§7.3).
          const qtyColor = level === 'stocked' ? undefined : { color: stock[level].text };
          return (
            <View key={entry.id} style={styles.item}>
              <View style={styles.image} accessibilityLabel="Product image">
                <Icon name={entry.itemId} size={sizes.icon.lg + space.sm} color={colors.textMuted} />
              </View>
              <View style={styles.name}>
                <Text style={type.bodyStrong}>{entry.name}</Text>
                <Text style={type.caption}>{entry.size}</Text>
                <View style={styles.from}>
                  <View style={[styles.dot, { backgroundColor: roommates[entry.from].color }]} />
                  <Text style={type.caption}>From {roommates[entry.from].name}</Text>
                </View>
              </View>
              <View style={styles.amount}>
                {entry.amount.kind === 'level' ? (
                  <>
                    <BottleIcon level={entry.amount.level} />
                    <Text style={[type.caption, styles.center, qtyColor]}>{levelLabel(entry.amount.level)}</Text>
                  </>
                ) : (
                  <>
                    <Text style={[type.countSmall, qtyColor]}>{entry.amount.count}</Text>
                    <Text style={[type.caption, styles.center]}>{entry.amount.unit}</Text>
                  </>
                )}
              </View>
            </View>
          );
        })}
      </View>

      <Text style={type.caption}>Estimates get sharper after a few restocks.</Text>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  search: {
    height: sizes.buttonHeight.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  placeholder: { color: colors.textMuted },
  section: { flexDirection: 'row', justifyContent: 'space-between', marginTop: space.xs },
  list: { gap: layout.listGap },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  image: {
    width: imageTile.lg - space.xs,
    height: imageTile.lg - space.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, gap: space['2xs'] },
  from: { flexDirection: 'row', alignItems: 'center', gap: space.xs + space['2xs'] },
  dot: { width: DOT, height: DOT, borderRadius: radius.pill },
  amount: { minWidth: layout.hitTarget + space.lg, alignItems: 'center', gap: space['2xs'] },
  center: { textAlign: 'center' },
  pressed: { backgroundColor: colors.surfacePressed },
});
