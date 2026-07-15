import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();

// Home perlu jadi stack tersendiri (bukan langsung tab) supaya dari
// Katalog Produk (Home) bisa masuk ke Detail Produk lalu kembali lagi,
// sementara tab bar tetap di bawah.
export default function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="Katalog" component={HomeScreen} options={{ title: 'KampusMarket' }} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detail Produk' }}
      />
    </Stack.Navigator>
  );
}
