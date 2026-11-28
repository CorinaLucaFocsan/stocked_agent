import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Lockup, LogoMark } from '@/components/Logo';
import { appName } from '@/data/mock';
import { colors, layout, motion, radius, sizes, space, type } from '@/theme/tokens';

// Dev menu: pick a flow to demo. Tasks and prompts match the prototype's task list.
type Task = { name: string; prompt: string; href: Href };

const sections: { title: string; tasks: Task[] }[] = [
  {
    title: `${appName} app`,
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
        <Lockup suffix="demo" />
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionRow}>
              {section.title.startsWith(appName) && <LogoMark size={sizes.icon.md} />}
              <Text style={type.headline} accessibilityRole="header" maxFontSizeMultiplier={1.4}>
                {section.title}
              </Text>
            </View>
            {section.tasks.map((task, i) => (
              <Pressable
                key={task.name}
                onPress={() => router.push(task.href)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.task, pressed && styles.pressed]}
              >
                <Text style={type.bodyStrong}>
                  {i + 1}. {task.name}
                </Text>
                <Text style={type.caption}>{task.prompt}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: layout.screenPadding, gap: layout.sectionGap },
  section: { gap: layout.listGap },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  task: { backgroundColor: colors.surface, borderRadius: radius.md, padding: layout.cardPadding, gap: space.xs },
  pressed: { backgroundColor: colors.surfacePressed, transform: [{ scale: motion.pressScale }] },
});
