import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Coins,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react-native';
import { useAppState } from '../context/AppStateContext';
import { formatINR, MOCK_PRODUCTS } from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Shadows } from '../theme';
import type { ProductDetailScreenProps } from '../types/navigation';

/**
 * Full Product Detail Screen opened from Home product cards or Reels View Product button.
 */
export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const product =
    MOCK_PRODUCTS.find((p) => p.id === route.params.productId) ?? MOCK_PRODUCTS[0];

  const { wishlistIds, cartCount, toggleWishlist, addToCart } = useAppState();
  const isWishlisted = wishlistIds.includes(product.id);
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [addedToBag, setAddedToBag] = useState(false);

  const handleAddToBag = () => {
    addToCart(product.earnPoints);
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 1800);
  };

  const handleBuyNow = () => {
    Alert.alert(
      'Demo Checkout',
      `${product.name} (${formatINR(product.price)}) is ready for checkout. Real payment processing is disabled in this frontend preview.`,
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* Hero Product Photo */}
        <View style={[styles.heroWrap, { width, height: Math.round(width * 1.08) }]}>
          <Image source={product.image} style={styles.heroImage} resizeMode="cover" />

          <SafeAreaView style={styles.heroOverlay} edges={['top']}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.iconCircle}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <ArrowLeft size={22} color={Colors.dark} strokeWidth={2.2} />
            </Pressable>

            <View style={styles.topRightIcons}>
              <Pressable
                onPress={() => toggleWishlist(product.id)}
                style={styles.iconCircle}
                accessibilityRole="button"
                accessibilityLabel="Toggle wishlist"
              >
                <Heart
                  size={20}
                  color={isWishlisted ? Colors.coral : Colors.dark}
                  fill={isWishlisted ? Colors.coral : 'transparent'}
                />
              </Pressable>
              <View style={styles.iconCircle}>
                <ShoppingBag size={19} color={Colors.dark} />
                <View style={styles.bagBadge}>
                  <Text style={styles.bagBadgeText}>{cartCount}</Text>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </View>

        {/* Product Details Body */}
        <View style={styles.body}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>{product.brand}</Text>
            <View style={styles.ratingBadge}>
              <Star size={12} color="#F5A623" fill="#F5A623" />
              <Text style={styles.ratingText}>
                {product.rating} · {product.reviewCount.toLocaleString('en-IN')} reviews
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatINR(product.price)}</Text>
            <Text style={styles.mrp}>{formatINR(product.originalPrice)}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discountLabel}</Text>
            </View>
          </View>

          <View style={styles.pointsCard}>
            <Coins size={18} color="#E69500" />
            <Text style={styles.pointsText}>
              Earn <Text style={styles.pointsBold}>+{product.earnPoints} DROPLINE pts</Text> on
              this purchase
            </Text>
          </View>

          {/* Colors */}
          <Text style={styles.sectionHeading}>Color</Text>
          <View style={styles.chipsWrap}>
            {product.colors.map((color, idx) => {
              const active = idx === selectedColor;
              return (
                <Pressable
                  key={color}
                  onPress={() => setSelectedColor(idx)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {color}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Sizes */}
          <Text style={styles.sectionHeading}>Size</Text>
          <View style={styles.chipsWrap}>
            {product.sizes.map((size, idx) => {
              const active = idx === selectedSize;
              return (
                <Pressable
                  key={size}
                  onPress={() => setSelectedSize(idx)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {size}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Description */}
          <Text style={styles.sectionHeading}>Product Details</Text>
          <Text style={styles.desc}>{product.description}</Text>
          <Text style={styles.fabricLine}>
            Fabric: <Text style={styles.fabricVal}>{product.fabric}</Text>
          </Text>

          {/* Trust notes */}
          <View style={styles.trustRow}>
            <View style={styles.trustItem}>
              <Truck size={18} color={Colors.coral} />
              <Text style={styles.trustText}>Free Delivery</Text>
            </View>
            <View style={styles.trustItem}>
              <ShieldCheck size={18} color={Colors.coral} />
              <Text style={styles.trustText}>7-Day Easy Return</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Buy Bar */}
      <View
        style={[
          styles.bottomBar,
          Shadows.card,
          { paddingBottom: Math.max(insets.bottom, 14) },
        ]}
      >
        <Pressable
          onPress={handleAddToBag}
          style={({ pressed }) => [styles.bagActionBtn, pressed && { opacity: 0.85 }]}
        >
          <ShoppingBag size={18} color={Colors.coral} strokeWidth={2.2} />
          <Text style={styles.bagActionText}>
            {addedToBag ? 'Added!' : 'Add to Bag'}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleBuyNow}
          style={({ pressed }) => [styles.buyBtn, pressed && { opacity: 0.88 }]}
        >
          <Text style={styles.buyBtnText}>Buy Now · {formatINR(product.price)}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.ivory,
  },
  heroWrap: {
    position: 'relative',
    backgroundColor: Colors.peachSoft,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
  },
  topRightIcons: {
    flexDirection: 'row',
    gap: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bagBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagBadgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 9.5,
    color: Colors.white,
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 18,
    backgroundColor: Colors.ivory,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    marginTop: -22,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Colors.coral,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.white,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#EFE4DF',
  },
  ratingText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11.5,
    color: Colors.dark,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.dark,
    marginTop: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 24,
    color: Colors.dark,
  },
  mrp: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: Colors.peach,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  discountText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.5,
    color: Colors.coral,
  },
  pointsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF3DF',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: Radii.md,
    marginTop: 14,
  },
  pointsText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: '#7A4E00',
  },
  pointsBold: {
    fontFamily: FontFamily.extraBold,
  },
  sectionHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Colors.dark,
    marginTop: 18,
    marginBottom: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  chipActive: {
    backgroundColor: Colors.peachSoft,
    borderColor: Colors.coral,
    borderWidth: 1.4,
  },
  chipText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Colors.dark,
  },
  chipTextActive: {
    color: Colors.coral,
    fontFamily: FontFamily.bold,
  },
  desc: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.bodyText,
  },
  fabricLine: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.secondaryText,
    marginTop: 8,
  },
  fabricVal: {
    fontFamily: FontFamily.bold,
    color: Colors.dark,
  },
  trustRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
  trustItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.peachSoft,
    paddingVertical: 11,
    borderRadius: Radii.md,
  },
  trustText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#EFE4DF',
  },
  bagActionBtn: {
    flex: 1,
    height: 50,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1.2,
    borderColor: Colors.coralBorderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  bagActionText: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.coral,
  },
  buyBtn: {
    flex: 1.4,
    height: 50,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtnText: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Colors.white,
  },
});
