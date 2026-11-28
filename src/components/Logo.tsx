import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors, logo, space, type, web } from '@/theme/tokens';

// Design system §6: Neat Stack, three stacked rounded bars from tokens.
type Ground = 'dark' | 'light' | 'primary';

type MarkProps = {
  size?: number; // box size; never below logo.minSize
  on?: Ground; // what it sits on
};

export function LogoMark({ size = 32, on = 'dark' }: MarkProps) {
  const s = Math.max(size, logo.minSize);
  return (
    <Svg width={s} height={s} viewBox={logo.viewBox} accessibilityLabel="Stocked">
      {logo.bars.map((b, i) => {
        // On pistachio: all bars onPrimary (§6). On a light page: deep pistachio top, dark base (addition).
        const fill =
          on === 'primary' ? colors.onPrimary : on === 'light' ? (i === 0 ? colors.primaryDeep : web.logoBars) : b.fill;
        return <Rect key={i} x={b.x} y={b.y} width={b.width} height={b.height} rx={b.rx} fill={fill} opacity={b.opacity} />;
      })}
    </Svg>
  );
}

// The mark's bars fill 58% of its box height (y 24 to 82 of 100) and end 16% from its right edge.
const BAR_HEIGHT_SHARE = 0.58;
const BAR_RIGHT_INSET = 0.16;
const CAP_HEIGHT = 0.7; // Gabarito cap height as a share of font size

// Lockup (§6): mark at 1.25× the wordmark cap size, 10px gap, lowercase "stocked".
export function Lockup({ suffix }: { suffix?: string }) {
  const fontSize = type.wordmark.fontSize ?? 24;
  const mark = (fontSize * CAP_HEIGHT * 1.25) / BAR_HEIGHT_SHARE;
  const gap = space.md - space['2xs'] - mark * BAR_RIGHT_INSET; // 10px from the bars, not the box
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel={`Stocked${suffix ? ` ${suffix}` : ''}`}>
      <LogoMark size={mark} />
      <Text style={[type.wordmark, { marginLeft: gap }]} maxFontSizeMultiplier={1.4}>
        stocked{suffix ? ` ${suffix}` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
