import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, FONT } from '../theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!username.trim()) nextErrors.username = 'Username wajib diisi.';
    if (!password) nextErrors.password = 'Password wajib diisi.';
    else if (password.length < 5) nextErrors.password = 'Password minimal 5 karakter.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleLogin = async () => {
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    const result = await login(username.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.message || 'Login gagal, silakan coba lagi.');
    }
    // Jika sukses, RootNavigator otomatis berpindah ke MainTabNavigator
    // karena state isLoggedIn di AuthContext berubah.
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://dummyjson.com/icon/kampusmarket/128' }}
            style={styles.logo}
          />
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>Marketplace jual-beli barang bekas mahasiswa</Text>
        </View>

        <InputField
          label="Username"
          placeholder="mis. emilys"
          value={username}
          onChangeText={setUsername}
          error={errors.username}
        />
        <InputField
          label="Password"
          placeholder="Masukkan password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <AppButton title="Masuk" onPress={handleLogin} loading={loading} />

        <Text style={styles.hint}>
          Coba akun demo DummyJSON: username "emilys", password "emilyspass".
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Belum punya akun? </Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            Daftar di sini
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT.size.xxl,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  subtitle: {
    fontSize: FONT.size.md,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  formError: {
    color: COLORS.danger,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  hint: {
    fontSize: FONT.size.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
  },
  footerText: {
    color: COLORS.textMuted,
  },
  link: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
