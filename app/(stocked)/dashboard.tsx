import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AvatarStack } from '@/components/Avatar';
import { Icon } from '@/components/Icon';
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
import { colors, radius, spacing } from '@/theme';

// D1: shared dashboard
export default function Dashboard() {
  const { householdName } = useHousehold();
  const recent = purchasesFor().slice(0, 2);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {householdName}
        </Text>
        <View style={styles.headerRight}>
          <AvatarStack people={roommateOrder} size="sm" />
          {/* Not wired in the prototype */}
          <View accessibilityLabel="Settings">
            <Icon name="settings" size={24} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.section}>Coming up next</Text>
        {upcoming.map((s, i) => {
          const content = (
            <>
              <View style={styles.nextTop}>
                <Text style={styles.nextName}>{items[s.itemId].name}</Text>
                <Text style={styles.small}>~ {s.runsOutDate}</Text>
              </View>
              <ProgressBar value={s.level} height={8} />
              <Text style={styles.small}>{roommates[s.nextBuyer].name}'s turn</Text>
            </>
          );
          const style = [styles.next, i === 0 && styles.nextFirst];
          // Only items with a detail screen (toilet paper) open D2
          return s.detail ? (
            <Pressable
              key={s.itemId}
              onPress={() => router.push(`/supply/${s.itemId}`)}
              accessibilityRole="button"
              style={({ pressed }) => [style, pressed && styles.pressed]}
            >
              {content}
            </Pressable>
          ) : (
            <View key={s.itemId} style={style}>
              {content}
            </View>
          );
        })}

        <Text style={styles.section}>Fairness, this semester</Text>
        {fairness.map((f) => (
          <View key={f.id} style={styles.fair}>
            <Text style={[styles.fairName, f.id === currentUser && styles.bold]}>{roommates[f.id].name}</Text>
            <View style={styles.fairBar}>
              <ProgressBar value={f.spent / fairnessScale} color={colors.neutral} trackColor={colors.surface} height={12} />
            </View>
            <Text style={styles.fairAmount}>{formatPrice(f.spent)}</Text>
          </View>
        ))}

        <View style={styles.sectionRow}>
          <Text style={styles.section}>Recently purchased</Text>
          {/* Not wired in the prototype */}
          <Text style={styles.seeAll}>See all</Text>
        </View>
        <View>
          {recent.map((p, i) => (
            <View key={`${p.itemId}-${p.date}`} style={[styles.rec, i < recent.length - 1 && styles.recBorder]}>
              <View style={styles.image}>
                <Icon name={p.itemId} size={24} color={colors.muted} />
              </View>
              <View style={styles.recName}>
                <Text style={styles.recTitle}>{p.product}</Text>
                <Text style={styles.recMeta}>
                  {roommates[p.by].name} · {p.label} · {p.channel}
                </Text>
              </View>
              <Text style={styles.recPrice}>{formatPrice(p.price)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl - 4,
    paddingTop: 10,
  },
  title: { flexShrink: 1, color: colors.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  body: { paddingHorizontal: spacing.xl - 4, paddingTop: spacing.lg, paddingBottom: spacing.xl, gap: 14 },
  section: { color: colors.ink, fontSize: 15, fontWeight: '800', marginTop: 6 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  seeAll: { color: colors.ink, fontSize: 12, fontWeight: '700', textDecorationLine: 'underline' },
  next: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2.5,
    borderColor: colors.surface,
    padding: 14,
    gap: 6,
  },
  nextFirst: { borderColor: colors.primary },
  nextTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: spacing.sm },
  nextName: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  small: { color: colors.muted, fontSize: 13 },
  fair: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 3 },
  fairName: { width: 58, color: colors.ink, fontSize: 15 },
  bold: { fontWeight: '800' },
  fairBar: { flex: 1 },
  fairAmount: { width: 38, color: colors.ink, fontSize: 15, fontWeight: '700', textAlign: 'right' },
  rec: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: spacing.md },
  recBorder: { borderBottomWidth: 1.5, borderBottomColor: colors.surface },
  image: {
    width: 42,
    height: 42,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recName: { flex: 1 },
  recTitle: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  recMeta: { color: colors.muted, fontSize: 12 },
  recPrice: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.8 },
});
