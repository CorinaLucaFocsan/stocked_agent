import { Pressable, StyleSheet, Text } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { roommates, type RoommateId } from '@/data/mock';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

type Props = { person: RoommateId; selected: boolean; onPress: () => void };

// Pick-a-person chip. The roommate color stays on the avatar only (§3);
// selection uses the selected-row tint and a primary border.
export function NameChip({ person, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      hitSlop={(layout.hitTarget - sizes.buttonHeight.sm) / 2}
      style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}
    >
      <Avatar person={person} size="xs" />
      <Text style={[type.label, selected && styles.selectedText]}>{roommates[person].name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: sizes.buttonHeight.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingLeft: space.sm,
    paddingRight: space.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: { backgroundColor: colors.primaryTint, borderColor: colors.primary },
  selectedText: { color: colors.primary },
  pressed: { backgroundColor: colors.surfacePressed },
});
