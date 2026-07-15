import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest } from '../api/products';

const AuthContext = createContext(null);
const STORAGE_KEY = '@kampusmarket/user';
// Akun-akun yang didaftarkan lewat halaman "Daftar Akun" (simulasi, disimpan di memori/local storage).
const LOCAL_ACCOUNTS_KEY = '@kampusmarket/local_accounts';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  // Saat aplikasi dibuka, cek apakah ada sesi login tersimpan.
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setUser(JSON.parse(saved));
      } catch (e) {
        // Jika storage gagal dibaca, anggap saja belum login.
      } finally {
        setIsBootstrapping(false);
      }
    })();
  }, []);

  const login = async (username, password) => {
    // 1. Coba login lewat akun lokal (hasil "Daftar Akun") terlebih dahulu.
    const rawLocal = await AsyncStorage.getItem(LOCAL_ACCOUNTS_KEY);
    const localAccounts = rawLocal ? JSON.parse(rawLocal) : [];
    const localMatch = localAccounts.find(
      (acc) => acc.username === username && acc.password === password
    );

    if (localMatch) {
      const localUser = {
        id: `local-${localMatch.username}`,
        username: localMatch.username,
        firstName: localMatch.name,
        email: localMatch.email,
        image: 'https://dummyjson.com/icon/user/128',
      };
      setUser(localUser);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(localUser));
      return { ok: true };
    }

    // 2. Kalau tidak ada, coba login lewat API DummyJSON (akun bawaan, mis. emilys/emilyspass).
    try {
      const result = await loginRequest(username, password);
      const nextUser = {
        id: result.id,
        username: result.username,
        firstName: result.firstName,
        email: result.email,
        image: result.image,
      };
      setUser(nextUser);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message || 'Username atau password salah.' };
    }
  };

  const register = async ({ name, email, username, password }) => {
    const rawLocal = await AsyncStorage.getItem(LOCAL_ACCOUNTS_KEY);
    const localAccounts = rawLocal ? JSON.parse(rawLocal) : [];

    if (localAccounts.some((acc) => acc.username === username)) {
      return { ok: false, message: 'Username sudah terdaftar, gunakan username lain.' };
    }

    localAccounts.push({ name, email, username, password });
    await AsyncStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(localAccounts));
    return { ok: true };
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(
    () => ({ user, isLoggedIn: !!user, isBootstrapping, login, register, logout }),
    [user, isBootstrapping]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
