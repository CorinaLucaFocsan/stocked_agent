import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

const HERO = sizes.avatar.xl + space.xl; // 84
const HERO_ICON = sizes.icon.lg + space.md + space['2xs']; // 38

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
          <Icon name="checkCircle" size={HERO_ICON} color={colors.primary} />
        </View>
        <Text style={[type.largeTitle, styles.center]} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
          You're all stocked up!
        </Text>
        <Text style={[type.caption, styles.center, styles.sub]}>Your household is set up and ready to go.</Text>

        <View>
          {rows.map((r, i) => (
            <View key={r.title} style={[styles.row, i < rows.length - 1 && styles.rowBorder]}>
              <Icon name={r.icon} size={sizes.icon.md} color={colors.textMuted} />
              <View style={styles.flex}>
                <Text style={type.bodyStrong}>{r.title}</Text>
                <Text style={type.caption}>{r.sub}</Text>
              </View>
              <Icon name="check" size={sizes.icon.sm} color={colors.primary} />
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
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  body: { flex: 1, paddingHorizontal: layout.screenPadding, paddingTop: space['4xl'], gap: space.sm },
  hero: {
    width: HERO,
    height: HERO,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: space.sm,
  },
  sub: { marginBottom: space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.xl },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  footer: { paddingHorizontal: layout.screenPadding, paddingVertical: space.sm },
});
