import { StyleSheet, View } from 'react-native';
import { colors, radius, sizes, space } from '@/theme/tokens';

const SIZE = sizes.avatar.xs; // 20
const DOT = space.md - space['2xs']; // 10

export function Radio({ on }: { on: boolean }) {
  return <View style={[styles.ring, on && styles.ringOn]}>{on && <View style={styles.dot} />}</View>;
}

const styles = StyleSheet.create({
  ring: {
    width: SIZE,
    height: SIZE,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOn: { borderColor: colors.primary },
  dot: { width: DOT, height: DOT, borderRadius: radius.pill, backgroundColor: colors.primary },
});
