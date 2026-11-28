import { StyleSheet, Text, View } from 'react-native';
import { roommates, type Sender } from '@/data/mock';
import { colors, imessage } from '@/theme';

type Props = {
  from: Sender;
  text: string;
  mine: boolean; // sent by whoever's phone this is
  showName: boolean;
};

// One chat message. Stocked's own messages use the app palette; people use iOS colors.
export function Bubble({ from, text, mine, showName }: Props) {
  const name = from === 'stocked' ? 'Stocked' : roommates[from].name;
  const bot = from === 'stocked';

  return (
    <View style={[styles.wrap, mine ? styles.right : styles.left]}>
      {showName && !mine && <Text style={styles.name}>{name}</Text>}
      <View style={[styles.bubble, mine ? styles.sent : bot ? styles.bot : styles.received]}>
        <Text style={[styles.text, bot && styles.botText]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { maxWidth: '80%' },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  name: { color: imessage.secondary, fontSize: 11, marginLeft: 12, marginBottom: 2 },
  bubble: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 18 },
  sent: { backgroundColor: imessage.sent, borderBottomRightRadius: 4 },
  received: { backgroundColor: imessage.received, borderBottomLeftRadius: 4 },
  bot: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderBottomLeftRadius: 4,
  },
  text: { color: imessage.text, fontSize: 16, lineHeight: 21 },
  botText: { color: colors.ink },
});
