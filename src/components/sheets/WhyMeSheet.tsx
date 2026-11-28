import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/ProgressBar';
import { Sheet } from '@/components/Sheet';
import { formatPrice, roommates, whyMe, whyMeScale, type RoommateId } from '@/data/mock';
import { colors, spacing } from '@/theme';

type Props = { visible: boolean; onClose: () => void; viewer: RoommateId };

// W1: Why you, this time
export function WhyMeSheet({ visible, onClose, viewer }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Why you, this time">
      <View style={styles.content}>
        <Text style={styles.body}>You've spent the least on shared supplies this month.</Text>
        <View style={styles.bars}>
          {whyMe.map((f) => (
            <View key={f.id} style={styles.row}>
              <Text style={[styles.name, f.id === viewer && styles.bold]}>{roommates[f.id].name}</Text>
              <View style={styles.bar}>
                <ProgressBar value={f.spent / whyMeScale} color={colors.neutral} height={12} />
              </View>
              <Text style={styles.amount}>{formatPrice(f.spent)}</Text>
            </View>
          ))}
        </View>
        <Button label="Got it" onPress={onClose} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  body: { color: colors.ink, fontSize: 15, lineHeight: 20 },
  bars: { gap: spacing.xs, marginBottom: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 3 },
  name: { width: 58, color: colors.ink, fontSize: 15 },
  bold: { fontWeight: '800' },
  bar: { flex: 1 },
  amount: { width: 38, color: colors.ink, fontSize: 15, fontWeight: '700', textAlign: 'right' },
});
