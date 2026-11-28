import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, layout, motion, radius, sizes, space, type } from '@/theme/tokens';

// Design system §7.6
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'onPrimary' | 'quiet';
type Size = keyof typeof sizes.buttonHeight;

type Props = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: Size; // lg + full width for the main action of a step or sheet
  disabled?: boolean;
  icon?: ReactNode; // optional leading icon
  style?: StyleProp<ViewStyle>;
};

const bg: Record<ButtonVariant, string> = {
  primary: colors.primary,
  secondary: colors.surfaceRaised,
  ghost: 'transparent',
  onPrimary: colors.onPrimary,
  quiet: 'transparent',
};
const fg: Record<ButtonVariant, string> = {
  primary: colors.onPrimary,
  secondary: colors.text,
  ghost: colors.primary,
  onPrimary: colors.primary,
  quiet: colors.textMuted,
};

export function Button({ label, onPress, variant = 'primary', size = 'lg', disabled, icon, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      hitSlop={Math.max(0, (layout.hitTarget - sizes.buttonHeight[size]) / 2)}
      style={({ pressed }) => [
        styles.base,
        { height: sizes.buttonHeight[size], backgroundColor: bg[variant] },
        variant === 'secondary' && styles.secondary,
        pressed && {
          backgroundColor: variant === 'primary' ? colors.primaryPressed : colors.surfacePressed,
          transform: [{ scale: motion.pressScale }],
        },
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.inner}>
        {icon}
        <Text style={[type.button, { color: fg[variant] }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.pill, paddingHorizontal: space.xl, alignItems: 'center', justifyContent: 'center' },
  secondary: { borderWidth: 1, borderColor: colors.border },
  inner: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  disabled: { opacity: 0.4 },
});
