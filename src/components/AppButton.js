import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, RADIUS, SPACING, FONT } from '../theme';

/**
 * Tombol serbaguna dipakai di Login, Register, Detail Produk, dsb.
 * variant: 'primary' | 'outline' | 'danger'
 */
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}) {
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';

  const backgroundColor = isOutline
    ? 'transparent'
    : isDanger
    ? COLORS.danger
    : COLORS.primary;

  const textColor = isOutline ? COLORS.primary : '#fff';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          borderWidth: isOutline ? 1.5 : 0,
          borderColor: COLORS.primary,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: SPACING.md - 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    fontSize: FONT.size.lg,
    fontWeight: '600',
  },
});
