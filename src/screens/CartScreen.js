import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import StatusView from '../components/StatusView';
import { useCart } from '../context/CartContext';
import { COLORS, SPACING, FONT, RADIUS } from '../theme';

export default function CartScreen() {
  const { items, removeFromCart, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return <StatusView type="empty" message="Keranjang Anda masih kosong. Yuk cari barang bekas incaranmu!" />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        contentContainerStyle={{ padding: SPACING.md }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image
              source={{ uri: item.product.thumbnail }}
              style={styles.thumb}
            />
            <View style={{ flex: 1, marginLeft: SPACING.md }}>
              <Text style={styles.title} numberOfLines={2}>{item.product.title}</Text>
              <Text style={styles.price}>${item.product.price} x {item.qty}</Text>
            </View>
            <Ionicons
              name="trash-outline"
              size={22}
              color={COLORS.danger}
              onPress={() => removeFromCart(item.product.id)}
            />
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
        </View>
        <AppButton title="Kosongkan Keranjang" variant="outline" onPress={clearCart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: FONT.size.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  price: {
    fontSize: FONT.size.sm,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  totalLabel: {
    fontSize: FONT.size.lg,
    color: COLORS.textMuted,
  },
  totalValue: {
    fontSize: FONT.size.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
