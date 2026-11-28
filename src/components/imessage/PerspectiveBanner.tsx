import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { roommates, type RoommateId } from '@/data/mock';
import { colors, spacing } from '@/theme';

// Demo note shown when a chat flow switches whose phone we're looking at.
// Uses the app palette on purpose so it doesn't read as part of iMessage.
export function PerspectiveBanner({ viewer }: { viewer: RoommateId }) {
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Avatar person={viewer} size="sm" />
      <Text style={styles.text}>Now on {roommates[viewer].name}'s phone</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 14,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  text: { color: colors.onPrimary, fontSize: 13, fontWeight: '700' },
});
