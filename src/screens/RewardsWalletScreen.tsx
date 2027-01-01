import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Clapperboard, Coins, Copy, Gift, TicketPercent } from 'lucide-react-native';
import { ProductCard } from '../components';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { formatINR, MOCK_PRODUCTS } from '../data/mockCatalog';
import { MOCK_COUPONS } from '../data/mockSocial';
import { Colors, FontFamily, Radii } from '../theme';
import type { RewardsWalletScreenProps, WalletTabName } from '../types/navigation';

const TABS: WalletTabName[] = ['Wishlist', 'Points', 'Rewards', 'Coupons'];

/**
 * Combined destination for Profile shortcuts (Wishlist, My Points, Rewards, Coupons).
 * Strictly separates non-cash Shopping Points (Posts) from Creator Commission (Reels).
 */
export const RewardsWalletScreen: React.FC<RewardsWalletScreenProps> = ({
  navigation,
  route,
}) => {
  const [activeTab, setActiveTab] = useState<WalletTabName>(
    route.params?.initialTab ?? 'Points',
  );
  const { rewards, wishlistIds, toggleWishlist } = useAppState();
  const wishlisted = MOCK_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.padX}>
          <SettingsHeader
            title={
              activeTab === 'Points'
                ? 'My Points'
                : activeTab === 'Rewards'
                  ? 'Rewards Overview'
                  : activeTab
            }
            onBack={() => navigation.goBack()}
          />

          <View style={styles.tabRow}>
            {TABS.map((t) => {
              const active = activeTab === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setActiveTab(t)}
                  style={[styles.tabPill, active && styles.tabPillActive]}
                >
                  <Text style={[styles.tabText, active && { color: Colors.white }]}>
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {activeTab === 'Wishlist' ? (
            wishlisted.length === 0 ? (
              <Text style={styles.emptyText}>
                Your wishlist is empty. Tap the heart icon on any product to save it!
              </Text>
            ) : (
              <View style={styles.grid}>
                {wishlisted.map((product) => (
                  <View key={product.id} style={styles.gridItem}>
                    <ProductCard
                      product={product}
                      isWishlisted
                      onPress={() =>
                        navigation.navigate('ProductDetail', { productId: product.id })
                      }
                      onToggleWishlist={() => toggleWishlist(product.id)}
                    />
                  </View>
                ))}
              </View>
            )
          ) : null}

          {activeTab === 'Points' || activeTab === 'Rewards' ? (
            <View style={styles.cardsStack}>
              {/* Stream 1: Shopping Points (Non-cash store rewards from Posts & Orders) */}
              <View style={styles.pointsCard}>
                <View style={styles.streamHeader}>
                  <View style={[styles.iconTile, { backgroundColor: '#FFF3DF' }]}>
                    <Coins size={22} color="#F5A623" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.streamTitle}>Shopping Points (Posts)</Text>
                    <Text style={styles.streamTag}>
                      Non-cash store rewards · Redeem on orders
                    </Text>
                  </View>
                </View>

                <View style={styles.metricsRow}>
                  <View style={styles.metricBox}>
                    <Text style={styles.metricValue}>
                      {rewards.shoppingPointsApproved.toLocaleString('en-IN')} pts
                    </Text>
                    <Text style={styles.metricLabel}>Approved Points</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.metricBox}>
                    <Text style={[styles.metricValue, { color: '#C67B00' }]}>
                      {rewards.shoppingPointsPending.toLocaleString('en-IN')} pts
                    </Text>
                    <Text style={styles.metricLabel}>Pending Points</Text>
                  </View>
                </View>
              </View>

              {/* Stream 2: Creator Commission (Reels sales — strictly separate from points!) */}
              <View style={styles.commissionCard}>
                <View style={styles.streamHeader}>
                  <View style={[styles.iconTile, { backgroundColor: Colors.peachSoft }]}>
                    <Clapperboard size={22} color={Colors.coral} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.streamTitle}>Creator Commission (Reels)</Text>
                    <Text style={styles.streamTag}>
                      Product-linked Reel sales · Separate from points
                    </Text>
                  </View>
                </View>

                <View style={styles.metricsRow}>
                  <View style={styles.metricBox}>
                    <Text style={styles.metricValue}>
                      {rewards.productLinkedSalesCount}
                    </Text>
                    <Text style={styles.metricLabel}>Linked Sales</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.metricBox}>
                    <Text style={styles.metricValue}>
                      {formatINR(rewards.creatorCommissionApproved)}
                    </Text>
                    <Text style={styles.metricLabel}>Approved</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.metricBox}>
                    <Text style={[styles.metricValue, { color: Colors.coral }]}>
                      {formatINR(rewards.creatorCommissionPending)}
                    </Text>
                    <Text style={styles.metricLabel}>Pending</Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoNote}>
                <Gift size={16} color={Colors.coral} />
                <Text style={styles.infoNoteText}>
                  Demo Preview: Shopping points and creator commissions are shown
                  separately and are simulated with mock data only. No real payouts
                  or transactions occur.
                </Text>
              </View>
            </View>
          ) : null}

          {activeTab === 'Coupons' ? (
            <View style={styles.cardsStack}>
              {MOCK_COUPONS.map((cpn) => (
                <View key={cpn.id} style={styles.couponCard}>
                  <View style={styles.couponLeft}>
                    <TicketPercent size={24} color={Colors.coral} />
                    <Text style={styles.couponDiscount}>{cpn.discountLabel}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.couponTitle}>{cpn.title}</Text>
                    <Text style={styles.couponSub}>{cpn.subtitle}</Text>
                    <Text style={styles.couponExpiry}>{cpn.expiresIn}</Text>
                    <Pressable
                      onPress={() =>
                        Alert.alert('Code Copied', `Coupon ${cpn.code} copied (demo preview).`)
                      }
                      style={styles.copyBtn}
                    >
                      <Text style={styles.copyCode}>{cpn.code}</Text>
                      <Copy size={13} color={Colors.coral} />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.ivory },
  safeArea: { flex: 1 },
  padX: { paddingHorizontal: 16 },
  tabRow: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  tabPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#ECDFD9',
    alignItems: 'center',
  },
  tabPillActive: { backgroundColor: Colors.coral, borderColor: Colors.coral },
  tabText: { fontFamily: FontFamily.bold, fontSize: 12.2, color: Colors.dark },
  content: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 32 },
  emptyText: {
    textAlign: 'center',
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.secondaryText,
    paddingVertical: 40,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  gridItem: { width: '48.2%' },
  cardsStack: { gap: 14 },
  pointsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    borderWidth: 1.2,
    borderColor: '#FCE0A8',
  },
  commissionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    borderWidth: 1.2,
    borderColor: '#FCD5CA',
  },
  streamHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streamTitle: { fontFamily: FontFamily.extraBold, fontSize: 15.5, color: Colors.dark },
  streamTag: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.ivory,
    borderRadius: 14,
    paddingVertical: 12,
  },
  metricBox: { flex: 1, alignItems: 'center' },
  metricValue: { fontFamily: FontFamily.extraBold, fontSize: 17, color: Colors.dark },
  metricLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  metricDivider: { width: 1, height: 30, backgroundColor: Colors.divider },
  infoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: Colors.peachSoft,
    padding: 13,
    borderRadius: 14,
  },
  infoNoteText: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.bodyText,
  },
  couponCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F2E7E2',
    gap: 14,
    alignItems: 'center',
  },
  couponLeft: {
    width: 78,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#F0E6E2',
    gap: 4,
  },
  couponDiscount: { fontFamily: FontFamily.extraBold, fontSize: 12, color: Colors.coral },
  couponTitle: { fontFamily: FontFamily.extraBold, fontSize: 14, color: Colors.dark },
  couponSub: { fontFamily: FontFamily.medium, fontSize: 12, color: Colors.secondaryText, marginTop: 2 },
  couponExpiry: { fontFamily: FontFamily.medium, fontSize: 11, color: '#C67B00', marginTop: 3 },
  copyBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginTop: 8,
  },
  copyCode: { fontFamily: FontFamily.extraBold, fontSize: 11.8, color: Colors.coral },
});
