import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Coins,
  Heart,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react-native';
import { formatINR } from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type { Product } from '../types/commerce';

interface ProductDetailsSheetProps {
  visible: boolean;
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product) => void;
  onViewFullProduct: (productId: string) => void;
}

/**
 * Quick-view ProductDetailsSheet bottom modal launched from Reels Shop icon or product card.
 */
export const ProductDetailsSheet: React.FC<ProductDetailsSheetProps> = ({
  visible,
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onViewFullProduct,
}) => {
  const insets = useSafeAreaInsets();
  const [selectedSize, setSelectedSize] = useState(0);
  const [addedNotice, setAddedNotice] = useState(false);

  if (!product) return null;

  const handleBagPress = () => {
    onAddToBag(product);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 1800);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.scrim} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />

          <View style={styles.topRow}>
            <Text style={styles.sheetHeading}>Featured Product</Text>
            <Pressable
              onPress={onClose}
              style={styles.closeBtn}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Close product details"
            >
              <X size={18} color={Colors.dark} strokeWidth={2.2} />
            </Pressable>
          </View>

          <View style={styles.productRow}>
            <Image source={product.image} style={styles.image} resizeMode="cover" />
            <View style={styles.meta}>
              <Text style={styles.brand}>{product.brand}</Text>
              <Text style={styles.name}>{product.name}</Text>
              <View style={styles.ratingRow}>
                <Star size={13} color="#F5A623" fill="#F5A623" />
                <Text style={styles.ratingText}>
                  {product.rating} ({product.reviewCount.toLocaleString('en-IN')})
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{formatINR(product.price)}</Text>
                <Text style={styles.mrp}>{formatINR(product.originalPrice)}</Text>
                <View style={styles.discountPill}>
                  <Text style={styles.discountText}>{product.discountLabel}</Text>
                </View>
              </View>
              <View style={styles.pointsRow}>
                <Coins size={13} color={Colors.earnIcon} />
                <Text style={styles.pointsText}>
                  Earn +{product.earnPoints} pts on this order
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.desc} numberOfLines={3}>
            {product.description}
          </Text>

          {/* Size pills */}
          <Text style={styles.sizeLabel}>Select Size</Text>
          <View style={styles.sizesRow}>
            {product.sizes.map((size, idx) => {
              const active = idx === selectedSize;
              return (
                <Pressable
                  key={size}
                  onPress={() => setSelectedSize(idx)}
                  style={[styles.sizeChip, active && styles.sizeChipActive]}
                >
                  <Text style={[styles.sizeText, active && styles.sizeTextActive]}>
                    {size}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={() => onToggleWishlist(product.id)}
              style={styles.wishBtn}
              accessibilityRole="button"
              accessibilityLabel={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                size={22}
                color={isWishlisted ? Colors.coral : Colors.dark}
                fill={isWishlisted ? Colors.coral : 'transparent'}
              />
            </Pressable>

            <Pressable
              onPress={handleBagPress}
              style={({ pressed }) => [styles.bagBtn, pressed && { opacity: 0.85 }]}
            >
              <ShoppingBag size={18} color={Colors.coral} strokeWidth={2.2} />
              <Text style={styles.bagBtnText}>
                {addedNotice ? 'Added!' : 'Add to Bag'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                onClose();
                onViewFullProduct(product.id);
              }}
              style={({ pressed }) => [styles.fullBtn, pressed && { opacity: 0.88 }]}
            >
              <Text style={styles.fullBtnText}>View Details</Text>
              <ArrowRight size={16} color={Colors.white} strokeWidth={2.4} />
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18, 12, 10, 0.5)',
  },
  sheet: {
    backgroundColor: Colors.ivory,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4.5,
    borderRadius: 99,
    backgroundColor: Colors.divider,
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetHeading: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
  },
  image: {
    width: 96,
    height: 112,
    borderRadius: 16,
    backgroundColor: Colors.peachSoft,
  },
  meta: {
    flex: 1,
    justifyContent: 'center',
  },
  brand: {
    fontFamily: FontFamily.bold,
    fontSize: 11,
    color: Colors.coral,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  name: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16,
    color: Colors.dark,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.secondaryText,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Colors.dark,
  },
  mrp: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
  discountPill: {
    backgroundColor: Colors.peach,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  discountText: {
    fontFamily: FontFamily.bold,
    fontSize: 10.5,
    color: Colors.coral,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  pointsText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11.5,
    color: '#A56A00',
  },
  desc: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.bodyText,
    marginBottom: 14,
  },
  sizeLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.dark,
    marginBottom: 8,
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  sizeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.divider,
    backgroundColor: Colors.white,
  },
  sizeChipActive: {
    borderColor: Colors.coral,
    backgroundColor: Colors.peachSoft,
  },
  sizeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  sizeTextActive: {
    color: Colors.coral,
    fontFamily: FontFamily.bold,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  wishBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1.2,
    borderColor: Colors.coralBorderLight,
  },
  bagBtnText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.coral,
  },
  fullBtn: {
    flex: 1.15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
  },
  fullBtnText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.white,
  },
});
