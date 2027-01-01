import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Clapperboard,
  Home,
  ShoppingBag,
  User,
  Users,
} from 'lucide-react-native';
import { Colors, FontFamily } from '../theme';
import type { MainTabName } from '../types/commerce';

export const BOTTOM_NAV_HEIGHT = 68;

interface BottomNavigationProps {
  activeTab: MainTabName;
  onSelectTab: (tab: MainTabName) => void;
}

const NAV_ITEMS: Array<{
  key: MainTabName;
  label: string;
  Icon: typeof Home;
}> = [
  { key: 'Home', label: 'Home', Icon: Home },
  { key: 'Reels', label: 'Reels', Icon: Clapperboard },
  { key: 'Shop', label: 'Shop', Icon: ShoppingBag },
  { key: 'Community', label: 'Community', Icon: Users },
  { key: 'Profile', label: 'Profile', Icon: User },
];

/**
 * Shared floating white five-item bottom navigation bar:
 * Home | Reels | Shop | Community | Profile
 * Uses coral-orange active state on a soft peach highlight tile.
 */
export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 6);

  return (
    <View style={[styles.outerWrap, { paddingBottom: bottomPad }]}>
      <View style={styles.bar}>
        {NAV_ITEMS.map(({ key, label, Icon }) => {
          const isActive = activeTab === key;
          return (
            <Pressable
              key={key}
              onPress={() => onSelectTab(key)}
              style={({ pressed }) => [
                styles.tabItem,
                isActive && styles.tabItemActive,
                pressed && styles.pressed,
              ]}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected: isActive }}
            >
              <Icon
                size={21}
                color={isActive ? Colors.coral : Colors.dark}
                fill={
                  isActive && (key === 'Home' || key === 'Reels')
                    ? Colors.coral
                    : 'transparent'
                }
                strokeWidth={isActive ? 2.2 : 1.85}
              />
              <Text
                style={[styles.label, isActive && styles.labelActive]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#EFE4DF',
    ...Platform.select({
      ios: {
        shadowColor: '#1E120E',
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
      },
      android: {
        elevation: 14,
      },
      default: {},
    }),
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: BOTTOM_NAV_HEIGHT,
    paddingHorizontal: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 16,
    marginHorizontal: 2,
    gap: 3,
  },
  tabItemActive: {
    backgroundColor: Colors.peach,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.8,
    color: Colors.dark,
  },
  labelActive: {
    fontFamily: FontFamily.bold,
    color: Colors.coral,
  },
  pressed: {
    opacity: 0.78,
  },
});
