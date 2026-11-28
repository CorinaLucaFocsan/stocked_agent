import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { payment, roommates } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

type Props = { visible: boolean; onClose: () => void; onPaid: () => void };

// Demo only: no real payment app opens. Any choice counts as paid.
const methods = [
  { id: 'venmo', letter: 'V', label: 'Venmo' },
  { id: 'zelle', letter: 'Z', label: 'Zelle' },
];

// C5: Pay your share
export function PaySheet({ visible, onClose, onPaid }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Pay your share">
      <View style={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.amount}>{payment.amount}</Text>
          <Text style={styles.to}>To {roommates[payment.to].name}</Text>
          <Text style={styles.item}>{payment.item}</Text>
        </View>

        {methods.map((m) => (
          <Pressable
            key={m.id}
            onPress={onPaid}
            accessibilityRole="button"
            style={({ pressed }) => [styles.method, pressed && styles.pressed]}
          >
            <View style={styles.letter}>
              <Text style={styles.letterText}>{m.letter}</Text>
            </View>
            <Text style={styles.methodText}>{m.label}</Text>
            <Icon name="chevron" size={14} color={colors.muted} />
          </Pressable>
        ))}

        <View style={styles.hr} />

        <View style={styles.already}>
          <Text style={styles.alreadyText}>Already paid?</Text>
          <Pressable onPress={onPaid} accessibilityRole="button" hitSlop={8}>
            <Text style={styles.record}>Record a payment</Text>
          </Pressable>
        </View>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  summary: { alignItems: 'center', marginBottom: spacing.xs },
  amount: { color: colors.ink, fontSize: 34, fontWeight: '800', lineHeight: 40 },
  to: { color: colors.ink, fontSize: 16 },
  item: { color: colors.muted, fontSize: 13 },
  method: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  letter: {
    width: 28,
    height: 28,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: { color: colors.ink, fontWeight: '700' },
  methodText: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: '700' },
  hr: { height: 1.5, backgroundColor: colors.background, marginVertical: 2 },
  already: { alignItems: 'center', gap: 2 },
  alreadyText: { color: colors.ink, fontSize: 14 },
  record: { color: colors.ink, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' },
  pressed: { opacity: 0.7 },
});
