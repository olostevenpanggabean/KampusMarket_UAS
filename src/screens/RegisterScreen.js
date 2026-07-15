import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, FONT } from '../theme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const setField = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Nama lengkap wajib diisi.';
    if (!form.email.trim()) nextErrors.email = 'Email wajib diisi.';
    else if (!EMAIL_REGEX.test(form.email.trim())) nextErrors.email = 'Format email tidak valid.';

    if (!form.username.trim()) nextErrors.username = 'Username wajib diisi.';

    if (!form.password) nextErrors.password = 'Password wajib diisi.';
    else if (form.password.length < 6) nextErrors.password = 'Password minimal 6 karakter.';

    if (form.confirm !== form.password) nextErrors.confirm = 'Konfirmasi password tidak cocok.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleRegister = async () => {
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    const result = await register({
      name: form.name.trim(),
      email: form.email.trim(),
      username: form.username.trim(),
      password: form.password,
    });
    setLoading(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    Alert.alert('Berhasil', 'Akun berhasil dibuat. Silakan login.', [
      { text: 'OK', onPress: () => navigation.navigate('Login') },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Daftar Akun</Text>
        <Text style={styles.subtitle}>Buat akun untuk mulai jual-beli di KampusMarket</Text>

        <InputField
          label="Nama Lengkap"
          placeholder="mis. Siti Aminah"
          value={form.name}
          onChangeText={setField('name')}
          autoCapitalize="words"
          error={errors.name}
        />
        <InputField
          label="Email"
          placeholder="nama@email.com"
          value={form.email}
          onChangeText={setField('email')}
          keyboardType="email-address"
          error={errors.email}
        />
        <InputField
          label="Username"
          placeholder="Username untuk login"
          value={form.username}
          onChangeText={setField('username')}
          error={errors.username}
        />
        <InputField
          label="Password"
          placeholder="Minimal 6 karakter"
          value={form.password}
          onChangeText={setField('password')}
          secureTextEntry
          error={errors.password}
        />
        <InputField
          label="Konfirmasi Password"
          placeholder="Ulangi password"
          value={form.confirm}
          onChangeText={setField('confirm')}
          secureTextEntry
          error={errors.confirm}
        />

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <AppButton title="Daftar" onPress={handleRegister} loading={loading} />

        <AppButton
          title="Sudah punya akun? Login"
          variant="outline"
          onPress={() => navigation.navigate('Login')}
          style={{ marginTop: SPACING.md }}
        />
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
  title: {
    fontSize: FONT.size.xxl,
    fontWeight: '700',
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT.size.md,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  formError: {
    color: COLORS.danger,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
});
