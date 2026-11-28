import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle, setupBox, setupText } from '@/components/SetupScreen';
import { PreferenceSheet } from '@/components/sheets/PreferenceSheet';
import { catalog, essentialOptions, items, type ItemId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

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
            <Button label="Skip, any brand is fine" variant="link" onPress={next} />
          </>
        }
      >
        <SetupTitle>Any preferences?</SetupTitle>
        <Text style={[setupText.small, styles.sub]}>Optional. Tap an item to pick a brand and size.</Text>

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
                <Icon name={id} size={24} />
              </View>
              <View style={styles.name}>
                <Text style={styles.nameText}>{items[id].name}</Text>
                <Text style={setupText.small}>
                  {product
                    ? `${product.brand} · ${product.size}${pref && pref.qty > 1 ? ` × ${pref.qty}` : ''}`
                    : 'Any brand · Any size'}
                </Text>
              </View>
              <Icon name="chevron" size={16} color={colors.muted} />
            </Pressable>
          );
        })}
      </SetupScreen>

      <PreferenceSheet itemId={editing} onClose={() => setEditing(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  sub: { marginTop: -4, marginBottom: 2 },
  pref: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderRadius: radius.md + 2,
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, gap: 2 },
  nameText: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.8 },
});
