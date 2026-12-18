import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors, fontWeight } from '@/constants/theme';
import { AppDataProvider } from '@/context/AppDataContext';
import { ToastProvider } from '@/context/ToastContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppDataProvider>
        <ToastProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colors.primary },
              headerTintColor: colors.onPrimary,
              headerTitleStyle: { fontWeight: fontWeight.bold },
              headerBackTitle: 'Nazaj',
              contentStyle: { backgroundColor: colors.background },
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="taksi/[id]" options={{ title: 'Podrobnosti taksija' }} />
            <Stack.Screen name="voznja/[id]" options={{ title: 'Podrobnosti vožnje' }} />
          </Stack>
        </ToastProvider>
      </AppDataProvider>
    </SafeAreaProvider>
  );
}
