import { Stack } from 'expo-router';
import { colors } from '@/theme';

export default function StockedLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="setup/add-item" options={{ presentation: 'fullScreenModal' }} />
    </Stack>
  );
}
