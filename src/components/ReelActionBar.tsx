import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import {
  Bookmark,
  Check,
  Heart,
  MoreVertical,
  Plus,
  Send,
  ShoppingBag,
} from 'lucide-react-native';
import { formatCompactCount } from '../data/mockCatalog';
import { Colors, FontFamily } from '../theme';

interface ReelActionBarProps {
  creatorAvatar: ImageSourcePropType;
  isFollowed: boolean;
  isLiked: boolean;
  isSaved: boolean;
  likesCount: number;
  sharesCount: number;
  onToggleFollow: () => void;
  onToggleLike: () => void;
  onShare: () => void;
  onToggleSave: () => void;
  onOpenShopSheet: () => void;
  onOpenMore: () => void;
}

/**
 * Right-side vertical engagement controls for Reels (no comments button per design).
 */
export const ReelActionBar: React.FC<ReelActionBarProps> = ({
  creatorAvatar,
  isFollowed,
  isLiked,
  isSaved,
  likesCount,
  sharesCount,
  onToggleFollow,
  onToggleLike,
  onShare,
  onToggleSave,
  onOpenShopSheet,
  onOpenMore,
}) => {
  const likeScale = useSharedValue(1);

  const likeAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: likeScale.value }],
  }));

  const handleLike = () => {
    likeScale.value = withSequence(
      withSpring(1.32, { damping: 9, stiffness: 360 }),
      withSpring(1, { damping: 14, stiffness: 280 }),
    );
    onToggleLike();
  };

  return (
    <View style={styles.column}>
      {/* Creator avatar with coral + follow pill */}
      <Pressable
        onPress={onToggleFollow}
        style={styles.avatarBtn}
        accessibilityRole="button"
        accessibilityLabel={isFollowed ? 'Following creator' : 'Follow creator'}
      >
        <View style={styles.avatarRing}>
          <Image source={creatorAvatar} style={styles.avatar} resizeMode="cover" />
        </View>
        <View style={[styles.followBadge, isFollowed && styles.followBadgeDone]}>
          {isFollowed ? (
            <Check size={11} color={Colors.white} strokeWidth={3} />
          ) : (
            <Plus size={12} color={Colors.white} strokeWidth={3} />
          )}
        </View>
      </Pressable>

      {/* Like */}
      <Pressable
        onPress={handleLike}
        style={styles.actionBtn}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={`${isLiked ? 'Unlike' : 'Like'} reel, ${likesCount} likes`}
      >
        <Animated.View style={likeAnimStyle}>
          <Heart
            size={28}
            color={isLiked ? Colors.coral : Colors.white}
            fill={isLiked ? Colors.coral : Colors.white}
            strokeWidth={1.8}
          />
        </Animated.View>
        <Text style={styles.count}>{formatCompactCount(likesCount)}</Text>
      </Pressable>

      {/* Share */}
      <Pressable
        onPress={onShare}
        style={styles.actionBtn}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Share reel"
      >
        <Send size={25} color={Colors.white} strokeWidth={2} />
        <Text style={styles.count}>{formatCompactCount(sharesCount)}</Text>
      </Pressable>

      {/* Save */}
      <Pressable
        onPress={onToggleSave}
        style={styles.actionBtn}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={isSaved ? 'Remove reel from saved' : 'Save reel'}
      >
        <Bookmark
          size={25}
          color={isSaved ? '#FFD166' : Colors.white}
          fill={isSaved ? '#FFD166' : 'transparent'}
          strokeWidth={2}
        />
      </Pressable>

      {/* Product shop quick sheet */}
      <Pressable
        onPress={onOpenShopSheet}
        style={styles.actionBtn}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Shop featured product"
      >
        <ShoppingBag size={25} color={Colors.white} strokeWidth={2} />
        <Text style={styles.count}>Shop</Text>
      </Pressable>

      {/* More options */}
      <Pressable
        onPress={onOpenMore}
        style={styles.moreBtn}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="More options"
      >
        <MoreVertical size={23} color={Colors.white} strokeWidth={2.2} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    alignItems: 'center',
    gap: 14,
  },
  avatarBtn: {
    alignItems: 'center',
    marginBottom: 6,
  },
  avatarRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
    backgroundColor: Colors.darkSurface,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  followBadge: {
    position: 'absolute',
    bottom: -7,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.coral,
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followBadgeDone: {
    backgroundColor: Colors.success,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 3,
  },
  moreBtn: {
    paddingTop: 2,
    alignItems: 'center',
  },
  count: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Colors.white,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
