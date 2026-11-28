import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { roommates, type RoommateId } from '@/data/mock';
import { colors, radius, space, type } from '@/theme/tokens';

// Demo note shown when a chat flow switches whose phone we're looking at.
// It's a Stocked-side annotation, so it uses the Stocked system (tint, not a pistachio fill).
export function PerspectiveBanner({ viewer }: { viewer: RoommateId }) {
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Avatar person={viewer} size="xs" />
      <Text style={[type.label, styles.text]}>Now on {roommates[viewer].name}'s phone</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: space.sm,
    marginTop: space.sm,
    paddingVertical: space.xs + space['2xs'],
    paddingLeft: space.xs + space['2xs'],
    paddingRight: space.md,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryTint,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  text: { color: colors.primary },
});
