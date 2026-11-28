import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Radio } from '@/components/Radio';
import { SetupScreen, SetupTitle, setupBox, setupText } from '@/components/SetupScreen';
import { roommates, type BuyMode, type RoommateId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

const ROW = 52;
const GAP = 10;

const modes: { id: BuyMode; label: string; icon: IconName }[] = [
  { id: 'turns', label: 'Take turns', icon: 'turns' },
  { id: 'one', label: 'One buyer', icon: 'wallet' },
];

// S4: How will you buy? Take turns (S4r) or one buyer (S4d)
export default function Buying() {
  const { buyMode, setBuyMode, rotation, setRotation, oneBuyer, setOneBuyer } = useHousehold();

  const move = (from: number, to: number) => {
    if (from === to) return;
    const next = [...rotation];
    const [id] = next.splice(from, 1);
    next.splice(to, 0, id);
    setRotation(next);
  };

  return (
    <SetupScreen
      step={4}
      scroll={false}
      footer={
        <>
          <Text style={[setupText.small, styles.footNote]}>You can change this anytime.</Text>
          <Button label="Next" onPress={() => router.push('/setup/done')} />
        </>
      }
    >
      <SetupTitle style={styles.title}>How will you buy?</SetupTitle>
      <Text style={[setupText.small, styles.sub]}>Pick how your household shares purchases.</Text>

      {modes.map((m) => {
        const on = buyMode === m.id;
        return (
          <Pressable
            key={m.id}
            onPress={() => setBuyMode(m.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            style={[styles.option, on && styles.optionOn]}
          >
            <Icon name={m.icon} size={24} />
            <Text style={styles.optionText}>{m.label}</Text>
            <Radio on={on} />
          </Pressable>
        );
      })}

      <View style={styles.hr} />

      {buyMode === 'turns' ? (
        <>
          <Text style={styles.sub2}>Set the rotation order</Text>
          <Text style={[setupText.small, styles.subTight]}>Drag to rearrange who buys first.</Text>
          <View style={styles.list}>
            {rotation.map((id, i) => (
              <RotationRow key={id} id={id} index={i} count={rotation.length} onMove={move} />
            ))}
          </View>
        </>
      ) : (
        <>
          <Text style={styles.sub2}>Who will buy?</Text>
          <Text style={[setupText.small, styles.subTight]}>Choose your household's designated buyer.</Text>
          <View style={styles.list}>
            {rotation.map((id) => {
              const on = oneBuyer === id;
              return (
                <Pressable
                  key={id}
                  onPress={() => setOneBuyer(id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  style={[setupBox.row, styles.row, on && styles.rowOn]}
                >
                  <Avatar person={id} />
                  <Text style={[styles.rowName, on && styles.rowNameOn]}>{roommates[id].name}</Text>
                  <Radio on={on} />
                </Pressable>
              );
            })}
          </View>
        </>
      )}
    </SetupScreen>
  );
}

type RowProps = { id: RoommateId; index: number; count: number; onMove: (from: number, to: number) => void };

// One rotation row. Drag the handle up or down to move it.
function RotationRow({ id, index, count, onMove }: RowProps) {
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);

  const pan = usePanGesture({
    runOnJS: true,
    onActivate: () => setDragging(true),
    onUpdate: (e) => setDy(e.translationY),
    onDeactivate: (e) => {
      const to = Math.max(0, Math.min(count - 1, index + Math.round(e.translationY / (ROW + GAP))));
      setDy(0);
      setDragging(false);
      onMove(index, to);
    },
    onFinalize: () => {
      setDy(0);
      setDragging(false);
    },
  });

  return (
    <View
      style={[
        setupBox.row,
        styles.row,
        dragging && styles.rowDragging,
        { transform: [{ translateY: dy }], zIndex: dragging ? 1 : 0 },
      ]}
    >
      <Text style={styles.num}>{index + 1}</Text>
      <Avatar person={id} size="sm" />
      <View style={styles.rowNameWrap}>
        <Text style={styles.rowName}>{roommates[id].name}</Text>
        {index === 0 && <Text style={setupText.small}>Goes first</Text>}
      </View>
      <GestureDetector gesture={pan}>
        <View style={styles.handle} accessibilityLabel={`Drag to move ${roommates[id].name}`}>
          <Icon name="drag" size={18} color={colors.muted} />
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 25 },
  sub: { marginTop: -4, marginBottom: 2 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 21.5,
    paddingHorizontal: 14.5,
    borderRadius: radius.lg,
    borderWidth: 3,
    borderColor: colors.surface,
    backgroundColor: colors.surface,
  },
  optionOn: { borderColor: colors.primary },
  optionText: { flex: 1, color: colors.ink, fontSize: 19, fontWeight: '700' },
  hr: { height: 1.5, backgroundColor: colors.surface, marginVertical: spacing.xs },
  sub2: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  subTight: { marginTop: -6 },
  list: { gap: GAP },
  row: { minHeight: ROW, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.md },
  rowOn: { borderColor: colors.primary, borderWidth: 3 },
  rowDragging: { borderColor: colors.primary },
  num: { width: 14, color: colors.ink, fontWeight: '700' },
  rowNameWrap: { flex: 1 },
  rowName: { flex: 1, color: colors.ink, fontSize: 15 },
  rowNameOn: { fontWeight: '700' },
  handle: { paddingVertical: 12, paddingLeft: 12 },
  footNote: { fontSize: 12 },
});
