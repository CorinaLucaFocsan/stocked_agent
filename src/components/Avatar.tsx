import { StyleSheet, Text, View } from 'react-native';
import { roommates, type RoommateId } from '@/data/mock';
import { colors } from '@/theme';

const sizes = { sm: 24, md: 36, lg: 48 } as const;
type Size = keyof typeof sizes;

type Props = { person: RoommateId; size?: Size };

// A person's initial in a circle of their color
export function Avatar({ person, size = 'md' }: Props) {
  const r = roommates[person];
  const d = sizes[size];
  return (
    <View style={[styles.circle, { width: d, height: d, borderRadius: d / 2, backgroundColor: r.color }]}>
      <Text style={[styles.initial, { fontSize: d * 0.44 }]}>{r.initial}</Text>
    </View>
  );
}

type StackProps = { people: RoommateId[]; size?: Size; ringColor?: string };

// Overlapping avatars, e.g. "M J P" in a header
export function AvatarStack({ people, size = 'sm', ringColor = colors.background }: StackProps) {
  const d = sizes[size];
  return (
    <View style={styles.row}>
      {people.map((id, i) => (
        <View
          key={id}
          style={{ marginLeft: i === 0 ? 0 : -d * 0.3, borderRadius: d, borderWidth: 2, borderColor: ringColor }}
        >
          <Avatar person={id} size={size} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.background, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center' },
});
