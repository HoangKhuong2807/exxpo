import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

let LinearGradient: any;
try {
  // optional dependency
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  LinearGradient = require('expo-linear-gradient').LinearGradient;
} catch (e) {
  LinearGradient = null;
}

function FloatingTabBarBackground({ color }: { color: string }) {
  if (LinearGradient) {
    return (
      <LinearGradient colors={[ '#8A6CFF', '#FF6B9A' ]} start={[0,0]} end={[1,1]} style={styles.floating} />
    );
  }
  return <View style={[styles.floating, { backgroundColor: color }]} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const tint = Colors[colorScheme].tint;
  const bg = colorScheme === 'light' ? '#FFFFFF' : '#0B1220';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarShowLabel: true,
        tabBarActiveTintColor: tint,
        tabBarStyle: {
          position: 'absolute',
          left: 20,
          right: 20,
          bottom: 18,
          height: 64,
          borderRadius: 20,
          elevation: 6,
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowOffset: { width: 0, height: 6 },
          shadowRadius: 10,
          backgroundColor: 'transparent',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }: { color?: string }) => <IconSymbol size={26} name="house.fill" color={color ?? tint} />,
          tabBarBackground: () => <FloatingTabBarBackground color={bg} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }: { color?: string }) => <IconSymbol size={26} name="paperplane.fill" color={color ?? tint} />,
          tabBarBackground: () => <FloatingTabBarBackground color={bg} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floating: {
    flex: 1,
    marginHorizontal: 0,
    borderRadius: 20,
    opacity: 0.98,
  },
});
