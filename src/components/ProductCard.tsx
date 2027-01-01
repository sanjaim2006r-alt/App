import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { Heart, Star } from 'lucide-react-native';
import { formatINR } from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Shadows } from '../theme';
import type { Product } from '../types/commerce';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onPress: () => void;
  onToggleWishlist: () => void;
  width?: number;
  style?: ViewStyle;
}

/**
 * Reusable editorial fashion product card with wishlist toggle, price, and discount badge.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onPress,
  onToggleWishlist,
  width,
  style,
}) => {
  const heartScale = useSharedValue(1);

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handleHeartPress = () => {
    heartScale.value = withSequence(
      withSpring(1.3, { damping: 10, stiffness: 360 }),
      withSpring(1, { damping: 14, stiffness: 280 }),
    );
    onToggleWishlist();
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        Shadows.otpBox,
        width ? { width } : styles.flexCard,
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatINR(product.price)}`}
    >
      <View style={styles.imageWrap}>
        <Image source={product.image} style={styles.image} resizeMode="cover" />

        <Pressable
          onPress={handleHeartPress}
          style={styles.heartBtn}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={
            isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
          }
          accessibilityState={{ selected: isWishlisted }}
        >
          <Animated.View style={heartAnimatedStyle}>
            <Heart
              size={15}
              color={isWishlisted ? Colors.coral : Colors.dark}
              fill={isWishlisted ? Colors.coral : 'transparent'}
              strokeWidth={2.2}
            />
          </Animated.View>
        </Pressable>

        <View style={styles.ratingPill}>
          <Star size={10} color="#F5A623" fill="#F5A623" />
          <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.brand} numberOfLines={1}>
          {product.brand}
        </Text>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatINR(product.price)}</Text>
          <Text style={styles.originalPrice}>{formatINR(product.originalPrice)}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  flexCard: {
    flex: 1,
  },
  pressed: {
    opacity: 0.9,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 0.92,
    backgroundColor: Colors.peachSoft,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingPill: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(23, 23, 23, 0.68)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  ratingText: {
    fontFamily: FontFamily.bold,
    fontSize: 10.5,
    color: Colors.white,
  },
  info: {
    padding: 10,
  },
  brand: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.5,
    color: Colors.secondaryText,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  name: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.dark,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 14,
    color: Colors.dark,
  },
  originalPrice: {
    fontFamily: FontFamily.medium,
    fontSize: 11.5,
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
});
