import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing, type } from '@/theme';

type Variant = 'primary' | 'secondary' | 'link';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'primary', disabled, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        (pressed || disabled) && styles.dim,
        style,
      ]}
    >
      <Text style={[type.bodyBold, textStyles[variant]]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill },
  primary: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: radius.md + 2,
    paddingHorizontal: spacing.xl,
  },
  secondary: {
    borderWidth: 1.5,
    borderColor: colors.muted,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  link: { paddingVertical: spacing.sm },
  dim: { opacity: 0.6 },
});

const textStyles = StyleSheet.create({
  primary: { color: colors.onPrimary },
  secondary: { color: colors.ink },
  link: { color: colors.ink, textDecorationLine: 'underline' },
});
