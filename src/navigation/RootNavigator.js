import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import StatusView from '../components/StatusView';
import { useAuth } from '../context/AuthContext';

// Ini adalah "gate" yang memaksa pengguna login dahulu sebelum bisa
// mengakses menu utama (tab Home/Keranjang/Profil).
export default function RootNavigator() {
  const { isLoggedIn, isBootstrapping } = useAuth();

  if (isBootstrapping) {
    return <StatusView type="loading" message="Menyiapkan aplikasi..." />;
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
