import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle, setupText } from '@/components/SetupScreen';
import { essentialOptions, items } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

// S3: Your shared essentials
export default function Essentials() {
  const { essentials, toggleEssential } = useHousehold();

  return (
    <SetupScreen
      step={3}
      footer={
        <>
          <Text style={[setupText.small, setupText.center]}>You can always add more items later.</Text>
          <Button
            label="Next"
            onPress={() => router.push('/setup/preferences')}
            disabled={essentials.length === 0}
          />
        </>
      }
    >
      <SetupTitle>Your shared essentials</SetupTitle>
      <Text style={[setupText.small, styles.sub]}>Choose everything you buy together.</Text>

      <View style={styles.tiles}>
        {essentialOptions.map((id) => {
          const on = essentials.includes(id);
          return (
            <Pressable
              key={id}
              onPress={() => toggleEssential(id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              style={[styles.tile, on && styles.tileOn]}
            >
              <View style={[styles.check, on && styles.checkOn]}>
                {on && <Icon name="check" size={11} color={colors.onPrimary} />}
              </View>
              <Icon name={id} size={30} color={on ? colors.ink : colors.muted} />
              <Text style={[styles.tileText, on && styles.tileTextOn]}>{items[id].name}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Not wired in the prototype */}
      <View style={styles.add}>
        <Text style={styles.addText}>+</Text>
        <Text style={styles.addText}>Add another item</Text>
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  sub: { marginTop: -4, marginBottom: 2 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    width: '48%',
    flexGrow: 1,
    height: 108,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  tileOn: { borderColor: colors.primary },
  check: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  tileText: { color: colors.muted, fontSize: 15, fontWeight: '500' },
  tileTextOn: { color: colors.ink, fontWeight: '700' },
  add: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.muted,
    borderRadius: radius.md,
  },
  addText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
});
