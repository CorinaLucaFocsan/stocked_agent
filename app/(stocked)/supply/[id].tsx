import { Redirect, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { SetupScreen } from '@/components/SetupScreen';
import { StockMeter } from '@/components/StockMeter';
import { formatPrice, items, purchasesFor, roommates, upcoming } from '@/data/mock';
import { colors, imageTile, layout, radius, sizes, space, stock, stockLevel, type } from '@/theme/tokens';

// D2: supply detail. Read-only; corrections happen in the chat.
export default function SupplyDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const supply = upcoming.find((s) => s.itemId === id);
  if (!supply?.detail) return <Redirect href="/dashboard" />;

  const d = supply.detail;
  const name = items[supply.itemId].name;
  const level = stockLevel(supply.level);
  const history = purchasesFor(supply.itemId).slice(0, 4);

  return (
    <SetupScreen title={name}>
      <View style={styles.hero}>
        <View style={styles.image}>
          <Icon name={supply.itemId} size={sizes.icon.lg + space.md} color={colors.textMuted} />
        </View>
        <View style={styles.flex}>
          <Text style={type.caption}>{d.product}</Text>
          <Text style={type.largeTitle} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
            Runs out around {d.runsOutDay}
          </Text>
        </View>
      </View>

      <View style={styles.meter}>
        <StockMeter
          fraction={supply.level}
          large
          label={`${name}, ${stock[level].label.toLowerCase()}, ${d.leftLabel.toLowerCase()}`}
        />
        <View style={styles.meterLabels}>
          {/* The amount left is the quantity: butter when low or out (§7.3) */}
          <Text style={[type.caption, level !== 'stocked' && { color: stock[level].text }]}>{d.leftLabel}</Text>
          <Text style={type.caption}>Full</Text>
        </View>
      </View>

      <View style={styles.list}>
        <View style={styles.kv}>
          <Text style={type.body}>4B uses a {d.usesEvery.pack} every</Text>
          <Text style={type.bodyStrong}>{d.usesEvery.days}</Text>
        </View>
        <View style={styles.kv}>
          <Text style={type.body}>Next buyer</Text>
          <Text style={type.bodyStrong}>{roommates[supply.nextBuyer].name}</Text>
        </View>
        <View style={styles.kv}>
          <Text style={type.body}>Usual price</Text>
          <Text style={type.bodyStrong}>{d.usualPrice}</Text>
        </View>
      </View>

      <Text style={[type.headline, styles.lastLabel]} accessibilityRole="header">
        Last bought
      </Text>
      <View>
        {history.map((p, i) => (
          <View key={p.date} style={[styles.hist, i < history.length - 1 && styles.histBorder]}>
            <Text style={type.body}>{p.label}</Text>
            <Text style={[type.body, styles.tabular]}>
              {roommates[p.by].name} · {formatPrice(p.price)}
            </Text>
          </View>
        ))}
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  image: {
    width: imageTile.lg,
    height: imageTile.lg,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meter: { gap: space.sm, marginTop: space.sm },
  meterLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  list: { gap: layout.listGap },
  kv: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: space.md,
    paddingHorizontal: layout.cardPadding,
  },
  lastLabel: { marginTop: space.md },
  hist: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: space.md },
  histBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  tabular: { fontVariant: ['tabular-nums'] },
});
