import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AvatarStack } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { household, roommateOrder } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { colors, spacing, web } from '@/theme';

const features = [
  'Notices when shared things are running low',
  'Takes turns on who buys, so it stays fair',
  'Posts in your group chat. Nothing else to download',
];

// J1: stocked.app/join, opened from the group chat link. Light mobile Safari.
export default function Join() {
  const { setChatStep } = useHousehold();
  const [name, setName] = useState('Jordan');

  const join = () => {
    setChatStep('join', 1);
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.url}>
        <Icon name="lock" size={12} color={web.muted} />
        <Text style={styles.urlText}>stocked.app/join</Text>
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <AvatarStack people={roommateOrder} size="lg" ringColor={web.background} />
          <Text style={styles.title}>Join {household.name}</Text>
          <Text style={styles.sub}>Maya invited you to share supplies.</Text>

          <View style={styles.what}>
            <Text style={styles.whatTitle}>What Stocked does</Text>
            {features.map((f) => (
              <View key={f} style={styles.feature}>
                <View style={styles.check}>
                  <Icon name="check" size={14} color={colors.onPrimary} />
                </View>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Your name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.fieldInput}
              selectionColor={colors.onPrimary}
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
  screen: { flex: 1, backgroundColor: web.background },
  flex: { flex: 1 },
  url: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'center',
    marginTop: 6,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: web.urlBar,
  },
  urlText: { color: web.ink, fontSize: 13, fontWeight: '600' },
  body: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl - 4,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  title: { color: web.ink, fontSize: 26, fontWeight: '800', letterSpacing: -0.5, marginTop: 6, textAlign: 'center' },
  sub: { color: web.muted, fontSize: 15, marginTop: -4, marginBottom: 6, textAlign: 'center' },
  what: {
    alignSelf: 'stretch',
    backgroundColor: web.urlBar,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: spacing.lg,
    gap: 14,
  },
  whatTitle: { color: web.ink, fontSize: 15, fontWeight: '700' },
  feature: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  check: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: { flex: 1, color: web.ink, fontSize: 14, lineHeight: 19 },
  field: {
    alignSelf: 'stretch',
    marginTop: 10,
    height: 58,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: web.urlBar,
  },
  fieldLabel: { color: web.ink, fontSize: 11, fontWeight: '700' },
  fieldInput: { color: web.ink, fontSize: 16, padding: 0 },
  footer: { paddingHorizontal: spacing.xl - 4, paddingTop: spacing.sm, paddingBottom: spacing.sm },
});
