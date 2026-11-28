import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { payment, roommates } from '@/data/mock';
import { colors, fonts, layout, radius, sizes, space, type } from '@/theme/tokens';

type Props = { visible: boolean; onClose: () => void; onPaid: () => void };

// Demo only: no real payment app opens. Any choice counts as paid.
const methods = [
  { id: 'venmo', letter: 'V', label: 'Venmo' },
  { id: 'zelle', letter: 'Z', label: 'Zelle' },
];

const LETTER_TILE = sizes.avatar.sm; // 28

// C5: Pay your share
export function PaySheet({ visible, onClose, onPaid }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Pay your share">
      <View style={styles.content}>
        <View style={styles.summary}>
          <Text style={type.count}>{payment.amount}</Text>
          <View style={styles.to}>
            <Avatar person={payment.to} size="xs" />
            <Text style={type.body}>To {roommates[payment.to].name}</Text>
          </View>
          <Text style={type.caption}>{payment.item}</Text>
        </View>

        <View style={styles.methods}>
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
              <Text style={[type.bodyStrong, styles.flex]}>{m.label}</Text>
              <Icon name="chevron" size={sizes.icon.sm} color={colors.textMuted} />
            </Pressable>
          ))}
        </View>

        <View style={styles.hr} />

        <View style={styles.already}>
          <Text style={type.caption}>Already paid?</Text>
          <Button label="Record a payment" variant="ghost" size="sm" onPress={onPaid} />
        </View>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.md },
  flex: { flex: 1 },
  summary: { alignItems: 'center', gap: space.xs, marginBottom: space.xs },
  to: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  methods: { gap: layout.listGap },
  method: {
    minHeight: sizes.buttonHeight.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: layout.cardPadding,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  pressed: { backgroundColor: colors.surfacePressed },
  letter: {
    width: LETTER_TILE,
    height: LETTER_TILE,
    borderRadius: radius.xs,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: { ...type.label, fontFamily: fonts.bodyBold },
  hr: { height: 1, backgroundColor: colors.border, marginVertical: space['2xs'] },
  already: { alignItems: 'center' },
});
