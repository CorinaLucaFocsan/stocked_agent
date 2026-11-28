import { Stack } from 'expo-router';
import { colors } from '@/theme/tokens';

export default function StockedLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="setup/add-item" options={{ presentation: 'fullScreenModal' }} />
    </Stack>
  );
}
