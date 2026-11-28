import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { setupText } from '@/components/SetupScreen';
import { roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, spacing } from '@/theme';

// S7: You're all stocked up!
export default function Done() {
  const { householdName, cupboard, essentials, buyMode, rotation, oneBuyer } = useHousehold();

  const rows: { icon: IconName; title: string; sub: string }[] = [
    { icon: 'people', title: householdName, sub: 'Everyone joined' },
    { icon: 'cupboard', title: `${cupboard.length} items in the cupboard`, sub: 'Starting amounts set' },
    { icon: 'box', title: `${essentials.length} shared essentials`, sub: 'Preferences saved' },
    buyMode === 'turns'
      ? { icon: 'turns', title: 'Take turns', sub: `${roommates[rotation[0]].name} goes first` }
      : { icon: 'wallet', title: 'One buyer', sub: `${roommates[oneBuyer].name} buys` },
  ];

  // Leave setup: back to the dev menu, then open the dashboard on top of it
  const goHome = () => {
    router.dismissAll();
    router.push('/dashboard');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <View style={styles.hero}>
          <Icon name="checkCircle" size={38} color={colors.primary} />
        </View>
        <Text style={styles.title}>You're all stocked up!</Text>
        <Text style={[setupText.small, setupText.center, styles.sub]}>Your household is set up and ready to go.</Text>

        <View>
          {rows.map((r, i) => (
            <View key={r.title} style={[styles.row, i < rows.length - 1 && styles.rowBorder]}>
              <Icon name={r.icon} size={22} />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{r.title}</Text>
                <Text style={setupText.small}>{r.sub}</Text>
              </View>
              <Icon name="check" size={16} color={colors.primary} />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Button label="Go to my household" onPress={goHome} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { flex: 1, paddingHorizontal: spacing.xl - 4, paddingTop: 40, gap: spacing.sm },
  hero: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: { color: colors.ink, fontSize: 26, fontWeight: '800', textAlign: 'center', marginTop: 10, letterSpacing: -0.5 },
  sub: { marginBottom: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 22 },
  rowBorder: { borderBottomWidth: 1.5, borderBottomColor: colors.surface },
  rowText: { flex: 1 },
  rowTitle: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  footer: { paddingHorizontal: spacing.xl - 4, paddingTop: spacing.sm, paddingBottom: spacing.sm },
});
