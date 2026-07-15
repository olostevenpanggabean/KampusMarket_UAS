import React from 'react';
import { View, Text, Image, StyleSheet, Alert } from 'react-native';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, FONT } from '../theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Keluar', 'Apakah Anda yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{user?.firstName || user?.username}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.card}>
        <InfoRow label="Username" value={user?.username} />
        <InfoRow label="Email" value={user?.email} />
      </View>

      <AppButton title="Keluar" variant="danger" onPress={handleLogout} style={{ marginTop: SPACING.lg }} />
    </View>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.border,
  },
  name: {
    fontSize: FONT.size.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  email: {
    fontSize: FONT.size.md,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SPACING.lg,
    padding: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: {
    color: COLORS.textMuted,
  },
  infoValue: {
    color: COLORS.text,
    fontWeight: '600',
  },
});
