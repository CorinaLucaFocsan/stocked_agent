import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { household } from '@/data/mock';
import { imessage } from '@/theme';

// iOS group chat header: back chevron, group avatar, group name
export function ChatHeader() {
  return (
    <View style={styles.bar}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Back"
        style={styles.back}
      >
        <Icon name="back" size={20} color={imessage.sent} />
      </Pressable>
      <View style={styles.center}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>4B</Text>
        </View>
        <Text style={styles.name}>{household.name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 8,
    backgroundColor: imessage.header,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: imessage.separator,
  },
  back: { position: 'absolute', left: 12, top: 14 },
  center: { alignItems: 'center', gap: 2 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: imessage.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: imessage.text, fontSize: 13, fontWeight: '700' },
  name: { color: imessage.text, fontSize: 12 },
});
