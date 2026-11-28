import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SetupScreen, SetupTitle } from '@/components/SetupScreen';
import { TextField } from '@/components/TextField';
import { currentUser, roommateOrder, roommates } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, layout, radius, sizes, space, type } from '@/theme/tokens';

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
          {everyoneIn && <Text style={type.caption}>Roommates join with one tap. No app needed.</Text>}
          <Button label="Next" onPress={next} />
        </>
      }
    >
      <SetupTitle>Start your household</SetupTitle>

      <Text style={[type.label, styles.gapTop]}>Household name</Text>
      <TextField
        value={householdName}
        onChangeText={setHouseholdName}
        textStyle={type.title}
        returnKeyType="done"
        accessibilityLabel="Household name"
        style={styles.nameField}
      />

      <Text style={[type.label, everyoneIn ? styles.gapTop : styles.gapTopLarge]}>Roommates</Text>
      <View style={styles.list}>
        {roommateOrder
          .filter((id) => joined.includes(id))
          .map((id) => (
            <View key={id} style={styles.person}>
              <Avatar person={id} />
              <Text style={[type.bodyStrong, styles.flex]}>{roommates[id].name}</Text>
              {id === currentUser ? (
                <View style={styles.tag}>
                  <Text style={type.caption}>You</Text>
                </View>
              ) : (
                <Text style={type.caption}>Joined</Text>
              )}
            </View>
          ))}
      </View>

      <Button
        label="Share invitation"
        variant="secondary"
        onPress={invite}
        icon={<Icon name="share" size={sizes.icon.sm} />}
        style={styles.gapTopSmall}
      />
      <Button label="Copy invitation link" variant="ghost" size="sm" onPress={invite} />

      {!everyoneIn && (
        <Text style={[type.caption, styles.center]}>
          Roommates join with one tap. No app needed.{'\n'}They'll appear here as they join.
        </Text>
      )}
    </SetupScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  gapTop: { marginTop: space.xs },
  gapTopSmall: { marginTop: space.sm },
  gapTopLarge: { marginTop: space.lg },
  nameField: { minHeight: sizes.buttonHeight.lg + space.lg },
  list: { gap: layout.listGap },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: space.sm,
    paddingVertical: space['2xs'],
  },
});
