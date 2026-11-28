import { Redirect, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { SetupScreen, setupText } from '@/components/SetupScreen';
import { formatPrice, items, purchasesFor, roommates, upcoming } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

// D2: supply detail. Read-only; corrections happen in the chat.
export default function SupplyDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const supply = upcoming.find((s) => s.itemId === id);
  if (!supply?.detail) return <Redirect href="/dashboard" />;

  const d = supply.detail;
  const history = purchasesFor(supply.itemId).slice(0, 4);

  return (
    <SetupScreen title={items[supply.itemId].name}>
      <View style={styles.hero}>
        <View style={styles.image}>
          <Icon name={supply.itemId} size={36} color={colors.muted} />
        </View>
        <View style={styles.heroText}>
          <Text style={setupText.small}>{d.product}</Text>
          <Text style={styles.big}>Runs out around {d.runsOutDay}</Text>
        </View>
      </View>

      <View style={styles.meter}>
        <ProgressBar value={supply.level} height={16} trackColor={colors.surface} />
      </View>
      <View style={styles.meterLabels}>
        <Text style={setupText.small}>{d.leftLabel}</Text>
        <Text style={setupText.small}>Full</Text>
      </View>

      <View style={styles.kv}>
        <Text style={styles.kvKey}>4B uses a {d.usesEvery.pack} every</Text>
        <Text style={styles.kvValue}>{d.usesEvery.days}</Text>
      </View>
      <View style={styles.kv}>
        <Text style={styles.kvKey}>Next buyer</Text>
        <Text style={styles.kvValue}>{roommates[supply.nextBuyer].name}</Text>
      </View>
      <View style={styles.kv}>
        <Text style={styles.kvKey}>Usual price</Text>
        <Text style={styles.kvValue}>{d.usualPrice}</Text>
      </View>

      <Text style={[setupText.label, styles.lastLabel]}>Last bought</Text>
      <View>
        {history.map((p, i) => (
          <View key={p.date} style={[styles.hist, i < history.length - 1 && styles.histBorder]}>
            <Text style={styles.histText}>{p.label}</Text>
            <Text style={styles.histText}>
              {roommates[p.by].name} · {formatPrice(p.price)}
            </Text>
          </View>
        ))}
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 2 },
  image: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: { flex: 1 },
  big: { color: colors.ink, fontSize: 26, fontWeight: '800', lineHeight: 29, letterSpacing: -0.5 },
  meter: { marginTop: 6 },
  meterLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -6 },
  kv: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: 14,
  },
  kvKey: { color: colors.ink, fontSize: 15 },
  kvValue: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  lastLabel: { marginTop: 10 },
  hist: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md },
  histBorder: { borderBottomWidth: 1.5, borderBottomColor: colors.surface },
  histText: { color: colors.ink, fontSize: 15 },
});
