import { Pressable, StyleSheet, Text } from 'react-native';
import { roommates, type RoommateId } from '@/data/mock';
import { colors, radius } from '@/theme';

type Props = { person: RoommateId; selected: boolean; onPress: () => void };

// Name tag in the person's color; filled when selected
export function NameChip({ person, selected, onPress }: Props) {
  const r = roommates[person];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.chip, { borderColor: r.color }, selected && { backgroundColor: r.color }]}
    >
      <Text style={[styles.text, { color: selected ? colors.background : r.color }]}>{r.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderWidth: 1.5, borderRadius: radius.pill, paddingVertical: 8, paddingHorizontal: 16 },
  text: { fontSize: 15, fontWeight: '700' },
});
