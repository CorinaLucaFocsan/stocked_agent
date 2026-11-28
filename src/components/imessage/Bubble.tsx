import { StyleSheet, Text, View } from 'react-native';
import { LogoMark } from '@/components/Logo';
import { appName, roommates, type Sender } from '@/data/mock';
import { imessage, imessageChrome, logo, space } from '@/theme/tokens';

type Props = {
  from: Sender;
  text: string;
  mine: boolean; // sent by whoever's phone this is
  showName: boolean;
};

// One iMessage bubble: standard iOS dark mode and the system font (§2).
// Stocked's plain text messages are normal received bubbles; only its cards are branded.
export function Bubble({ from, text, mine, showName }: Props) {
  const bot = from === 'stocked';
  const name = bot ? appName : roommates[from].name;

  return (
    <View style={[styles.wrap, mine ? styles.right : styles.left]}>
      {showName && !mine && (
        <View style={styles.nameRow}>
          {bot && <LogoMark size={logo.minSize} />}
          <Text style={styles.name}>{name}</Text>
        </View>
      )}
      <View style={[styles.bubble, mine ? styles.sent : styles.received]}>
        <Text style={[styles.text, { color: mine ? imessage.textSent : imessage.textReceived }]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { maxWidth: imessage.bubbleMaxWidth },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    marginLeft: imessageChrome.bubblePaddingH,
    marginBottom: space['2xs'],
  },
  name: { fontFamily: imessage.fontFamily, fontSize: imessageChrome.nameSize, color: imessage.textSecondary },
  bubble: {
    paddingVertical: imessageChrome.bubblePaddingV,
    paddingHorizontal: imessageChrome.bubblePaddingH,
    borderRadius: imessage.bubbleRadius,
  },
  sent: { backgroundColor: imessage.bubbleSent, borderBottomRightRadius: imessageChrome.bubbleTailRadius },
  received: { backgroundColor: imessage.bubbleReceived, borderBottomLeftRadius: imessageChrome.bubbleTailRadius },
  text: { fontFamily: imessage.fontFamily, fontSize: imessage.fontSize, lineHeight: imessage.lineHeight },
});
