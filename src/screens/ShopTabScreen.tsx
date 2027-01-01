import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ShoppingBag } from 'lucide-react-native';
import { BOTTOM_NAV_HEIGHT, BrandLogo, ProductCard, SearchBar } from '../components';
import { useAppState } from '../context/AppStateContext';
import { MOCK_PRODUCTS } from '../data/mockCatalog';
import { Colors, FontFamily, Radii } from '../theme';
import type { Product } from '../types/commerce';

const FILTER_TABS: Array<Product['category'] | 'All'> = [
  'All',
  'Sarees',
  'Kurtis',
  'Tops',
  'Women',
  'Men',
];

interface ShopTabScreenProps {
  initialCategory?: Product['category'] | 'All';
  onOpenProductDetail: (productId: string) => void;
}

export const ShopTabScreen: React.FC<ShopTabScreenProps> = ({
  initialCategory = 'All',
  onOpenProductDetail,
}) => {
  const insets = useSafeAreaInsets();
  const bottomSpacer = BOTTOM_NAV_HEIGHT + Math.max(insets.bottom, 6) + 22;
  const { wishlistIds, cartCount, toggleWishlist } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<Product['category'] | 'All'>(
    initialCategory,
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, selectedCategory]);

  // Pair items into clean 2-column rows
  const rows: Product[][] = [];
  for (let i = 0; i < filteredProducts.length; i += 2) {
    rows.push(filteredProducts.slice(i, i + 2));
  }

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomSpacer },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <BrandLogo variant="light" scale={0.78} showTagline={false} align="left" />
            <Pressable
              onPress={() =>
                Alert.alert(
                  'Shopping Bag',
                  `You have ${cartCount} item${cartCount === 1 ? '' : 's'} in your bag (demo preview).`,
                )
              }
              style={styles.bagBtn}
              accessibilityRole="button"
              accessibilityLabel={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag size={20} color={Colors.dark} strokeWidth={2} />
              <View style={styles.bagCountBadge}>
                <Text style={styles.bagCountText}>{cartCount}</Text>
              </View>
            </Pressable>
          </View>

          <Text style={styles.title}>Shop Curated Fashion</Text>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search sarees, kurtis, shirts..."
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {FILTER_TABS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Text style={styles.countLabel}>
            {filteredProducts.length} style{filteredProducts.length === 1 ? '' : 's'}
          </Text>

          <View style={styles.grid}>
            {rows.map((pair, idx) => (
              <View key={idx} style={styles.row}>
                {pair.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onPress={() => onOpenProductDetail(product.id)}
                    onToggleWishlist={() => toggleWishlist(product.id)}
                  />
                ))}
                {pair.length === 1 ? <View style={styles.spacer} /> : null}
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.ivory,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  bagBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EFE4DF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bagCountBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  bagCountText: {
    fontFamily: FontFamily.bold,
    fontSize: 9.5,
    color: Colors.white,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 22,
    color: Colors.dark,
    letterSpacing: -0.4,
    marginBottom: 12,
  },
  chipsRow: {
    gap: 8,
    paddingVertical: 14,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EBDED8',
  },
  chipActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  chipText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Colors.dark,
  },
  chipTextActive: {
    color: Colors.white,
    fontFamily: FontFamily.bold,
  },
  countLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginBottom: 10,
  },
  grid: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  spacer: {
    flex: 1,
  },
});
