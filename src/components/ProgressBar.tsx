import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';

type Props = {
  value: number; // 0 to 1
  color?: string; // primary for stock levels, neutral for fairness
  height?: number;
  trackColor?: string; // background by default (for bars on a card); surface for bars on the page
};

export function ProgressBar({ value, color = colors.primary, height = 6, trackColor = colors.background }: Props) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={[styles.track, { height, backgroundColor: trackColor }]}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
