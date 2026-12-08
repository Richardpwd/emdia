import { Tabs } from 'expo-router';
import { Droplet, House, Pill } from 'lucide-react-native';

import { colors, fontFamily, radius } from '@/theme';

// Aba ativa ganha fundo claro: azul em Água, verde em Início e Remédios.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontFamily: fontFamily.medium, fontSize: 12 },
        tabBarItemStyle: {
          borderRadius: radius.md,
          marginHorizontal: 6,
          marginVertical: 6,
        },
        tabBarStyle: {
          height: 68,
          backgroundColor: colors.white,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Início',
          tabBarActiveTintColor: colors.green,
          tabBarActiveBackgroundColor: colors.greenLight,
          tabBarAccessibilityLabel: 'Aba Início',
          tabBarIcon: ({ color, size }) => (
            <House color={color} size={size} strokeWidth={1.75} />
          ),
        }}
      />
      <Tabs.Screen
        name='agua'
        options={{
          title: 'Água',
          tabBarActiveTintColor: colors.blue,
          tabBarActiveBackgroundColor: colors.blueLight,
          tabBarAccessibilityLabel: 'Aba Água',
          tabBarIcon: ({ color, size }) => (
            <Droplet color={color} size={size} strokeWidth={1.75} />
          ),
        }}
      />
      <Tabs.Screen
        name='remedios'
        options={{
          title: 'Remédios',
          tabBarActiveTintColor: colors.green,
          tabBarActiveBackgroundColor: colors.greenLight,
          tabBarAccessibilityLabel: 'Aba Remédios',
          tabBarIcon: ({ color, size }) => (
            <Pill color={color} size={size} strokeWidth={1.75} />
          ),
        }}
      />
    </Tabs>
  );
}
