import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import { useCart } from '../context/CartContext';
import { COLORS, SPACING, FONT, RADIUS } from '../theme';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    Alert.alert('Berhasil', `${product.title} ditambahkan ke Keranjang.`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: SPACING.xl }}>
      <Image
        source={{ uri: product.thumbnail || product.images?.[0] }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={16} color={COLORS.warning} />
            <Text style={styles.ratingText}>{product.rating} • Stok: {product.stock}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        {product.brand ? (
          <>
            <Text style={styles.sectionTitle}>Brand</Text>
            <Text style={styles.description}>{product.brand}</Text>
          </>
        ) : null}

        <AppButton
          title={added ? 'Ditambahkan ✓' : 'Tambah ke Keranjang'}
          onPress={handleAddToCart}
          style={{ marginTop: SPACING.lg }}
        />
        <AppButton
          title="Kembali ke Katalog"
          variant="outline"
          onPress={() => navigation.goBack()}
          style={{ marginTop: SPACING.sm }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: COLORS.border,
  },
  body: {
    padding: SPACING.lg,
  },
  category: {
    fontSize: FONT.size.sm,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: FONT.size.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  price: {
    fontSize: FONT.size.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: SPACING.xs,
    color: COLORS.textMuted,
    fontSize: FONT.size.sm,
  },
  sectionTitle: {
    fontSize: FONT.size.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: FONT.size.md,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
});
