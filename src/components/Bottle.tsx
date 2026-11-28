import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { ClipPath, Defs, Line, Path, Rect } from 'react-native-svg';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { levelLabel, type Level } from '@/data/mock';
import { colors, layout, space, stock, stockLevel, type } from '@/theme/tokens';

// Small bottle showing how full a liquid item is (S2 cupboard list).
// Fill follows the stock colors: pistachio when fine, butter when low or out.
export function BottleIcon({ level }: { level: Level }) {
  const fill = 24 * level;
  return (
    <Svg width={18} height={30} viewBox="0 0 18 30">
      <Rect x="5" y="1" width="8" height="4" rx="1" fill="none" stroke={colors.textMuted} strokeWidth={1.5} />
      <Rect x="1" y={29 - fill} width="16" height={fill} fill={stock[stockLevel(level)].fill} />
      <Rect x="1" y="5" width="16" height="24" rx="4" fill="none" stroke={colors.textMuted} strokeWidth={1.5} />
    </Svg>
  );
}

// Big bottle gauge (S2b). Drag anywhere on the bottle, in 5% steps.
// The bold label follows the handle; Full and Empty mark the ends.
const W = 108;
const H = 156;
const TOP = 20; // body top, in points
const BODY = 132; // body height
const STEP = 0.05;
const LABEL_GAP = space['2xl'] - space['2xs']; // hide an end label when the moving label gets this close
const END_LABEL_HALF = (type.caption.lineHeight ?? 16) / 2;
const CURRENT_LABEL_HALF = (type.bodyStrong.lineHeight ?? 22) / 2;
const FILL_OPACITY = 0.35;

function levelFromY(y: number): Level {
  const raw = 1 - (y - TOP) / BODY;
  const clamped = Math.max(0, Math.min(1, raw));
  return Math.round(clamped / STEP) * STEP;
}

type Props = { level: Level; onChange: (l: Level) => void };

export function BottleGauge({ level, onChange }: Props) {
  const lineY = TOP + BODY * (1 - level);
  const label = levelLabel(level);
  const lvl = stockLevel(level);

  const pan = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    onBegin: (e) => onChange(levelFromY(e.y)),
    onUpdate: (e) => onChange(levelFromY(e.y)),
  });

  const nudge = (d: number) => onChange(Math.max(0, Math.min(1, Math.round((level + d) / STEP) * STEP)));

  return (
    <View style={styles.row}>
      <GestureDetector gesture={pan}>
        <View
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="How much is left"
          accessibilityValue={{ text: `${label}, ${Math.round(level * 100)} percent` }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => nudge(e.nativeEvent.actionName === 'increment' ? 0.1 : -0.1)}
        >
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <Defs>
              <ClipPath id="bottle">
                <Rect x="5" y={TOP} width="66" height={BODY} rx="17" />
              </ClipPath>
            </Defs>
            <Rect x="24" y="5" width="28" height="15" rx="4" fill={colors.surfaceRaised} stroke={colors.textMuted} strokeWidth={2.5} />
            <Rect x="5" y={lineY} width="66" height={H - lineY} fill={stock[lvl].fill} opacity={FILL_OPACITY} clipPath="url(#bottle)" />
            <Rect x="5" y={TOP} width="66" height={BODY} rx="17" fill="none" stroke={colors.textMuted} strokeWidth={2.5} />
            <Line x1="5" y1={lineY} x2="72" y2={lineY} stroke={stock[lvl].fill} strokeWidth={3} />
            <Rect x="71" y={lineY - 24} width="34" height="48" rx="17" fill={colors.primary} />
            <Path
              d={`M81 ${lineY - 11} L88 ${lineY - 17} L95 ${lineY - 11} M81 ${lineY + 11} L88 ${lineY + 17} L95 ${lineY + 11}`}
              fill="none"
              stroke={colors.onPrimary}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Line x1="82" y1={lineY - 2.5} x2="94" y2={lineY - 2.5} stroke={colors.onPrimary} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1="82" y1={lineY + 2.5} x2="94" y2={lineY + 2.5} stroke={colors.onPrimary} strokeWidth={2.2} strokeLinecap="round" />
          </Svg>
        </View>
      </GestureDetector>

      <View style={styles.scale}>
        {Math.abs(lineY - TOP) >= LABEL_GAP && (
          <Pressable onPress={() => onChange(1)} hitSlop={HIT_SLOP} style={[styles.end, { top: TOP - END_LABEL_HALF }]}>
            <Text style={type.caption}>Full</Text>
          </Pressable>
        )}
        {Math.abs(lineY - (TOP + BODY)) >= LABEL_GAP && (
          <Pressable
            onPress={() => onChange(0)}
            hitSlop={HIT_SLOP}
            style={[styles.end, { top: TOP + BODY - END_LABEL_HALF }]}
          >
            <Text style={type.caption}>Empty</Text>
          </Pressable>
        )}
        {/* The amount is the quantity: butter when low or out (§7.3) */}
        <Text
          style={[type.bodyStrong, styles.current, { top: lineY - CURRENT_LABEL_HALF, color: stock[lvl].text }]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    </View>
  );
}

const HIT_SLOP = (layout.hitTarget - (type.caption.lineHeight ?? 16)) / 2;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: space.xl },
  scale: { flex: 1, height: H },
  end: { position: 'absolute', left: 0 },
  current: { position: 'absolute', left: 0, right: 0 },
});
