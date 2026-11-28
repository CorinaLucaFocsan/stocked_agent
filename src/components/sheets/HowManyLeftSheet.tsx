import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, type TextInputInstance } from 'react-native';
import { Button } from '@/components/Button';
import { SHEET_OPEN_MS, Sheet } from '@/components/Sheet';
import { TextField } from '@/components/TextField';
import { trashBagsLastUntil } from '@/data/mock';
import { fonts, motion, space, type } from '@/theme/tokens';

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
    const t = setTimeout(() => input.current?.focus(), SHEET_OPEN_MS + motion.fast);
    return () => clearTimeout(t);
  }, [visible]);

  const count = Number(text);
  const valid = text !== '' && Number.isInteger(count) && count > 0 && count <= MAX_BAGS;
  const until = valid ? trashBagsLastUntil(count) : null;

  return (
    <Sheet visible={visible} onClose={onClose} title="How many are left?">
      <View style={styles.content}>
        <View style={styles.field}>
          <TextField
            ref={input}
            label="Bags left"
            value={text}
            onChangeText={(t) => setText(t.replace(/[^0-9]/g, '').slice(0, 3))}
            keyboardType="number-pad"
            textStyle={type.countSmall}
            accessibilityLabel="Bags left"
          />
          {until && (
            <Text style={type.body}>
              Should last until <Text style={styles.bold}>{until}</Text>.
            </Text>
          )}
        </View>
        <Button label="Update" onPress={() => until && onConfirm(String(count), until)} disabled={!valid} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  field: { gap: space.sm },
  bold: { fontFamily: fonts.bodySemi },
});
