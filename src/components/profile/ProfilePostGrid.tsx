import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Pin, Play, ShoppingBag } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';
import type { ProfileGridItem } from '../../types/social';

interface ProfilePostGridProps {
  items: ProfileGridItem[];
  onPressItem: (item: ProfileGridItem) => void;
  emptyMessage?: string;
}

export const ProfilePostGrid: React.FC<ProfilePostGridProps> = ({
  items,
  onPressItem,
  emptyMessage = 'No items here yet.',
}) => {
  if (items.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </View>
    );
  }

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => onPressItem(item)}
          style={({ pressed }) => [styles.tile, pressed && { opacity: 0.86 }]}
          accessibilityRole="button"
          accessibilityLabel={item.caption}
        >
          <Image source={item.image} style={styles.image} resizeMode="cover" />

          {item.isPinned ? (
            <View style={styles.pinBadge}>
              <Pin size={12} color="#FFD166" fill="#FFD166" />
            </View>
          ) : null}

          {item.type === 'reel' ? (
            <View style={styles.reelBadge}>
              <Play size={11} color={Colors.white} fill={Colors.white} />
              {item.viewsLabel ? (
                <Text style={styles.viewsText}>{item.viewsLabel}</Text>
              ) : null}
            </View>
          ) : null}

          {item.isProductLinked ? (
            <View style={styles.shopBadge}>
              <ShoppingBag size={12} color={Colors.white} strokeWidth={2.2} />
            </View>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  tile: {
    width: '32%',
    aspectRatio: 0.84,
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  pinBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(18, 12, 10, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reelBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(18, 12, 10, 0.62)',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: Radii.pill,
  },
  viewsText: {
    fontFamily: FontFamily.bold,
    fontSize: 9.5,
    color: Colors.white,
  },
  shopBadge: {
    position: 'absolute',
    left: 6,
    bottom: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(18, 12, 10, 0.68)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyBox: {
    paddingVertical: 36,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.secondaryText,
  },
});
