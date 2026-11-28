import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import { motion, radius, sizes, stock, stockLevel } from '@/theme/tokens';

// Design system §7.1
type Props = {
  fraction: number; // 0 to 1
  large?: boolean; // 10px on item detail
  label: string; // e.g. "Dish soap, low, about 1 bottle left"
};

export function StockMeter({ fraction, large = false, label }: Props) {
  const f = Math.max(0, Math.min(1, fraction));
  const width = useRef(new Animated.Value(f)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      width.setValue(f);
      return;
    }
    Animated.timing(width, { toValue: f, duration: motion.slow, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [f, reduceMotion]);

  return (
    <View
      style={[styles.track, { height: large ? sizes.meterHeightLarge : sizes.meterHeight }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: stock[stockLevel(f)].fill,
            width: width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', backgroundColor: stock.track, borderRadius: radius.xs, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.xs },
});
