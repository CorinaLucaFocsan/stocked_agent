import { Stack } from 'expo-router';
import { imessage } from '@/theme/tokens';

export default function IMessageLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: imessage.bg } }} />;
}
