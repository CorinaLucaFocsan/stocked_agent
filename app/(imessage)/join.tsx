import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AvatarStack } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { appName, household, roommateOrder } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, layout, radius, sizes, space, type, web } from '@/theme/tokens';

const features = [
  'Notices when shared things are running low',
  'Takes turns on who buys, so it stays fair',
  'Posts in your group chat. Nothing else to download',
];

// J1: stocked.app/join, opened from the group chat link. A light mobile-Safari page
// (a team decision the doc doesn't cover), using the Stocked fonts with the `web` tokens.
export default function Join() {
  const { setChatStep } = useHousehold();
  const [name, setName] = useState('Jordan');
  const [focused, setFocused] = useState(false);

  const join = () => {
    setChatStep('join', 1);
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.url}>
        <Icon name="lock" size={sizes.icon.sm - space.xs} color={web.muted} />
        <Text style={[type.label, styles.ink]}>stocked.app/join</Text>
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <AvatarStack people={roommateOrder} size="lg" borderColor={web.bg} />
          <Text style={[type.largeTitle, styles.ink, styles.center]} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
            Join {household.name}
          </Text>
          <Text style={[type.body, styles.muted, styles.center]}>Maya invited you to share supplies.</Text>

          <View style={styles.what}>
            <View style={styles.row}>
              <LogoMark size={sizes.icon.lg} on="light" />
              <Text style={[type.bodyStrong, styles.ink]}>What {appName} does</Text>
            </View>
            {features.map((f) => (
              <View key={f} style={styles.feature}>
                <Icon name="check" size={sizes.icon.sm} color={colors.primaryDeep} />
                <Text style={[type.body, styles.ink, styles.flex]}>{f}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.field, focused && styles.fieldFocused]}>
            <Text style={[type.caption, styles.muted]}>Your name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={[type.body, styles.ink, styles.input]}
              selectionColor={colors.primaryDeep}
              accessibilityLabel="Your name"
              returnKeyType="done"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button label={`Join ${household.name}`} onPress={join} disabled={!name.trim()} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: web.bg },
  flex: { flex: 1 },
  ink: { color: web.ink },
  muted: { color: web.muted },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  url: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs + space['2xs'],
    alignSelf: 'center',
    marginTop: space.xs,
    paddingVertical: space.xs + space['2xs'],
    paddingHorizontal: space.lg,
    borderRadius: radius.sm,
    backgroundColor: web.field,
  },
  body: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingVertical: space.lg,
    gap: space.md,
  },
  what: {
    alignSelf: 'stretch',
    backgroundColor: web.field,
    borderRadius: radius.md,
    padding: layout.cardPadding,
    gap: space.md,
    marginTop: space.sm,
  },
  feature: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  field: {
    alignSelf: 'stretch',
    marginTop: space.sm,
    minHeight: sizes.buttonHeight.md,
    justifyContent: 'center',
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.sm,
    backgroundColor: web.field,
    borderWidth: 1,
    borderColor: web.field,
  },
  fieldFocused: { borderWidth: 2, borderColor: colors.primaryDeep },
  input: { padding: 0 },
  footer: { paddingHorizontal: layout.screenPadding, paddingVertical: space.sm },
});
