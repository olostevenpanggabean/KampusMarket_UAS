import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT } from '../theme';
import AppButton from './AppButton';

/**
 * Komponen reusable untuk menampilkan status pengambilan data dari API:
 * loading, error (dengan tombol coba lagi), atau kosong.
 * Dipakai di Home, Detail Produk, dsb, supaya pesan status konsisten
 * dan aplikasi tidak pernah "diam saja" ketika gagal memuat data.
 */
export default function StatusView({ type = 'loading', message, onRetry }) {
  if (type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.text}>{message || 'Sedang memuat data...'}</Text>
      </View>
    );
  }

  if (type === 'error') {
    return (
      <View style={styles.container}>
        <Ionicons name="cloud-offline-outline" size={40} color={COLORS.danger} />
        <Text style={[styles.text, { color: COLORS.danger }]}>
          {message || 'Gagal memuat data. Periksa koneksi internet Anda.'}
        </Text>
        {onRetry ? (
          <AppButton title="Coba Lagi" onPress={onRetry} style={{ marginTop: SPACING.md }} />
        ) : null}
      </View>
    );
  }

  // type === 'empty'
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={40} color={COLORS.textMuted} />
      <Text style={styles.text}>{message || 'Tidak ada data yang ditemukan.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  text: {
    marginTop: SPACING.sm,
    fontSize: FONT.size.md,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
