import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { TextField } from '@/components/TextField';
import { usualPurchase } from '@/data/mock';
import { colors, imageTile, radius, sizes, space, type } from '@/theme/tokens';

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
            <Icon name={usualPurchase.itemId} size={sizes.icon.lg} color={colors.textMuted} />
          </View>
          <View style={styles.flex}>
            <Text style={type.bodyStrong}>{usualPurchase.product}</Text>
            <Text style={type.caption}>Your usual</Text>
          </View>
          {/* Not wired in the prototype */}
          <Button label="Change" variant="ghost" size="sm" />
        </View>

        <View style={styles.price}>
          <TextField
            label="Price"
            prefix="$"
            value={price}
            onChangeText={(t) => setPrice(t.replace(/[^0-9.]/g, ''))}
            keyboardType="decimal-pad"
            textStyle={type.countSmall}
            accessibilityLabel="Price"
          />
          <Text style={type.caption}>Filled in from last time.</Text>
        </View>

        <Button label="Confirm" onPress={() => onConfirm(`$${value.toFixed(2)}`)} disabled={!valid} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  flex: { flex: 1 },
  product: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  image: {
    width: imageTile.md,
    height: imageTile.md,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: { gap: space.xs },
});
