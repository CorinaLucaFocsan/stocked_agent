import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';
import { Button } from '@/components/Button';
import { SHEET_OPEN_MS, Sheet } from '@/components/Sheet';
import { trashBagsLastUntil } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  onConfirm: (count: string, until: string) => void;
};

const MAX_BAGS = 200;

// W3: How many are left? (trash bags)
export function HowManyLeftSheet({ visible, onClose, onConfirm }: Props) {
  const [text, setText] = useState('');
  const input = useRef<TextInputInstance>(null);

  // Clear the field, and focus it once the sheet has finished sliding up
  useEffect(() => {
    if (!visible) return;
    setText('');
    const t = setTimeout(() => input.current?.focus(), SHEET_OPEN_MS + 50);
    return () => clearTimeout(t);
  }, [visible]);

  const count = Number(text);
  const valid = text !== '' && Number.isInteger(count) && count > 0 && count <= MAX_BAGS;
  const until = valid ? trashBagsLastUntil(count) : null;

  return (
    <Sheet visible={visible} onClose={onClose} title="How many are left?">
      <View style={styles.content}>
        <View style={styles.box}>
          <Text style={styles.label}>Bags left</Text>
          <TextInput
            value={text}
            onChangeText={(t) => setText(t.replace(/[^0-9]/g, '').slice(0, 3))}
            ref={input}
            keyboardType="number-pad"
            selectionColor={colors.primary}
            style={styles.input}
            accessibilityLabel="Bags left"
          />
        </View>
        {until && (
          <Text style={styles.hint}>
            Should last until <Text style={styles.bold}>{until}</Text>.
          </Text>
        )}
        <Button label="Update" onPress={() => until && onConfirm(String(count), until)} disabled={!valid} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  box: {
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.background,
    paddingVertical: spacing.md,
    paddingHorizontal: 14,
  },
  label: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  input: { color: colors.ink, fontSize: 20, fontWeight: '800', padding: 0 },
  hint: { color: colors.ink, fontSize: 14, marginTop: -4 },
  bold: { fontWeight: '700' },
});
