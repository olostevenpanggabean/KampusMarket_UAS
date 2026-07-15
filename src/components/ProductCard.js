import React from 'react';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, FONT } from '../theme';
// card
/**
 * Kartu produk dipakai berulang di Home (FlatList) dan bisa dipakai lagi
 * di halaman lain (mis. hasil pencarian) supaya tampilan selalu konsisten.
 * Menggunakan flexbox (flexBasis '48%') supaya otomatis menyesuaikan
 * jadi grid 2 kolom di berbagai ukuran layar HP.
 */
export default function ProductCard({ product, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: product.thumbnail || product.images?.[0] }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={12} color={COLORS.warning} />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexBasis: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: COLORS.background,
  },
  info: {
    padding: SPACING.sm,
  },
  title: {
    fontSize: FONT.size.md,
    fontWeight: '600',
    color: COLORS.text,
    minHeight: 36,
  },
  category: {
    fontSize: FONT.size.sm,
    color: COLORS.textMuted,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: FONT.size.lg,
    fontWeight: '700',
    color: COLORS.primary,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: FONT.size.sm,
    color: COLORS.textMuted,
    marginLeft: 2,
  },
});
