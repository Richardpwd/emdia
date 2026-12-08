import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { ActivityIndicator, View } from 'react-native';

import { EmDiaProvider } from '@/contexts/EmDiaContext';
import { colors } from '@/theme';

export default function RootLayout() {
  const [isFontLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  if (!isFontLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.green} />
      </View>
    );
  }

  return (
    <EmDiaProvider>
      <StatusBar style='dark' />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name='(tabs)' />
        <Stack.Screen
          name='novo-remedio'
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
      </Stack>
    </EmDiaProvider>
  );
}
