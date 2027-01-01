import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { OrderCard } from '../components/orders/OrderCard';
import { OrderTabFilter, OrderTabs } from '../components/orders/OrderTabs';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { formatINR } from '../data/mockCatalog';
import { Colors, FontFamily } from '../theme';
import type { MyOrdersScreenProps } from '../types/navigation';

export const MyOrdersScreen: React.FC<MyOrdersScreenProps> = ({ navigation }) => {
  const { orders } = useAppState();
  const [filter, setFilter] = useState<OrderTabFilter>('All Orders');

  const filteredOrders = useMemo(() => {
    if (filter === 'All Orders') return orders;
    return orders.filter((o) => o.status === filter);
  }, [filter, orders]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.padX}>
          <SettingsHeader title="My Orders" onBack={() => navigation.goBack()} />
          <View style={styles.tabsWrap}>
            <OrderTabs active={filter} onSelect={setFilter} />
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {filteredOrders.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No {filter.toLowerCase()} orders found.</Text>
            </View>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetails={() =>
                  Alert.alert(
                    `Order #${order.orderNumber}`,
                    `${order.productName}\nPrice: ${formatINR(order.price)}\nStatus: ${order.status}\n${order.deliveryNote}`,
                    [
                      {
                        text: 'View Product',
                        onPress: () =>
                          navigation.navigate('ProductDetail', {
                            productId: order.productId,
                          }),
                      },
                      { text: 'Close', style: 'cancel' },
                    ],
                  )
                }
                onCreateContent={() =>
                  navigation.navigate('CreatePost', {
                    preselectedOrderId: order.id,
                    preselectedProductId: order.productId,
                  })
                }
              />
            ))
          )}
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
  padX: {
    paddingHorizontal: 16,
  },
  tabsWrap: {
    marginTop: 4,
    marginBottom: 8,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 28,
    gap: 12,
  },
  emptyBox: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.secondaryText,
  },
});
