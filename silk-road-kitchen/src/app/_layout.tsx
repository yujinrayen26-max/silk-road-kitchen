import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { StoreProvider } from '@/data/store';
import { colors } from '@/data/theme';

const icon = (e: string) => () => <Text style={{ fontSize: 22 }}>{e}</Text>;

export default function Layout() {
  return (
    <StoreProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.brand,
          tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
          tabBarStyle: { height: 76, paddingTop: 6, paddingBottom: 12 },
          headerStyle: { backgroundColor: colors.bg },
          headerTitleStyle: { fontSize: 20, fontWeight: '800' },
        }}>
        <Tabs.Screen name="index" options={{ title: 'Home', headerTitle: 'Silk Road Kitchen', tabBarIcon: icon('🏠') }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: icon('🍽️') }} />
        <Tabs.Screen name="bookings" options={{ title: 'My bookings', tabBarIcon: icon('📅') }} />
        <Tabs.Screen name="dish/[id]" options={{ href: null, title: 'Dish details' }} />
        <Tabs.Screen name="book" options={{ href: null, title: 'Book a table' }} />
        <Tabs.Screen name="preorder" options={{ href: null, title: 'Pre-order' }} />
        <Tabs.Screen name="confirmed" options={{ href: null, title: 'Booking confirmed' }} />
      </Tabs>
    </StoreProvider>
  );
}
