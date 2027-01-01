import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FontFamily, Radii } from '../../theme';
import type { OrderStatus } from '../../types/social';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const STATUS_STYLE: Record<OrderStatus, { bg: string; color: string }> = {
  Processing: { bg: '#FFF4E0', color: '#C67B00' },
  Shipped: { bg: '#EAF3FF', color: '#1F6ED4' },
  Delivered: { bg: '#E8F7EE', color: '#168B47' },
  Cancelled: { bg: '#FEF3F2', color: '#D92D20' },
  Returned: { bg: '#F2ECFE', color: '#6E3AFF' },
};

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status }) => {
  const s = STATUS_STYLE[status];
  return (
    <View style={[styles.badge, { backgroundColor: s.bg }]}>
      <Text style={[styles.label, { color: s.color }]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  label: {
    fontFamily: FontFamily.bold,
    fontSize: 11,
  },
});
