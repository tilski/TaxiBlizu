import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors, fontSize, fontWeight } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

function tabIcon(name: IconName) {
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} size={size} color={color as string} />;
  }
  return TabIcon;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.onPrimary,
        headerTitleStyle: { fontWeight: fontWeight.bold },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: fontSize.small - 2, fontWeight: fontWeight.medium },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, minHeight: 64 },
        tabBarItemStyle: { paddingVertical: 4 },
        tabBarActiveBackgroundColor: '#FFF4D1',
      }}>
      <Tabs.Screen name="index" options={{ title: 'Taksiji v bližini', tabBarLabel: 'V bližini', tabBarIcon: tabIcon('car-sport') }} />
      <Tabs.Screen name="naroci" options={{ title: 'Naroči prevoz', tabBarLabel: 'Naroči', tabBarIcon: tabIcon('add-circle') }} />
      <Tabs.Screen name="zgodovina" options={{ title: 'Zgodovina voženj', tabBarLabel: 'Zgodovina', tabBarIcon: tabIcon('time') }} />
      <Tabs.Screen name="priljubljeni" options={{ title: 'Priljubljeni naslovi', tabBarLabel: 'Priljubljeni', tabBarIcon: tabIcon('star') }} />
    </Tabs>
  );
}
