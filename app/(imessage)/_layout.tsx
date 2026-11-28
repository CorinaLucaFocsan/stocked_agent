import { Stack } from 'expo-router';
import { imessage } from '@/theme';

export default function IMessageLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: imessage.background } }} />;
}
