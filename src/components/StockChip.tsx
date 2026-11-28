import { StyleSheet, Text, View } from 'react-native';
import { radius, space, stock, stockLevel, type } from '@/theme/tokens';

// Design system §7.2: only shown when low or out. Silence means fine.
const CHIP_HEIGHT = space.xl; // 20

export function StockChip({ fraction }: { fraction: number }) {
  const level = stockLevel(fraction);
  if (level === 'stocked') return null;
  const s = stock[level];
  return (
    <View style={[styles.chip, { backgroundColor: s.chipBg }]}>
      <Text style={[type.chip, { color: s.chipText }]}>{s.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: CHIP_HEIGHT,
    paddingHorizontal: space.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
