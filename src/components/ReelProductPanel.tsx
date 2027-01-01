import React, { useEffect } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ArrowRight, ShoppingBag } from 'lucide-react-native';
import { formatINR } from '../data/mockCatalog';
import { Colors, FontFamily, Radii } from '../theme';
import type { Product } from '../types/commerce';

interface ReelProductPanelProps {
  product: Product;
  isActive: boolean;
  onPressViewProduct: () => void;
  onPressCard: () => void;
}

/**
 * Bottom floating white product shopping panel positioned immediately above
 * the 5-item bottom navigation bar, visually separated from creator caption & video.
 */
export const ReelProductPanel: React.FC<ReelProductPanelProps> = ({
  product,
  isActive,
  onPressViewProduct,
  onPressCard,
}) => {
  const slideY = useSharedValue(22);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isActive) {
      slideY.value = 20;
      opacity.value = 0;
      slideY.value = withTiming(0, { duration: 360, easing: Easing.out(Easing.cubic) });
      opacity.value = withTiming(1, { duration: 320, easing: Easing.out(Easing.quad) });
    }
  }, [isActive, opacity, product.id, slideY]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: slideY.value }],
  }));

  return (
    <Animated.View style={[styles.panel, animStyle]}>
      <Pressable
        onPress={onPressCard}
        style={styles.leftArea}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ${formatINR(product.price)}. Tap for quick details`}
      >
        <Image source={product.image} style={styles.thumb} resizeMode="cover" />
        <View style={styles.details}>
          <View style={styles.titleRow}>
            <ShoppingBag size={13} color={Colors.coral} strokeWidth={2.3} />
            <Text style={styles.name} numberOfLines={2}>
              {product.name}
            </Text>
          </View>
          <Text style={styles.price}>{formatINR(product.price)}</Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onPressViewProduct}
        style={({ pressed }) => [styles.ctaBtn, pressed && styles.ctaPressed]}
        accessibilityRole="button"
        accessibilityLabel={`View product ${product.name}`}
      >
        <Text style={styles.ctaText}>View Product</Text>
        <ArrowRight size={12.5} color={Colors.white} strokeWidth={2.6} />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 18,
    padding: 9,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    ...Platform.select({
      ios: {
        shadowColor: '#120806',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.22,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
      default: {},
    }),
  },
  leftArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.peachSoft,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: 12.2,
    lineHeight: 15.5,
    color: Colors.dark,
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 14.5,
    color: Colors.dark,
    marginTop: 2,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.coral,
    paddingHorizontal: 11,
    paddingVertical: 9.5,
    borderRadius: Radii.pill,
  },
  ctaPressed: {
    backgroundColor: Colors.coralPressed,
  },
  ctaText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.6,
    color: Colors.white,
  },
});
