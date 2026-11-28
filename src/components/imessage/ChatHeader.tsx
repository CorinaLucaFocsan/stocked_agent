import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { household } from '@/data/mock';
import { imessage, imessageChrome, layout, radius, sizes, space } from '@/theme/tokens';

// iOS group chat header: back chevron, group avatar, group name (standard iOS dark, §2)
export function ChatHeader() {
  return (
    <View style={styles.bar}>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back" style={styles.back}>
        <Icon name="back" size={sizes.icon.md} color={imessage.bubbleSent} />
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
    paddingTop: space.xs,
    paddingBottom: space.sm,
    backgroundColor: imessage.bg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: imessage.separator,
  },
  back: {
    position: 'absolute',
    left: space.xs,
    top: space.xs,
    width: layout.hitTarget,
    height: layout.hitTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center', gap: space['2xs'] },
  avatar: {
    width: imessageChrome.headerAvatar,
    height: imessageChrome.headerAvatar,
    borderRadius: radius.pill,
    backgroundColor: imessage.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: imessage.fontFamily,
    fontSize: imessageChrome.metaSize + 1,
    fontWeight: '700',
    color: imessage.textReceived,
  },
  name: { fontFamily: imessage.fontFamily, fontSize: imessageChrome.metaSize, color: imessage.textReceived },
});
