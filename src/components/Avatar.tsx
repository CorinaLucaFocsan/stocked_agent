import { StyleSheet, Text, View } from 'react-native';
import { roommates, type RoommateId } from '@/data/mock';
import { colors, fonts, radius, sizes, space } from '@/theme/tokens';

// Design system §7.5
type Size = keyof typeof sizes.avatar;

const RING = space['2xs']; // 2px ring and 2px gap
const INITIAL_SHARE = 0.45;
const OVERLAP = 0.3;
const MAX_STACK = 3;

type Props = {
  person: RoommateId;
  size?: Size;
  ring?: boolean; // "whose turn": primary ring with a bg gap
  dim?: boolean; // 35% opacity, e.g. not yet settled
};

export function Avatar({ person, size = 'md', ring = false, dim = false }: Props) {
  const r = roommates[person];
  const d = sizes.avatar[size];
  const circle = (
    <View style={[styles.center, { width: d, height: d, borderRadius: radius.pill, backgroundColor: r.color }]}>
      <Text style={[styles.initial, { fontSize: d * INITIAL_SHARE, color: r.ink }]} allowFontScaling={false}>
        {r.initial}
      </Text>
    </View>
  );
  const body = ring ? (
    <View
      style={[
        styles.center,
        { width: d + RING * 4, height: d + RING * 4, borderRadius: radius.pill, borderWidth: RING, borderColor: colors.primary },
      ]}
    >
      {circle}
    </View>
  ) : (
    circle
  );
  return (
    <View style={dim && styles.dim} accessibilityLabel={r.name}>
      {body}
    </View>
  );
}

type StackProps = { people: RoommateId[]; size?: Size; borderColor?: string; dimmed?: RoommateId[] };

// Overlapping group: 30% overlap, 2px border in the ground color, max 3 then "+N"
export function AvatarStack({ people, size = 'sm', borderColor = colors.bg, dimmed = [] }: StackProps) {
  const d = sizes.avatar[size];
  const shown = people.slice(0, MAX_STACK);
  const extra = people.length - shown.length;
  const item = (i: number) => ({
    marginLeft: i === 0 ? 0 : -d * OVERLAP,
    borderRadius: radius.pill,
    borderWidth: RING,
    borderColor,
  });
  return (
    <View style={styles.row}>
      {shown.map((id, i) => (
        <View key={id} style={item(i)}>
          <Avatar person={id} size={size} dim={dimmed.includes(id)} />
        </View>
      ))}
      {extra > 0 && (
        <View style={item(shown.length)}>
          <View style={[styles.center, styles.more, { width: d, height: d }]}>
            <Text style={[styles.moreText, { fontSize: d * INITIAL_SHARE }]}>+{extra}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  initial: { fontFamily: fonts.headingBold },
  row: { flexDirection: 'row', alignItems: 'center' },
  dim: { opacity: 0.35 },
  more: { borderRadius: radius.pill, backgroundColor: colors.surfaceRaised },
  moreText: { fontFamily: fonts.headingBold, color: colors.text },
});
