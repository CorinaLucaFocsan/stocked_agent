import { StyleSheet, View } from 'react-native';
import { colors, radius, sizes, stock } from '@/theme/tokens';

// Neutral bar, same color for everyone (fairness / spend).
// Stock levels use StockMeter instead.
type Props = { value: number; label: string };

export function ProgressBar({ value, label }: Props) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={styles.track} accessible accessibilityRole="progressbar" accessibilityLabel={label}>
      <View style={[styles.fill, { width: `${pct}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    height: sizes.meterHeightLarge,
    backgroundColor: stock.track,
    borderRadius: radius.xs,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.xs, backgroundColor: colors.textMuted },
});
