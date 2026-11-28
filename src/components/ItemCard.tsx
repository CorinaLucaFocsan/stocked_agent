import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StockChip } from '@/components/StockChip';
import { StockMeter } from '@/components/StockMeter';
import { colors, motion, radius, space, stock, stockLevel, type } from '@/theme/tokens';

// Design system §7.3: dashboard list row
type Props = {
  name: string;
  caption: string;
  fraction: number;
  meterLabel: string;
  trailing?: { value: string; unit?: string; numeric?: boolean }; // right column
  onPress?: () => void;
};

export function ItemCard({ name, caption, fraction, meterLabel, trailing, onPress }: Props) {
  const level = stockLevel(fraction);
  const content = (
    <>
      <View style={styles.grid}>
        <View style={styles.main}>
          <View style={styles.nameRow}>
            <Text style={type.bodyStrong}>{name}</Text>
            <StockChip fraction={fraction} />
          </View>
          <Text style={type.caption}>{caption}</Text>
        </View>
        {trailing && (
          <View style={styles.trailing}>
            <Text
              style={[
                trailing.numeric ? type.countSmall : type.label,
                // Low/out: the quantity turns butter. Nothing else changes color.
                level !== 'stocked' && { color: stock[level].text },
              ]}
            >
              {trailing.value}
            </Text>
            {trailing.unit && <Text style={type.caption}>{trailing.unit}</Text>}
          </View>
        )}
      </View>
      <StockMeter fraction={fraction} label={meterLabel} />
    </>
  );

  if (!onPress) return <View style={styles.card}>{content}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        pressed && { backgroundColor: colors.surfacePressed, transform: [{ scale: motion.pressScale }] },
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: space.md,
    paddingHorizontal: space.md + space['2xs'],
    gap: space.xs,
  },
  grid: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  main: { flex: 1, gap: space.xs },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  trailing: { alignItems: 'flex-end' },
});
