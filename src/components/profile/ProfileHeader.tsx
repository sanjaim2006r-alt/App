import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Bell, Settings } from 'lucide-react-native';
import { Colors } from '../../theme';
import { BrandLogo } from '../BrandLogo';
import { PointsBadge } from '../PointsBadge';

interface ProfileHeaderProps {
  points: number;
  unreadNotifications?: boolean;
  onPressPoints: () => void;
  onPressNotifications: () => void;
  onPressSettings: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  points,
  unreadNotifications = true,
  onPressPoints,
  onPressNotifications,
  onPressSettings,
}) => {
  return (
    <View style={styles.row}>
      <BrandLogo
        variant="light"
        scale={0.76}
        showTagline
        showUnderline={false}
        align="left"
      />

      <View style={styles.actions}>
        <PointsBadge points={points} onPress={onPressPoints} />

        <Pressable
          onPress={onPressNotifications}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Bell size={22} color={Colors.dark} strokeWidth={2} />
          {unreadNotifications ? <View style={styles.dot} /> : null}
        </Pressable>

        <Pressable
          onPress={onPressSettings}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="Settings and privacy"
        >
          <Settings size={22} color={Colors.dark} strokeWidth={2} />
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
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.coral,
    borderWidth: 1.5,
    borderColor: Colors.ivory,
  },
  pressed: {
    opacity: 0.72,
    backgroundColor: Colors.peachSoft,
  },
});
