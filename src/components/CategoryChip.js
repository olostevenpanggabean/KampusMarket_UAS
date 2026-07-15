import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING, FONT } from '../theme';

/** Chip filter kategori, dipakai berulang dalam FlatList horizontal di Home. */
export default function CategoryChip({ label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: active ? COLORS.primary : COLORS.surface, borderColor: COLORS.border },
      ]}
    >
      <Text style={[styles.label, { color: active ? '#fff' : COLORS.text }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginRight: SPACING.sm,
  },
  label: {
    fontSize: FONT.size.sm,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
