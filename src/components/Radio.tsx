import { StyleSheet, View } from 'react-native';
import { colors } from '@/theme';

export function Radio({ on }: { on: boolean }) {
  return <View style={[styles.ring, on && styles.ringOn]}>{on && <View style={styles.dot} />}</View>;
}

const styles = StyleSheet.create({
  ring: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOn: { borderColor: colors.primary },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
});
