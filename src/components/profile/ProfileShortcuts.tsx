import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Coins, Gift, Heart, TicketPercent } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';
import type { WalletTabName } from '../../types/navigation';

interface ProfileShortcutsProps {
  wishlistCount: number;
  points: number;
  couponsCount: number;
  onOpenShortcut: (tab: WalletTabName) => void;
}

/**
 * Four profile shopping shortcuts matching Reference 01 (`bglif7.png`):
 * Wishlist, My Points, Rewards, Coupons.
 * (My Orders lives in the dedicated animated floating button!)
 */
export const ProfileShortcuts: React.FC<ProfileShortcutsProps> = ({
  wishlistCount,
  points,
  couponsCount,
  onOpenShortcut,
}) => {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onOpenShortcut('Wishlist')}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`Wishlist, ${wishlistCount} items`}
      >
        <Heart size={20} color="#E62E4D" strokeWidth={2.1} />
        <Text style={styles.title}>Wishlist</Text>
        <Text style={styles.sub}>({wishlistCount})</Text>
      </Pressable>

      <Pressable
        onPress={() => onOpenShortcut('Points')}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`My Points, ${points.toLocaleString('en-IN')} points`}
      >
        <Coins size={20} color="#F5A623" strokeWidth={2.1} />
        <Text style={styles.title}>My Points</Text>
        <Text style={styles.subAccent}>{points.toLocaleString('en-IN')} pts</Text>
      </Pressable>

      <Pressable
        onPress={() => onOpenShortcut('Rewards')}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Rewards"
      >
        <Gift size={20} color={Colors.coral} strokeWidth={2.1} />
        <Text style={styles.title}>Rewards</Text>
        <Text style={styles.sub}>View</Text>
      </Pressable>

      <Pressable
        onPress={() => onOpenShortcut('Coupons')}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`Coupons, ${couponsCount} available`}
      >
        <TicketPercent size={20} color="#E62E4D" strokeWidth={2.1} />
        <Text style={styles.title}>Coupons</Text>
        <Text style={styles.sub}>({couponsCount})</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    paddingVertical: 11,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3E7E2',
  },
  pressed: {
    backgroundColor: Colors.peachSoft,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 11,
    color: Colors.dark,
    marginTop: 5,
  },
  sub: {
    fontFamily: FontFamily.medium,
    fontSize: 10.5,
    color: Colors.secondaryText,
    marginTop: 1,
  },
  subAccent: {
    fontFamily: FontFamily.bold,
    fontSize: 10.5,
    color: Colors.coral,
    marginTop: 1,
  },
});
