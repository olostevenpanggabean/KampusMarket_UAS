import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import StatusView from '../components/StatusView';
import { fetchProducts, fetchCategories } from '../api/products';
import { COLORS, SPACING, FONT, RADIUS } from '../theme';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const loadData = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetchProducts({ limit: 100 }),
        fetchCategories(),
      ]);
      setProducts(productsRes.products || []);
      // DummyJSON categories endpoint returns objects { slug, name, url } on newer versions.
      const normalizedCategories = (categoriesRes || []).map((c) =>
        typeof c === 'string' ? c : c.slug || c.name
      );
      setCategories(normalizedCategories);
      setStatus('success');
    } catch (error) {
      setErrorMessage(error.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Debounce pencarian supaya FlatList tidak di-filter di setiap ketukan huruf,
  // sehingga aplikasi tetap responsif meski daftar produk banyak.
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedTerm(searchTerm.trim().toLowerCase()), 300);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch =
        !debouncedTerm ||
        p.title.toLowerCase().includes(debouncedTerm) ||
        p.description?.toLowerCase().includes(debouncedTerm);
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, debouncedTerm]);

  const chipData = useMemo(() => ['all', ...categories], [categories]);

  if (status === 'loading') {
    return <StatusView type="loading" message="Sedang memuat produk..." />;
  }

  if (status === 'error') {
    return <StatusView type="error" message={errorMessage} onRetry={loadData} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang bekas..."
          placeholderTextColor={COLORS.textMuted}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      <FlatList
        data={chipData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.chipList}
        renderItem={({ item }) => (
          <CategoryChip
            label={item === 'all' ? 'Semua' : item}
            active={activeCategory === item}
            onPress={() => setActiveCategory(item)}
          />
        )}
        style={styles.chipRow}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        )}
        ListEmptyComponent={
          <StatusView type="empty" message="Produk tidak ditemukan. Coba kata kunci lain." />
        }
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.sm + 4,
    marginLeft: SPACING.sm,
    fontSize: FONT.size.md,
    color: COLORS.text,
  },
  chipRow: {
    flexGrow: 0,
    marginBottom: SPACING.sm,
  },
  chipList: {
    paddingVertical: SPACING.xs,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
