import { forwardRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance, type TextInputProps, type TextStyle } from 'react-native';
import { colors, radius, sizes, space, type } from '@/theme/tokens';

// Design system §7.9 Inputs
type Props = TextInputProps & {
  label?: string; // small label inside the field
  leading?: ReactNode; // e.g. a search icon
  prefix?: string; // e.g. "$"
  textStyle?: TextStyle; // larger text for a hero field; never smaller than body
};

const FIELD_HEIGHT = sizes.buttonHeight.md; // 48

export const TextField = forwardRef<TextInputInstance, Props>(function TextField(
  { label, leading, prefix, textStyle, onFocus, onBlur, style, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.field, focused && styles.focused, label ? styles.withLabel : null, style]}>
      {leading}
      <View style={styles.flex}>
        {label && <Text style={type.caption}>{label}</Text>}
        <View style={styles.row}>
          {prefix && <Text style={[type.body, textStyle]}>{prefix}</Text>}
          <TextInput
            ref={ref}
            {...rest}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            placeholderTextColor={colors.textMuted}
            selectionColor={colors.focus}
            style={[type.body, styles.input, textStyle]}
          />
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    minHeight: FIELD_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  focused: { borderWidth: 2, borderColor: colors.focus, paddingHorizontal: space.md - 1 },
  withLabel: { paddingVertical: space.sm },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, padding: 0 },
});
