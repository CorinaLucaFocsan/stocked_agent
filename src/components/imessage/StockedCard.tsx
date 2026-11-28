import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon, type IconName } from '@/components/Icon';
import type { CardAction, StockedCardSpec } from '@/data/mock';
import { colors, imessage, radius, spacing } from '@/theme';

type Props = {
  card: StockedCardSpec;
  vars: Record<string, string>; // fills {price} etc.
  onAction: (action: CardAction) => void;
};

const moreOptions: { action: CardAction; label: string; icon: IconName }[] = [
  { action: 'why', label: 'Why me?', icon: 'question' },
  { action: 'pass', label: 'Pass it on', icon: 'pass' },
  { action: 'enough', label: 'We have enough', icon: 'box' },
];

function fill(text: string, vars: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '');
}

// Stocked's card inside the group chat. Uses the app palette, not iOS colors.
export function StockedCard({ card, vars, onAction }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text style={styles.from}>Stocked</Text>
      {card.type === 'done' ? (
        <View style={[styles.card, styles.doneCard]}>
          <View style={styles.titleRow}>
            <Icon name={card.itemId} size={18} />
            <Text style={[styles.title, styles.doneTitle]}>{card.title}</Text>
          </View>
          <View style={styles.titleRow}>
            {card.icon === 'arrow' ? (
              <Icon name="arrow" size={14} />
            ) : (
              <Icon name="check" size={14} color={colors.primary} />
            )}
            <Text style={styles.doneLine}>{fill(card.line, vars)}</Text>
          </View>
          {card.note && <Text style={styles.body}>{fill(card.note, vars)}</Text>}
        </View>
      ) : card.type === 'expense' ? (
        <View style={[styles.card, styles.doneCard]}>
          <View style={styles.titleRow}>
            <Icon name="laundry-tub" size={20} />
            <Text style={styles.title}>{card.title}</Text>
          </View>
          <Text style={styles.body}>{card.paidBy}</Text>
          <View style={styles.hr} />
          <Text style={styles.shareLabel}>Your share</Text>
          <Text style={styles.share}>{card.share}</Text>
          <Text style={styles.settled}>{card.settled}</Text>
          {card.paid ? (
            <View style={[styles.pill1, styles.paid]} accessibilityLabel="Paid">
              <Icon name="check" size={14} color={colors.primary} />
              <Text style={styles.paidText}>Paid</Text>
            </View>
          ) : (
            <Pressable
              onPress={() => onAction('pay')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.pill1, pressed && styles.pressed]}
            >
              <Text style={styles.pill1Text}>{card.payLabel}</Text>
            </Pressable>
          )}
          {/* Not wired in the prototype */}
          <Text style={styles.details}>View expense details</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.titleRow}>
            {/* Low-stock caution icon: the only place the warning color is used */}
            <Icon name={card.itemId} size={20} color={colors.warning} />
            <Text style={styles.title}>{card.title}</Text>
          </View>
          {card.calloutFirst ? (
            <>
              <Text style={styles.callout}>{card.callout}</Text>
              <Text style={styles.body}>{card.sub}</Text>
            </>
          ) : (
            <>
              <Text style={styles.body}>{card.sub}</Text>
              <Text style={styles.callout}>{card.callout}</Text>
            </>
          )}
          <View style={styles.hr} />
          <Text style={styles.body}>{card.product}</Text>
          {card.shop && (
            // Not wired in the prototype
            <View style={styles.shop}>
              <Text style={styles.shopText}>Shop usual item</Text>
              <Icon name="external" size={12} />
            </View>
          )}

          <Pressable
            onPress={() => onAction('bought')}
            accessibilityRole="button"
            style={({ pressed }) => [styles.pill1, pressed && styles.pressed]}
          >
            <Icon name="check" size={14} color={colors.onPrimary} />
            <Text style={styles.pill1Text}>Mark as bought</Text>
          </Pressable>

          {open ? (
            <>
              <Pressable onPress={() => setOpen(false)} accessibilityRole="button" style={styles.more}>
                <Text style={styles.moreText}>More options</Text>
                <Icon name="chevronUp" size={12} />
              </Pressable>
              <View style={[styles.hr, styles.hrTight]} />
              {moreOptions.map((o) => (
                <Pressable
                  key={o.action}
                  onPress={() => onAction(o.action)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.option, pressed && styles.pressed]}
                >
                  <Icon name={o.icon} size={18} />
                  <Text style={styles.optionText}>{o.label}</Text>
                </Pressable>
              ))}
            </>
          ) : (
            <Pressable
              onPress={() => setOpen(true)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.pill2, pressed && styles.pressed]}
            >
              <Text style={styles.moreText}>More options</Text>
              <Icon name="chevronDown" size={12} />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'flex-start', width: '88%' },
  from: { color: imessage.secondary, fontSize: 11, marginLeft: 12, marginBottom: 2 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingTop: 14,
    paddingHorizontal: 14,
    paddingBottom: 12,
    gap: 7,
  },
  doneCard: { gap: 6 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1, color: colors.ink, fontSize: 17, fontWeight: '800' },
  doneTitle: { fontSize: 16 },
  doneLine: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 14, lineHeight: 18 },
  callout: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  hr: { height: 1.5, backgroundColor: colors.background, marginVertical: 4 },
  hrTight: { marginVertical: 0 },
  shop: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  shopText: { color: colors.ink, fontSize: 13, fontWeight: '700', textDecorationLine: 'underline' },
  pill1: {
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  pill1Text: { color: colors.onPrimary, fontSize: 15, fontWeight: '700' },
  paid: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
  paidText: { color: colors.primary, fontSize: 15, fontWeight: '700' },
  shareLabel: { color: colors.muted, fontSize: 13 },
  share: { color: colors.ink, fontSize: 28, fontWeight: '800', lineHeight: 31 },
  settled: { color: colors.muted, fontSize: 12 },
  details: { color: colors.ink, fontSize: 14, textAlign: 'center', textDecorationLine: 'underline', marginTop: 2 },
  pill2: {
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    borderColor: colors.muted,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  more: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingVertical: 6 },
  moreText: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, paddingHorizontal: 2, borderRadius: radius.sm },
  optionText: { flex: 1, color: colors.ink, fontSize: 15 },
  pressed: { opacity: 0.7 },
});
