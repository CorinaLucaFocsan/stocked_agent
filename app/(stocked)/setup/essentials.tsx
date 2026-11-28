import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle } from '@/components/SetupScreen';
import { essentialOptions, items } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

const TILE_HEIGHT = sizes.buttonHeight.lg * 2 - space.xs; // 108
const CHECK = sizes.avatar.xs + space['2xs']; // 22
const CHECK_ICON = sizes.icon.sm - space.xs - 1; // 11

// S3: Your shared essentials
export default function Essentials() {
  const { essentials, toggleEssential } = useHousehold();

  return (
    <SetupScreen
      step={3}
      footer={
        <>
          <Text style={[type.caption, styles.center]}>You can always add more items later.</Text>
          <Button
            label="Next"
            onPress={() => router.push('/setup/preferences')}
            disabled={essentials.length === 0}
          />
        </>
      }
    >
      <SetupTitle>Your shared essentials</SetupTitle>
      <Text style={type.caption}>Choose everything you buy together.</Text>

      <View style={styles.tiles}>
        {essentialOptions.map((id) => {
          const on = essentials.includes(id);
          return (
            <Pressable
              key={id}
              onPress={() => toggleEssential(id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              style={({ pressed }) => [styles.tile, on && styles.tileOn, pressed && !on && styles.pressed]}
            >
              <View style={[styles.check, on && styles.checkOn]}>
                {on && <Icon name="check" size={CHECK_ICON} color={colors.onPrimary} />}
              </View>
              <Icon name={id} size={sizes.icon.lg + space.xs + space['2xs']} color={on ? colors.primary : colors.textMuted} />
              <Text style={on ? type.bodyStrong : [type.body, styles.muted]}>{items[id].name}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Not wired in the prototype */}
      <View style={styles.add}>
        <Text style={type.label}>+ Add another item</Text>
      </View>
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  muted: { color: colors.textMuted },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.listGap },
  tile: {
    width: '48%',
    flexGrow: 1,
    height: TILE_HEIGHT,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
  },
  tileOn: { backgroundColor: colors.primaryTint, borderColor: colors.primary },
  pressed: { backgroundColor: colors.surfacePressed },
  check: {
    position: 'absolute',
    top: space.sm,
    right: space.sm,
    width: CHECK,
    height: CHECK,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  add: {
    height: layout.hitTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: radius.md,
  },
});
