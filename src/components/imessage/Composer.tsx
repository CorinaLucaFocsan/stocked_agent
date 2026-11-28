import { StyleSheet, Text, View } from 'react-native';
import { imessage } from '@/theme';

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
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  plus: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: imessage.received,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: { color: imessage.secondary, fontSize: 22, lineHeight: 24 },
  field: {
    flex: 1,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: imessage.separator,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  placeholder: { color: imessage.secondary, fontSize: 16 },
});
