import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Lockup } from '@/components/Logo';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

type Props = {
  title?: string; // omit to show the Stocked lockup
  leading?: 'back' | 'close' | 'none';
  onLeading?: () => void;
  step?: 1 | 2 | 3 | 4; // progress segments filled; omit to hide the bar
  footer?: ReactNode;
  scroll?: boolean; // false for screens with drag gestures
  children: ReactNode;
};

const NAV_BUTTON = sizes.avatar.md; // 36 visual, padded to 44 with hitSlop
const BACK_ICON = sizes.icon.sm - space['2xs']; // 14
const CLOSE_ICON = sizes.icon.sm - space.xs; // 12

// Frame shared by setup screens: top bar, 4-part progress, scrolling body, pinned footer
export function SetupScreen({ title, leading = 'back', onLeading, step, footer, scroll = true, children }: Props) {
  const onPress = onLeading ?? (() => router.back());
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.top}>
        {leading === 'none' ? (
          <View style={styles.navSlot} />
        ) : (
          <Pressable
            onPress={onPress}
            hitSlop={(layout.hitTarget - NAV_BUTTON) / 2}
            accessibilityRole="button"
            accessibilityLabel={leading === 'back' ? 'Back' : 'Close'}
            style={({ pressed }) => [styles.navSlot, styles.navButton, pressed && styles.navPressed]}
          >
            <Icon name={leading} size={leading === 'back' ? BACK_ICON : CLOSE_ICON} />
          </Pressable>
        )}
        {title === undefined ? (
          <Lockup />
        ) : (
          <Text style={type.bodyStrong} maxFontSizeMultiplier={1.4}>
            {title}
          </Text>
        )}
        <View style={styles.navSlot} />
      </View>

      {step !== undefined && (
        <View style={styles.progress} accessibilityLabel={`Step ${step} of 4`}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={[styles.segment, i <= step && styles.segmentOn]} />
          ))}
        </View>
      )}

      {scroll ? (
        <ScrollView style={styles.flex} contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, styles.body]}>{children}</View>
      )}

      {footer && <View style={styles.footer}>{footer}</View>}
    </SafeAreaView>
  );
}

// Screen title at the top of each setup body
export function SetupTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <Text style={[type.largeTitle, style]} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.screenPadding,
    paddingTop: space.sm,
  },
  navSlot: { width: NAV_BUTTON, height: NAV_BUTTON },
  navButton: {
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navPressed: { backgroundColor: colors.surfacePressed },
  progress: { flexDirection: 'row', gap: space.xs, paddingHorizontal: layout.screenPadding, paddingTop: space.md },
  segment: { flex: 1, height: sizes.meterHeight, borderRadius: radius.xs, backgroundColor: colors.border },
  segmentOn: { backgroundColor: colors.primary },
  body: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: space.xl,
    paddingBottom: space.lg,
    gap: space.md,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: space.sm,
    paddingBottom: space.sm,
    gap: space.sm,
    alignItems: 'stretch',
  },
});

// Shared bits for setup rows. Unselected rows are surface; selected rows use the
// selected-row tint (§3 primaryTint) with a primary border.
export const setupBox = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  selected: { backgroundColor: colors.primaryTint, borderColor: colors.primary },
});
