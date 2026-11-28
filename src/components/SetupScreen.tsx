import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { colors, radius, spacing } from '@/theme';

type Props = {
  title?: string;
  leading?: 'back' | 'close' | 'none';
  onLeading?: () => void;
  step?: 1 | 2 | 3 | 4; // progress segments filled; omit to hide the bar
  footer?: ReactNode;
  scroll?: boolean; // false for screens with drag gestures
  children: ReactNode;
};

// Frame shared by setup screens: top bar, 4-part progress, scrolling body, pinned footer
export function SetupScreen({
  title = 'Stocked',
  leading = 'back',
  onLeading,
  step,
  footer,
  scroll = true,
  children,
}: Props) {
  const onPress = onLeading ?? (() => router.back());
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.top}>
        {leading === 'none' ? (
          <View style={styles.circle} />
        ) : (
          <Pressable
            onPress={onPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={leading === 'back' ? 'Back' : 'Close'}
            style={[styles.circle, styles.circleButton]}
          >
            <Icon name={leading} size={leading === 'back' ? 14 : 12} />
          </Pressable>
        )}
        <Text style={styles.title}>{title}</Text>
        <View style={styles.circle} />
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

// Big page title used at the top of each setup body
export function SetupTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.heading, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl - 4,
    paddingTop: spacing.sm,
  },
  circle: { width: 36, height: 36 },
  circleButton: {
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  progress: { flexDirection: 'row', gap: spacing.xs, paddingHorizontal: spacing.xl - 4, paddingTop: 14 },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.surface },
  segmentOn: { backgroundColor: colors.primary },
  body: { paddingHorizontal: spacing.xl - 4, paddingTop: 18, paddingBottom: spacing.lg, gap: spacing.md },
  footer: {
    paddingHorizontal: spacing.xl - 4,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    gap: spacing.md - 2,
    alignItems: 'stretch',
  },
  heading: { color: colors.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.5, lineHeight: 31 },
});

export const setupText = StyleSheet.create({
  label: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  small: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  center: { textAlign: 'center' },
  link: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});

export const setupBox = StyleSheet.create({
  // Unselected rows and fields sit on the surface color; selected ones add a primary border
  row: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 2, borderColor: colors.surface },
  selected: { borderColor: colors.primary },
});
