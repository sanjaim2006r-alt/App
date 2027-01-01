import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { Bell } from 'lucide-react-native';
import { Colors } from '../theme';
import { BrandLogo } from './BrandLogo';
import { PointsBadge } from './PointsBadge';

interface AppHeaderProps {
  points: number;
  avatar: ImageSourcePropType;
  unreadNotifications?: boolean;
  onPressPoints?: () => void;
  onPressNotifications?: () => void;
  onPressProfile?: () => void;
}

/**
 * Top header for the Home screen matching Reference 02:
 * DROPLINE logo + tagline on left; points balance, bell icon, and profile avatar on right.
 */
export const AppHeader: React.FC<AppHeaderProps> = ({
  points,
  avatar,
  unreadNotifications = true,
  onPressPoints,
  onPressNotifications,
  onPressProfile,
}) => {
  return (
    <View style={styles.row}>
      <View style={styles.brandCol}>
        <BrandLogo variant="light" scale={0.76} showTagline showUnderline={false} align="left" />
      </View>

      <View style={styles.actions}>
        <PointsBadge points={points} onPress={onPressPoints} />

        <Pressable
          onPress={onPressNotifications}
          style={({ pressed }) => [styles.bellBtn, pressed && styles.pressed]}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Bell size={22} color={Colors.dark} strokeWidth={2} />
          {unreadNotifications ? <View style={styles.badgeDot} /> : null}
        </Pressable>

        <Pressable
          onPress={onPressProfile}
          style={({ pressed }) => [styles.avatarWrap, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
        >
          <Image source={avatar} style={styles.avatar} resizeMode="cover" />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  brandCol: {
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bellBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badgeDot: {
    position: 'absolute',
    top: 5,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.coral,
    borderWidth: 1.5,
    borderColor: Colors.ivory,
  },
  avatarWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1.8,
    borderColor: Colors.coralBorderLight,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  pressed: {
    opacity: 0.75,
  },
});
