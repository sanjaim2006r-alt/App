import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Colors, FontFamily, Radii } from '../../theme';
import type { OrderStatus } from '../../types/social';

export type OrderTabFilter = 'All Orders' | OrderStatus;

const ORDER_TABS: OrderTabFilter[] = [
  'All Orders',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Returned',
];

interface OrderTabsProps {
  active: OrderTabFilter;
  onSelect: (tab: OrderTabFilter) => void;
}

export const OrderTabs: React.FC<OrderTabsProps> = ({ active, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {ORDER_TABS.map((tab) => {
        const isSelected = tab === active;
        return (
          <Pressable
            key={tab}
            onPress={() => onSelect(tab)}
            style={[styles.chip, isSelected && styles.chipActive]}
          >
            <Text style={[styles.text, isSelected && styles.textActive]}>
              {tab}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#ECDFD9',
  },
  chipActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  text: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  textActive: {
    fontFamily: FontFamily.bold,
    color: Colors.white,
  },
});
