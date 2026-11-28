import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LogoMark } from '@/components/Logo';
import { appName, household } from '@/data/mock';
import { imessage, imessageChrome, logo, sizes, space } from '@/theme/tokens';

const PREVIEW_MARK = sizes.avatar.xl; // the app icon look: mark on #191D1B (§6)

// iOS rich link preview for the invite. The preview image is Stocked's (app icon on bg);
// the caption is standard iOS chrome.
export function JoinLinkCard({ onPress, mine }: { onPress: () => void; mine: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={({ pressed }) => [styles.card, mine ? styles.right : styles.left, pressed && styles.pressed]}
    >
      <View style={styles.preview}>
        <LogoMark size={PREVIEW_MARK} />
      </View>
      <View style={styles.caption}>
        <View style={styles.titleRow}>
          <LogoMark size={logo.minSize} />
          <Text style={styles.title}>
            Join {household.name} on {appName}
          </Text>
        </View>
        <Text style={styles.domain}>stocked.app</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: imessage.bubbleMaxWidth, borderRadius: imessage.bubbleRadius, overflow: 'hidden' },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  preview: {
    height: imessageChrome.linkPreviewHeight,
    backgroundColor: logo.appIconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    backgroundColor: imessage.bubbleReceived,
    paddingVertical: imessageChrome.bubblePaddingV,
    paddingHorizontal: imessageChrome.bubblePaddingH,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  title: {
    flexShrink: 1,
    fontFamily: imessage.fontFamily,
    fontSize: imessage.fontSize - 2,
    fontWeight: '600',
    color: imessage.textReceived,
  },
  domain: { fontFamily: imessage.fontFamily, fontSize: imessageChrome.metaSize, color: imessage.textSecondary },
  pressed: { opacity: 0.8 },
});
