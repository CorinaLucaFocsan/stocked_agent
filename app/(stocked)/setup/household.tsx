import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle, setupBox, setupText } from '@/components/SetupScreen';
import { currentUser, roommateOrder, roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, radius, spacing } from '@/theme';

// S1 (only Maya) and S1b (everyone's in)
export default function Household() {
  const { householdName, setHouseholdName, joined, setJoined } = useHousehold();
  const everyoneIn = joined.length === roommateOrder.length;

  // Demo only: sharing the invite makes Jordan and Priya join right away
  const invite = () => setJoined(roommateOrder);

  const next = () => {
    if (!everyoneIn) invite();
    else router.push('/setup/cupboard');
  };

  return (
    <SetupScreen
      leading="none"
      step={1}
      footer={
        <>
          {everyoneIn && <Text style={[setupText.small, styles.footNote]}>Roommates join with one tap. No app needed.</Text>}
          <Button label="Next" onPress={next} />
        </>
      }
    >
      <SetupTitle>Start your household</SetupTitle>

      <Text style={[setupText.label, styles.labelGap]}>Household name</Text>
      <TextInput
        value={householdName}
        onChangeText={setHouseholdName}
        style={[setupBox.row, setupBox.selected, styles.nameField]}
        selectionColor={colors.primary}
        returnKeyType="done"
        accessibilityLabel="Household name"
      />

      <Text style={[setupText.label, everyoneIn ? styles.labelGap : styles.labelGapLarge]}>Roommates</Text>
      {roommateOrder
        .filter((id) => joined.includes(id))
        .map((id) => (
          <View key={id} style={[setupBox.row, styles.person, everyoneIn && styles.personTight]}>
            <Avatar person={id} />
            <Text style={styles.personName}>{roommates[id].name}</Text>
            {id === currentUser ? (
              <View style={styles.tag}>
                <Text style={styles.tagText}>You</Text>
              </View>
            ) : (
              <Text style={styles.joined}>Joined</Text>
            )}
          </View>
        ))}

      <Pressable
        onPress={invite}
        accessibilityRole="button"
        style={({ pressed }) => [setupBox.row, styles.share, everyoneIn && styles.shareShort, pressed && styles.pressed]}
      >
        <Icon name="share" size={18} />
        <Text style={styles.shareText}>Share invitation</Text>
      </Pressable>
      <Pressable onPress={invite} accessibilityRole="button" hitSlop={8}>
        <Text style={[setupText.link, styles.copy]}>Copy invitation link</Text>
      </Pressable>

      {!everyoneIn && (
        <Text style={[setupText.small, setupText.center, styles.hint]}>
          Roommates join with one tap. No app needed.{'\n'}They'll appear here as they join.
        </Text>
      )}
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  labelGap: { marginTop: spacing.xs },
  labelGapLarge: { marginTop: 18 },
  nameField: {
    height: 74,
    paddingHorizontal: 14,
    color: colors.ink,
    fontSize: 25,
    fontWeight: '800',
    borderWidth: 3,
  },
  person: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, paddingHorizontal: spacing.md },
  personTight: { paddingVertical: spacing.sm },
  personName: { flex: 1, color: colors.ink, fontSize: 16, fontWeight: '700' },
  tag: { borderWidth: 1.5, borderColor: colors.muted, borderRadius: radius.sm + 2, paddingHorizontal: 7, paddingVertical: 1 },
  tagText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  joined: { color: colors.muted, fontSize: 14, fontStyle: 'italic' },
  share: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  shareShort: { height: 56, marginTop: 0 },
  shareText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  copy: { fontSize: 14 },
  hint: { marginTop: 6 },
  footNote: { fontSize: 12 },
  pressed: { opacity: 0.8 },
});
