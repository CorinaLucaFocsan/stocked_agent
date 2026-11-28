import { StyleSheet, Text, View } from 'react-native';
import { imessage, imessageChrome, radius, space } from '@/theme/tokens';

// Static iMessage input bar ("+ Message"). Not interactive in the demo.
export function Composer() {
  return (
    <View style={styles.bar}>
      <View style={styles.plus}>
        <Text style={styles.plusText}>+</Text>
      </View>
      <View style={styles.field}>
        <Text style={styles.placeholder}>Message</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: imessageChrome.threadPadding,
    paddingVertical: space.sm,
    backgroundColor: imessage.bg,
  },
  plus: {
    width: imessageChrome.composerButton,
    height: imessageChrome.composerButton,
    borderRadius: radius.pill,
    backgroundColor: imessage.bubbleReceived,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: { fontFamily: imessage.fontFamily, fontSize: imessage.lineHeight, color: imessage.textSecondary },
  field: {
    flex: 1,
    height: imessageChrome.composerHeight,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: imessage.separator,
    paddingHorizontal: imessageChrome.bubblePaddingH,
    justifyContent: 'center',
  },
  placeholder: { fontFamily: imessage.fontFamily, fontSize: imessage.fontSize, color: imessage.textSecondary },
});
