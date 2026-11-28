import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar, AvatarStack } from '@/components/Avatar';
import { Icon, type IconName } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { StockMeter } from '@/components/StockMeter';
import { appName, household, items, type CardAction, type RoommateId, type StockedCardSpec } from '@/data/mock';
import { chatCard, colors, elevation, layout, logo, radius, sizes, space, stock, stockLevel, type } from '@/theme/tokens';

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

function meterLabel(itemId: keyof typeof items, level: number) {
  return `${items[itemId].name}, ${stock[stockLevel(level)].label.toLowerCase()}`;
}

// Design system §7.8: the Stocked card inside the iMessage mock. The only branded
// thing in the chat, so it uses the Stocked system, not iOS colors or fonts.
export function ChatCard({ card, vars, onAction }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <LogoMark size={logo.minSize} />
        <Text style={type.caption}>
          {appName} · {household.name}
        </Text>
      </View>

      {card.type === 'nudge' && (
        <>
          <View style={styles.body}>
            <Title icon={card.itemId}>{card.title}</Title>
            <StockMeter fraction={card.level} label={meterLabel(card.itemId, card.level)} />
            {card.calloutFirst && <Callout person={card.tagged} text={card.callout} />}
            <Text style={[type.body, styles.muted]}>{card.sub}</Text>
            {!card.calloutFirst && <Callout person={card.tagged} text={card.callout} />}
            <Text style={type.caption}>{card.product}</Text>
            {card.shop && (
              // Not wired in the prototype
              <View style={styles.shop}>
                <Text style={[type.label, styles.ghost]}>Shop usual item</Text>
                <Icon name="external" size={sizes.icon.sm - space.xs} color={colors.primary} />
              </View>
            )}
          </View>
          <Footer
            first={{ label: 'Mark as bought', onPress: () => onAction('bought') }}
            second={{ label: 'More options', icon: open ? 'chevronUp' : 'chevronDown', onPress: () => setOpen((o) => !o) }}
          />
          {open &&
            moreOptions.map((o) => (
              <Pressable
                key={o.action}
                onPress={() => onAction(o.action)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.option, pressed && styles.pressed]}
              >
                <Icon name={o.icon} size={sizes.icon.md} color={colors.textMuted} />
                <Text style={type.body}>{o.label}</Text>
              </Pressable>
            ))}
        </>
      )}

      {card.type === 'done' && (
        <>
          <View style={styles.body}>
            <Title icon={card.itemId}>{card.title}</Title>
            {card.level !== undefined && <StockMeter fraction={card.level} label={meterLabel(card.itemId, card.level)} />}
            {card.note && <Text style={[type.body, styles.muted]}>{fill(card.note, vars)}</Text>}
          </View>
          {/* Confirmed state: the footer collapses to one caption line */}
          <View style={[styles.footer, styles.confirmed]}>
            <Icon
              name={card.icon === 'arrow' ? 'arrow' : 'check'}
              size={sizes.icon.sm - space.xs}
              color={card.icon === 'arrow' ? colors.textMuted : colors.primary}
            />
            <Text style={type.caption}>{fill(card.line, vars)}</Text>
          </View>
        </>
      )}

      {card.type === 'expense' && (
        <>
          <View style={styles.body}>
            <Title icon="laundry-tub">{card.title}</Title>
            <Text style={[type.body, styles.muted]}>{card.paidBy}</Text>
            <View style={styles.share}>
              <Text style={type.caption}>Your share</Text>
              <Text style={type.count}>{card.share}</Text>
            </View>
            {/* Payback variant: settled avatars full, unsettled at 35% */}
            <View style={styles.settled}>
              <AvatarStack
                people={card.splitWith}
                size="xs"
                borderColor={colors.surfaceRaised}
                dimmed={card.splitWith.filter((p) => !card.settledBy.includes(p))}
              />
              <Text style={type.caption}>{card.settled}</Text>
            </View>
          </View>
          {card.paid ? (
            <View style={[styles.footer, styles.confirmed]}>
              <Icon name="check" size={sizes.icon.sm - space.xs} color={colors.primary} />
              <Text style={type.caption}>Paid</Text>
            </View>
          ) : (
            <Footer
              first={{ label: card.payLabel, onPress: () => onAction('pay') }}
              second={{ label: 'View expense details' }} // not wired in the prototype
            />
          )}
        </>
      )}
    </View>
  );
}

function Title({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <View style={styles.titleRow}>
      <Icon name={icon} size={sizes.icon.md} color={colors.textMuted} />
      <Text style={[type.title, styles.title]} maxFontSizeMultiplier={1.4}>
        {children}
      </Text>
    </View>
  );
}

function Callout({ person, text }: { person: RoommateId; text: string }) {
  return (
    <View style={styles.callout}>
      <Avatar person={person} size="xs" />
      <Text style={[type.bodyStrong, styles.flex]}>{text}</Text>
    </View>
  );
}

type Action = { label: string; icon?: IconName; onPress?: () => void };

// Footer: hairline on top, two equal actions split by a hairline. First primary, second muted.
function Footer({ first, second }: { first: Action; second: Action }) {
  return (
    <View style={styles.footer}>
      <FooterButton action={first} color={colors.primary} />
      <View style={styles.split} />
      <FooterButton action={second} color={colors.textMuted} />
    </View>
  );
}

function FooterButton({ action, color }: { action: Action; color: string }) {
  return (
    <Pressable
      onPress={action.onPress}
      disabled={!action.onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}
    >
      <Text style={[type.button, { color }]} numberOfLines={1}>
        {action.label}
      </Text>
      {action.icon && <Icon name={action.icon} size={sizes.icon.sm - space.xs} color={color} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...elevation[2],
    alignSelf: 'flex-start',
    width: '100%',
    maxWidth: chatCard.maxWidth,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: chatCard.headerPaddingV,
    paddingHorizontal: layout.cardPadding,
  },
  body: { paddingHorizontal: layout.cardPadding, paddingBottom: layout.cardPadding, gap: space.sm },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  title: { flex: 1, fontSize: chatCard.titleSize, lineHeight: chatCard.titleLine },
  muted: { color: colors.textMuted },
  flex: { flex: 1 },
  callout: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  shop: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  ghost: { color: colors.primary },
  share: { gap: space['2xs'] },
  settled: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  footer: {
    minHeight: chatCard.footerHeight,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  confirmed: { alignItems: 'center', gap: space.sm, paddingHorizontal: layout.cardPadding },
  split: { width: 1, backgroundColor: colors.border },
  action: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.xs },
  option: {
    minHeight: layout.hitTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: layout.cardPadding,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  pressed: { backgroundColor: colors.surfacePressed },
});
