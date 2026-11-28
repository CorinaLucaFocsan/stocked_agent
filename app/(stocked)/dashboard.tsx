import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AvatarStack } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { ItemCard } from '@/components/ItemCard';
import { ProgressBar } from '@/components/ProgressBar';
import {
  currentUser,
  fairness,
  fairnessScale,
  formatPrice,
  items,
  purchasesFor,
  roommateOrder,
  roommates,
  upcoming,
} from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, imageTile, layout, radius, sizes, space, stock, stockLevel, type } from '@/theme/tokens';

const NAME_COL = imageTile.lg - space.xs; // fairness name column
const AMOUNT_COL = imageTile.sm; // fairness amount column

// D1: shared dashboard
export default function Dashboard() {
  const { householdName } = useHousehold();
  const recent = purchasesFor().slice(0, 2);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={[type.largeTitle, styles.flex]} numberOfLines={1} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
          {householdName}
        </Text>
        <View style={styles.headerRight}>
          <AvatarStack people={roommateOrder} size="sm" />
          {/* Not wired in the prototype */}
          <View accessibilityLabel="Settings" style={styles.settings}>
            <Icon name="settings" size={sizes.icon.lg} color={colors.textMuted} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.section}>
          <Text style={type.headline} accessibilityRole="header">
            Coming up next
          </Text>
          {upcoming.map((s) => {
            const name = items[s.itemId].name;
            return (
              <ItemCard
                key={s.itemId}
                name={name}
                caption={`${roommates[s.nextBuyer].name}'s turn`}
                fraction={s.level}
                meterLabel={`${name}, ${stock[stockLevel(s.level)].label.toLowerCase()}, runs out around ${s.runsOutDate}`}
                trailing={{ value: `~ ${s.runsOutDate}` }}
                // Only items with a detail screen (toilet paper) open D2
                onPress={s.detail ? () => router.push(`/supply/${s.itemId}`) : undefined}
              />
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={type.headline} accessibilityRole="header">
            Fairness, this semester
          </Text>
          {fairness.map((f) => (
            <View key={f.id} style={styles.fair}>
              <Text style={[f.id === currentUser ? type.bodyStrong : type.body, styles.fairName]}>
                {roommates[f.id].name}
              </Text>
              <View style={styles.flex}>
                <ProgressBar value={f.spent / fairnessScale} label={`${roommates[f.id].name} spent ${formatPrice(f.spent)}`} />
              </View>
              <Text style={[type.label, styles.fairAmount]}>{formatPrice(f.spent)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={type.headline} accessibilityRole="header">
              Recently purchased
            </Text>
            {/* Not wired in the prototype */}
            <Button label="See all" variant="ghost" size="sm" />
          </View>
          <View>
            {recent.map((p, i) => (
              <View key={`${p.itemId}-${p.date}`} style={[styles.rec, i < recent.length - 1 && styles.recBorder]}>
                <View style={styles.image}>
                  <Icon name={p.itemId} size={sizes.icon.lg} color={colors.textMuted} />
                </View>
                <View style={styles.flex}>
                  <Text style={type.bodyStrong}>{p.product}</Text>
                  <Text style={type.caption}>
                    {roommates[p.by].name} · {p.label} · {p.channel}
                  </Text>
                </View>
                <Text style={[type.label, styles.tabular]}>{formatPrice(p.price)}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: layout.screenPadding,
    paddingTop: space.sm,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  settings: { width: layout.hitTarget, height: layout.hitTarget, alignItems: 'center', justifyContent: 'center' },
  body: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: space.lg,
    paddingBottom: space['2xl'],
    gap: layout.sectionGap,
  },
  section: { gap: layout.listGap },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fair: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingVertical: space.xs },
  fairName: { width: NAME_COL },
  fairAmount: { width: AMOUNT_COL, textAlign: 'right', fontVariant: ['tabular-nums'] },
  tabular: { fontVariant: ['tabular-nums'] },
  rec: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md },
  recBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  image: {
    width: imageTile.sm,
    height: imageTile.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
