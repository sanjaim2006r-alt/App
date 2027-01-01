import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Clapperboard, Sparkles } from 'lucide-react-native';
import { formatINR } from '../../data/mockCatalog';
import { Colors, FontFamily, Radii, Shadows } from '../../theme';
import type { OrderItem } from '../../types/social';
import { OrderStatusBadge } from './OrderStatusBadge';

interface OrderCardProps {
  order: OrderItem;
  onViewDetails: () => void;
  onCreateContent: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onViewDetails,
  onCreateContent,
}) => {
  const remainingReels = Math.max(0, order.maxReelsAllowed - order.reelsCreatedCount);
  const isDelivered = order.status === 'Delivered';

  return (
    <View style={[styles.card, Shadows.otpBox]}>
      <View style={styles.topRow}>
        <Text style={styles.orderId}>Order #{order.orderNumber}</Text>
        <OrderStatusBadge status={order.status} />
      </View>

      <View style={styles.productRow}>
        <Image source={order.productImage} style={styles.image} resizeMode="cover" />
        <View style={styles.meta}>
          <Text style={styles.name} numberOfLines={1}>
            {order.productName}
          </Text>
          <Text style={styles.subMeta}>
            {order.color} · {order.size} · {order.date}
          </Text>
          <Text style={styles.price}>{formatINR(order.price)}</Text>
        </View>
      </View>

      <Text style={styles.note}>{order.deliveryNote}</Text>

      {isDelivered ? (
        <View style={styles.quotaRow}>
          <Clapperboard size={14} color={Colors.coral} />
          <Text style={styles.quotaText}>
            Reel Quota:{' '}
            <Text style={styles.quotaBold}>
              {remainingReels}/{order.maxReelsAllowed} eligible Reels left
            </Text>
          </Text>
        </View>
      ) : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={onViewDetails}
          style={({ pressed }) => [styles.outlineBtn, pressed && { opacity: 0.78 }]}
        >
          <Text style={styles.outlineText}>View Details</Text>
        </Pressable>

        {isDelivered ? (
          <Pressable
            onPress={onCreateContent}
            disabled={remainingReels === 0}
            style={({ pressed }) => [
              styles.createBtn,
              remainingReels === 0 && styles.createBtnDisabled,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Sparkles size={14} color={Colors.white} />
            <Text style={styles.createText}>
              {remainingReels > 0 ? 'Create Content' : 'Quota Used'}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderId: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.secondaryText,
  },
  productRow: {
    flexDirection: 'row',
    gap: 12,
  },
  image: {
    width: 68,
    height: 78,
    borderRadius: 12,
    backgroundColor: Colors.peachSoft,
  },
  meta: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Colors.dark,
  },
  subMeta: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.secondaryText,
    marginTop: 3,
  },
  price: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16,
    color: Colors.dark,
    marginTop: 5,
  },
  note: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.bodyText,
    marginTop: 10,
  },
  quotaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 8,
  },
  quotaText: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.dark,
  },
  quotaBold: {
    fontFamily: FontFamily.bold,
    color: Colors.coral,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  outlineBtn: {
    flex: 1,
    height: 40,
    borderRadius: Radii.pill,
    borderWidth: 1.2,
    borderColor: '#E5D8D2',
    backgroundColor: Colors.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.8,
    color: Colors.dark,
  },
  createBtn: {
    flex: 1.2,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  createBtnDisabled: {
    backgroundColor: '#D6B6AF',
  },
  createText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.8,
    color: Colors.white,
  },
});
