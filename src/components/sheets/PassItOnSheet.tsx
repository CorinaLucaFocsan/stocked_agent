import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Sheet } from '@/components/Sheet';
import { colors } from '@/theme';

type Props = { visible: boolean; onClose: () => void; onConfirm: () => void };

// C4: Pass it on? (Priya's phone)
export function PassItOnSheet({ visible, onClose, onConfirm }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Pass it on?">
      <View style={styles.content}>
        <Text style={styles.body}>Maya will be asked to grab dish soap this time. You'll be up first next round.</Text>
        <Button label="Pass it on" onPress={onConfirm} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18 },
  body: { color: colors.ink, fontSize: 15, lineHeight: 21 },
});
