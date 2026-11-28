import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { usualPurchase } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

type Props = { visible: boolean; onClose: () => void; onConfirm: (price: string) => void };

// W2: Log your purchase. Price is filled in from last time and can be edited.
export function LogPurchaseSheet({ visible, onClose, onConfirm }: Props) {
  const [price, setPrice] = useState(usualPurchase.price);

  useEffect(() => {
    if (visible) setPrice(usualPurchase.price);
  }, [visible]);

  const value = Number(price);
  const valid = price.trim() !== '' && Number.isFinite(value) && value > 0;

  return (
    <Sheet visible={visible} onClose={onClose} title="Log your purchase">
      <View style={styles.content}>
        <View style={styles.product}>
          <View style={styles.image}>
            <Icon name={usualPurchase.itemId} size={26} color={colors.muted} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.name}>{usualPurchase.product}</Text>
            <Text style={styles.small}>Your usual</Text>
          </View>
          {/* Not wired in the prototype */}
          <Text style={styles.change}>Change</Text>
        </View>

        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Price</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceValue}>$</Text>
            <TextInput
              value={price}
              onChangeText={(t) => setPrice(t.replace(/[^0-9.]/g, ''))}
              keyboardType="decimal-pad"
              selectionColor={colors.primary}
              style={[styles.priceValue, styles.priceInput]}
              accessibilityLabel="Price"
            />
          </View>
        </View>
        <Text style={styles.hint}>Filled in from last time.</Text>

        <Button label="Confirm" onPress={() => onConfirm(`$${value.toFixed(2)}`)} disabled={!valid} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  flex: { flex: 1 },
  product: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  small: { color: colors.muted, fontSize: 13 },
  change: { color: colors.ink, fontSize: 13, fontWeight: '700', textDecorationLine: 'underline' },
  priceBox: {
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.background,
    paddingVertical: spacing.md,
    paddingHorizontal: 14,
  },
  priceLabel: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  priceValue: { color: colors.ink, fontSize: 20, fontWeight: '800' },
  priceInput: { flex: 1, padding: 0 },
  hint: { color: colors.muted, fontSize: 12, marginTop: -6 },
});
