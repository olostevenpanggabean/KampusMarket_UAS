import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeStackNavigator from './HomeStackNavigator';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useCart } from '../context/CartContext';
import { COLORS } from '../theme';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: 'home',
  Keranjang: 'cart',
  Profil: 'person',
};

// Menu utama berbentuk tab di bawah layar. Hanya dirender ketika
// pengguna sudah login (lihat RootNavigator).
export default function MainTabNavigator() {
  const { count } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen
        name="Keranjang"
        component={CartScreen}
        options={{ headerShown: true, title: 'Keranjang', tabBarBadge: count > 0 ? count : undefined }}
      />
      <Tab.Screen name="Profil" component={ProfileScreen} options={{ headerShown: true }} />
    </Tab.Navigator>
  );
}
