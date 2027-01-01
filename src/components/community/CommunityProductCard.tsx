import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ShoppingCart } from 'lucide-react-native';
import { formatINR } from '../../data/mockCatalog';
import { Colors, FontFamily, Radii } from '../../theme';

interface CommunityProductCardProps {
  name: string;
  image: ImageSourcePropType;
  price: number;
  originalPrice: number;
  discountLabel: string;
  onPressBuyNow: () => void;
}

export const CommunityProductCard: React.FC<CommunityProductCardProps> = ({
  name,
  image,
  price,
  originalPrice,
  discountLabel,
  onPressBuyNow,
}) => {
  return (
    <Pressable
      onPress={onPressBuyNow}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Buy ${name} for ${formatINR(price)}`}
    >
      <Image source={image} style={styles.thumb} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatINR(price)}</Text>
          <Text style={styles.mrp}>{formatINR(originalPrice)}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountLabel}</Text>
          </View>
        </View>
      </View>
      <Pressable
        onPress={onPressBuyNow}
        style={({ pressed }) => [styles.buyBtn, pressed && { backgroundColor: Colors.coralPressed }]}
      >
        <ShoppingCart size={14} color={Colors.white} strokeWidth={2.4} />
        <Text style={styles.buyText}>Buy Now</Text>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF1EC',
    borderRadius: Radii.md,
    padding: 8,
    marginTop: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: '#FCE0D6',
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: Colors.peach,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: FontFamily.bold,
    fontSize: 12.8,
    color: Colors.dark,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
    flexWrap: 'wrap',
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 14.5,
    color: Colors.dark,
  },
  mrp: {
    fontFamily: FontFamily.medium,
    fontSize: 11.5,
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#22A45D',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: Radii.pill,
  },
  discountText: {
    fontFamily: FontFamily.bold,
    fontSize: 9.5,
    color: Colors.white,
  },
  buyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.coral,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  buyText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.white,
  },
});
