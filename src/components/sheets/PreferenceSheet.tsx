import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Radio } from '@/components/Radio';
import { Sheet } from '@/components/Sheet';
import { TextField } from '@/components/TextField';
import { items, searchCatalog, type ItemId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, imageTile, layout, radius, sizes, space, type } from '@/theme/tokens';

type Props = { itemId: ItemId | null; onClose: () => void };

const MIN_QTY = 1;
const MAX_QTY = 4;
const STEP_BUTTON = sizes.buttonHeight.sm; // 36, padded to 44 with hitSlop
const CLOSE_ICON = sizes.icon.sm - space.xs; // 12

// S3bp: pick a brand and size for one essential
export function PreferenceSheet({ itemId, onClose }: Props) {
  const { preferences, setPreference } = useHousehold();
  // Content must exist on the same render the sheet opens, and stay while it animates closed
  const lastItem = useRef<ItemId | null>(itemId);
  if (itemId) lastItem.current = itemId;
  const shown = itemId ?? lastItem.current;
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const results = shown ? searchCatalog(query, shown) : [];
  const withQty = shown === 'toilet-paper'; // quantity is only asked for toilet paper

  // Reset each time the sheet opens for an item
  useEffect(() => {
    if (!itemId) return;
    setQuery('');
    setPicked(preferences[itemId]?.productId ?? searchCatalog('', itemId)[0]?.id ?? null);
    setQty(preferences[itemId]?.qty ?? 1);
  }, [itemId]);

  const search = (q: string) => {
    setQuery(q);
    if (!shown) return;
    const found = searchCatalog(q, shown);
    if (!found.some((r) => r.id === picked)) setPicked(found[0]?.id ?? null);
  };

  const save = () => {
    if (shown && picked) setPreference(shown, { productId: picked, qty: withQty ? qty : 1 });
    onClose();
  };
  const reset = () => {
    if (shown) setPreference(shown, null);
    onClose();
  };

  return (
    <Sheet visible={itemId !== null} onClose={onClose}>
      {shown && (
        <View style={styles.content}>
          <View style={styles.header}>
            {/* Tint, not a fill: the Save button is this sheet's one pistachio fill (§3 rule 4) */}
            <View style={styles.icon}>
              <Icon name={shown} size={sizes.icon.lg + space.xs} color={colors.primary} />
            </View>
            <View style={styles.flex}>
              <Text style={type.title} maxFontSizeMultiplier={1.4}>
                {items[shown].name}
              </Text>
              <Text style={type.caption}>Purchase preferences</Text>
            </View>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" style={styles.close}>
              <Icon name="close" size={CLOSE_ICON} color={colors.textMuted} />
            </Pressable>
          </View>

          <TextField
            value={query}
            onChangeText={search}
            leading={<Icon name="search" size={sizes.icon.sm} color={colors.textMuted} />}
            placeholder="Search a product"
            autoCorrect={false}
            accessibilityLabel="Search a product"
          />

          <View>
            {results.map((p, i) => (
              <Pressable
                key={p.id}
                onPress={() => setPicked(p.id)}
                accessibilityRole="radio"
                accessibilityState={{ selected: p.id === picked }}
                style={[styles.result, i === results.length - 1 && styles.resultLast]}
              >
                <View style={styles.image}>
                  <Icon name={p.itemId} size={sizes.icon.lg} color={colors.textMuted} />
                </View>
                <View style={styles.flex}>
                  <Text style={type.bodyStrong}>{p.name}</Text>
                  <Text style={type.caption}>{p.size}</Text>
                </View>
                <Radio on={p.id === picked} />
              </Pressable>
            ))}
          </View>

          {withQty && (
            <View style={styles.qtyRow}>
              <Text style={type.bodyStrong}>How many packs?</Text>
              <View style={styles.stepper}>
                <StepButton sign="−" disabled={qty <= MIN_QTY} onPress={() => setQty((q) => q - 1)} label="Fewer packs" />
                <Text style={[type.countSmall, styles.qtyValue]} accessibilityLiveRegion="polite">
                  {qty}
                </Text>
                <StepButton sign="+" disabled={qty >= MAX_QTY} onPress={() => setQty((q) => q + 1)} label="More packs" />
              </View>
            </View>
          )}

          <View style={styles.actions}>
            <Button label="Save preference" onPress={save} disabled={!results.some((r) => r.id === picked)} />
            <Button label="Reset to any brand and size" variant="quiet" size="md" onPress={reset} />
          </View>
        </View>
      )}
    </Sheet>
  );
}

type StepProps = { sign: string; disabled: boolean; onPress: () => void; label: string };

// Small secondary-style round button (§7.6 secondary)
function StepButton({ sign, disabled, onPress, label }: StepProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={(layout.hitTarget - STEP_BUTTON) / 2}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.step, pressed && styles.stepPressed, disabled && styles.stepDisabled]}
    >
      <Text style={type.headline}>{sign}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.md },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: imageTile.md,
    height: imageTile.md,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  close: {
    width: layout.hitTarget,
    height: layout.hitTarget,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginRight: -space.sm,
  },
  result: {
    minHeight: layout.hitTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  resultLast: { borderBottomWidth: 0 },
  image: {
    width: imageTile.sm,
    height: imageTile.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: space.sm,
    paddingHorizontal: layout.cardPadding,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  step: {
    width: STEP_BUTTON,
    height: STEP_BUTTON,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPressed: { backgroundColor: colors.surfacePressed },
  stepDisabled: { opacity: 0.4 },
  qtyValue: { minWidth: space.xl, textAlign: 'center' },
  actions: { gap: space.sm, marginTop: space.xs },
});
