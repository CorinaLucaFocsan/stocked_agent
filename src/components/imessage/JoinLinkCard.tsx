import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { household } from '@/data/mock';
import { colors, imessage } from '@/theme';

// Rich link preview for the invite. Top uses the app palette (it's Stocked's), caption is iOS.
export function JoinLinkCard({ onPress, mine }: { onPress: () => void; mine: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={({ pressed }) => [styles.card, mine ? styles.right : styles.left, pressed && styles.pressed]}
    >
      <View style={styles.preview}>
        <Icon name="people" size={26} color={colors.primary} />
      </View>
      <View style={styles.caption}>
        <Text style={styles.title}>Join {household.name} on Stocked</Text>
        <Text style={styles.domain}>stocked.app</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '68%', borderRadius: 16, overflow: 'hidden' },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  preview: { height: 72, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  caption: { backgroundColor: imessage.received, paddingVertical: 8, paddingHorizontal: 12 },
  title: { color: imessage.text, fontSize: 14, fontWeight: '600' },
  domain: { color: imessage.secondary, fontSize: 12 },
  pressed: { opacity: 0.8 },
});
