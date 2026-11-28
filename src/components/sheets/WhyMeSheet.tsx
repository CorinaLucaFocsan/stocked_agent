import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/ProgressBar';
import { Sheet } from '@/components/Sheet';
import { formatPrice, roommates, whyMe, whyMeScale, type RoommateId } from '@/data/mock';
import { imageTile, space, type } from '@/theme/tokens';

type Props = { visible: boolean; onClose: () => void; viewer: RoommateId };

const NAME_COL = imageTile.lg - space.xs;
const AMOUNT_COL = imageTile.sm;

// W1: Why you, this time
export function WhyMeSheet({ visible, onClose, viewer }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Why you, this time">
      <View style={styles.content}>
        <Text style={type.body}>You've spent the least on shared supplies this month.</Text>
        <View style={styles.bars}>
          {whyMe.map((f) => (
            <View key={f.id} style={styles.row}>
              <Text style={[f.id === viewer ? type.bodyStrong : type.body, styles.name]}>{roommates[f.id].name}</Text>
              <View style={styles.flex}>
                <ProgressBar value={f.spent / whyMeScale} label={`${roommates[f.id].name} spent ${formatPrice(f.spent)}`} />
              </View>
              <Text style={[type.label, styles.amount]}>{formatPrice(f.spent)}</Text>
            </View>
          ))}
        </View>
        {/* §7.7: the private spend breakdown carries this caption */}
        <Text style={type.caption}>Only you can see this</Text>
        <Button label="Got it" onPress={onClose} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  flex: { flex: 1 },
  bars: { gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingVertical: space.xs },
  name: { width: NAME_COL },
  amount: { width: AMOUNT_COL, textAlign: 'right', fontVariant: ['tabular-nums'] },
});
