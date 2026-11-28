import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, type } from '@/theme';

// Dev menu: pick a flow to demo. Tasks and prompts match the prototype's task list.
type Task = { name: string; prompt: string; href: Href };

const sections: { title: string; tasks: Task[] }[] = [
  {
    title: 'Stocked app',
    tasks: [
      {
        name: 'Set up a household',
        prompt: "You're Maya. Set up Stocked for your apartment and invite your roommates.",
        href: '/setup/household',
      },
      {
        name: 'Check the dashboard',
        prompt: "You're Maya. Find out how much toilet paper is left and who buys it next.",
        href: '/dashboard',
      },
    ],
  },
  {
    title: 'iMessage',
    tasks: [
      {
        name: 'Join from the group chat',
        prompt: "You're Jordan. Maya shared a link in your group chat. Join the household.",
        href: '/chat/join',
      },
      {
        name: 'Toilet paper nudge',
        prompt: "You're Jordan. Find out why it's your turn, then log that you bought toilet paper.",
        href: '/chat/nudge',
      },
      {
        name: 'Pass on dish soap',
        prompt: "You're Priya. You can't buy dish soap this week. Pass it on.",
        href: '/chat/pass',
      },
      {
        name: 'We have enough',
        prompt: "You're Jordan. You found more trash bags. Tell Stocked there are 15 left.",
        href: '/chat/enough',
      },
      {
        name: 'Pay your share',
        prompt: "You're Jordan. Pay Maya back for the laundry pods.",
        href: '/chat/pay',
      },
    ],
  },
];

export default function DevMenu() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[type.title, styles.ink]}>Stocked demo</Text>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={[type.caption, styles.muted, styles.sectionTitle]}>{section.title}</Text>
            {section.tasks.map((task, i) => (
              <Pressable
                key={task.name}
                onPress={() => router.push(task.href)}
                style={({ pressed }) => [styles.task, pressed && styles.pressed]}
              >
                <Text style={[type.bodyBold, styles.ink]}>
                  {i + 1}. {task.name}
                </Text>
                <Text style={[type.caption, styles.muted]}>{task.prompt}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, gap: spacing.xl },
  section: { gap: spacing.sm },
  sectionTitle: { textTransform: 'uppercase', letterSpacing: 1 },
  task: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.xs },
  pressed: { opacity: 0.8 },
  ink: { color: colors.ink },
  muted: { color: colors.muted },
});
