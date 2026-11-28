import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle, setupBox } from '@/components/SetupScreen';
import { PreferenceSheet } from '@/components/sheets/PreferenceSheet';
import { catalog, essentialOptions, items, type ItemId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, imageTile, layout, radius, sizes, space, type } from '@/theme/tokens';

// S3b: Any preferences? Tapping an item opens the S3bp sheet.
export default function Preferences() {
  const { essentials, preferences } = useHousehold();
  const [editing, setEditing] = useState<ItemId | null>(null);
  const chosen = essentialOptions.filter((id) => essentials.includes(id));

  const next = () => router.push('/setup/buying');

  return (
    <>
      <SetupScreen
        step={3}
        footer={
          <>
            <Button label="Next" onPress={next} />
            <Button label="Skip, any brand is fine" variant="quiet" size="md" onPress={next} />
          </>
        }
      >
        <SetupTitle>Any preferences?</SetupTitle>
        <Text style={type.caption}>Optional. Tap an item to pick a brand and size.</Text>

        <View style={styles.list}>
          {chosen.map((id) => {
            const pref = preferences[id];
            const product = catalog.find((p) => p.id === pref?.productId);
            return (
              <Pressable
                key={id}
                onPress={() => setEditing(id)}
                accessibilityRole="button"
                style={({ pressed }) => [setupBox.row, styles.pref, product && setupBox.selected, pressed && styles.pressed]}
              >
                <View style={styles.icon}>
                  <Icon name={id} size={sizes.icon.lg} color={product ? colors.primary : colors.textMuted} />
                </View>
                <View style={styles.name}>
                  <Text style={type.bodyStrong}>{items[id].name}</Text>
                  <Text style={type.caption}>
                    {product
                      ? `${product.brand} · ${product.size}${pref && pref.qty > 1 ? ` × ${pref.qty}` : ''}`
                      : 'Any brand · Any size'}
                  </Text>
                </View>
                <Icon name="chevron" size={sizes.icon.sm} color={colors.textMuted} />
              </Pressable>
            );
          })}
        </View>
      </SetupScreen>

      <PreferenceSheet itemId={editing} onClose={() => setEditing(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  list: { gap: layout.listGap },
  pref: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: layout.cardPadding,
  },
  icon: {
    width: imageTile.md,
    height: imageTile.md,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, gap: space['2xs'] },
  pressed: { backgroundColor: colors.surfacePressed },
});
