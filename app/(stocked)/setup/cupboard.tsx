import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottleIcon } from '@/components/Bottle';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle, setupBox, setupText } from '@/components/SetupScreen';
import { levelLabel, roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

// S2: What do you already have?
export default function Cupboard() {
  const { cupboard } = useHousehold();

  return (
    <SetupScreen step={2} footer={<Button label="Next" onPress={() => router.push('/setup/essentials')} />}>
      <SetupTitle>What do you already have?</SetupTitle>

      <Pressable
        onPress={() => router.push('/setup/add-item')}
        accessibilityRole="search"
        style={({ pressed }) => [setupBox.row, styles.search, pressed && styles.pressed]}
      >
        <Icon name="search" size={18} color={colors.muted} />
        <Text style={styles.searchText}>Search a product</Text>
      </Pressable>

      <View style={styles.section}>
        <Text style={setupText.label}>In the cupboard</Text>
        <Text style={setupText.label}>{cupboard.length} items</Text>
      </View>

      {cupboard.map((entry) => (
        <View key={entry.id} style={[setupBox.row, styles.item]}>
          <View style={styles.image} accessibilityLabel="Product image">
            <Icon name={entry.itemId} size={32} color={colors.muted} />
          </View>
          <View style={styles.name}>
            <Text style={styles.nameText}>{entry.name}</Text>
            <Text style={setupText.small}>{entry.size}</Text>
            <Text style={setupText.small}>
              From <Text style={{ color: roommates[entry.from].color }}>{roommates[entry.from].name}</Text>
            </Text>
          </View>
          <View style={styles.amount}>
            {entry.amount.kind === 'level' ? (
              <>
                <BottleIcon level={entry.amount.level} />
                <Text style={styles.amountUnit}>{levelLabel(entry.amount.level)}</Text>
              </>
            ) : (
              <>
                <Text style={styles.amountCount}>{entry.amount.count}</Text>
                <Text style={styles.amountUnit}>{entry.amount.unit}</Text>
              </>
            )}
          </View>
        </View>
      ))}

      <Text style={setupText.small}>Estimates get sharper after a few restocks.</Text>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  search: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  searchText: { color: colors.muted, fontSize: 15 },
  section: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: 14, paddingHorizontal: spacing.md },
  image: {
    width: 60,
    height: 60,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, gap: 2 },
  nameText: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  amount: { minWidth: 62, alignItems: 'center', gap: 2 },
  amountCount: { color: colors.ink, fontSize: 20, fontWeight: '800' },
  amountUnit: { color: colors.muted, fontSize: 13, textAlign: 'center' },
  pressed: { opacity: 0.8 },
});
