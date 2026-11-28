import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Radio } from '@/components/Radio';
import { Sheet } from '@/components/Sheet';
import { items, searchCatalog, type ItemId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

type Props = { itemId: ItemId | null; onClose: () => void };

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
            <View style={styles.icon}>
              <Icon name={shown} size={28} color={colors.onPrimary} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.title}>{items[shown].name}</Text>
              <Text style={styles.small}>Purchase preferences</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel="Close" style={styles.close}>
              <Icon name="close" size={12} />
            </Pressable>
          </View>

          <View style={styles.search}>
            <Icon name="search" size={18} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={search}
              placeholder="Search a product"
              placeholderTextColor={colors.muted}
              selectionColor={colors.primary}
              autoCorrect={false}
              style={styles.searchInput}
            />
          </View>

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
                  <Icon name={p.itemId} size={24} color={colors.muted} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.name}>{p.name}</Text>
                  <Text style={styles.small}>{p.size}</Text>
                </View>
                <Radio on={p.id === picked} />
              </Pressable>
            ))}
          </View>

          {withQty && (
            <View style={styles.qtyRow}>
              <Text style={styles.qtyLabel}>How many packs?</Text>
              <View style={styles.stepper}>
                <StepButton sign="−" disabled={qty <= MIN_QTY} onPress={() => setQty((q) => q - 1)} label="Fewer packs" />
                <Text style={styles.qtyValue} accessibilityLiveRegion="polite">
                  {qty}
                </Text>
                <StepButton sign="+" disabled={qty >= MAX_QTY} onPress={() => setQty((q) => q + 1)} label="More packs" />
              </View>
            </View>
          )}

          <Button label="Save preference" onPress={save} disabled={!results.some((r) => r.id === picked)} />
          <Button label="Reset to any brand and size" variant="link" onPress={reset} />
        </View>
      )}
    </Sheet>
  );
}

const MIN_QTY = 1;
const MAX_QTY = 4;

type StepProps = { sign: string; disabled: boolean; onPress: () => void; label: string };

function StepButton({ sign, disabled, onPress, label }: StepProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.step, (disabled || pressed) && styles.stepDim]}
    >
      <Text style={styles.stepText}>{sign}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  qtyLabel: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  step: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDim: { opacity: 0.4 },
  stepText: { color: colors.primary, fontSize: 20, fontWeight: '700', lineHeight: 22 },
  qtyValue: { minWidth: 20, textAlign: 'center', color: colors.ink, fontSize: 18, fontWeight: '800' },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  small: { color: colors.muted, fontSize: 13, marginTop: 2 },
  close: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    borderWidth: 2.5,
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
  searchInput: { flex: 1, color: colors.ink, fontSize: 15, height: '100%' },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  resultLast: { borderBottomWidth: 0 },
  image: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: colors.ink, fontSize: 14, fontWeight: '700' },
});
