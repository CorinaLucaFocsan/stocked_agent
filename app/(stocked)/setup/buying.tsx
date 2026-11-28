import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Radio } from '@/components/Radio';
import { SetupScreen, SetupTitle, setupBox } from '@/components/SetupScreen';
import { roommates, type BuyMode, type RoommateId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

const ROW = sizes.buttonHeight.lg; // rotation row height
const GAP = layout.listGap;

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
          <Text style={type.caption}>You can change this anytime.</Text>
          <Button label="Next" onPress={() => router.push('/setup/done')} />
        </>
      }
    >
      <SetupTitle>How will you buy?</SetupTitle>
      <Text style={type.caption}>Pick how your household shares purchases.</Text>

      {modes.map((m) => {
        const on = buyMode === m.id;
        return (
          <Pressable
            key={m.id}
            onPress={() => setBuyMode(m.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            style={({ pressed }) => [setupBox.row, styles.option, on && setupBox.selected, pressed && !on && styles.pressed]}
          >
            <Icon name={m.icon} size={sizes.icon.lg} color={on ? colors.primary : colors.textMuted} />
            <Text style={[type.headline, styles.flex]}>{m.label}</Text>
            <Radio on={on} />
          </Pressable>
        );
      })}

      <View style={styles.hr} />

      {buyMode === 'turns' ? (
        <>
          <Text style={type.headline}>Set the rotation order</Text>
          <Text style={type.caption}>Drag to rearrange who buys first.</Text>
          <View style={styles.list}>
            {rotation.map((id, i) => (
              <RotationRow key={id} id={id} index={i} count={rotation.length} onMove={move} />
            ))}
          </View>
        </>
      ) : (
        <>
          <Text style={type.headline}>Who will buy?</Text>
          <Text style={type.caption}>Choose your household's designated buyer.</Text>
          <View style={styles.list}>
            {rotation.map((id) => {
              const on = oneBuyer === id;
              return (
                <Pressable
                  key={id}
                  onPress={() => setOneBuyer(id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  style={({ pressed }) => [setupBox.row, styles.row, on && setupBox.selected, pressed && !on && styles.pressed]}
                >
                  <Avatar person={id} />
                  <Text style={[on ? type.bodyStrong : type.body, styles.flex]}>{roommates[id].name}</Text>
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
        dragging && setupBox.selected,
        { transform: [{ translateY: dy }], zIndex: dragging ? 1 : 0 },
      ]}
    >
      <Text style={[type.label, styles.num]}>{index + 1}</Text>
      {/* First in line gets the "whose turn" ring (§7.5) */}
      <Avatar person={id} size="sm" ring={index === 0} />
      <View style={styles.flex}>
        <Text style={type.body}>{roommates[id].name}</Text>
        {index === 0 && <Text style={type.caption}>Goes first</Text>}
      </View>
      <GestureDetector gesture={pan}>
        <View style={styles.handle} accessibilityLabel={`Drag to move ${roommates[id].name}`}>
          <Icon name="drag" size={sizes.icon.sm + space['2xs']} color={colors.textMuted} />
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.xl,
    paddingHorizontal: layout.cardPadding,
  },
  pressed: { backgroundColor: colors.surfacePressed },
  hr: { height: 1, backgroundColor: colors.border, marginVertical: space.xs },
  list: { gap: GAP },
  row: {
    minHeight: ROW,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
  },
  num: { width: space.lg, textAlign: 'center' },
  handle: {
    width: layout.hitTarget,
    height: layout.hitTarget,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
