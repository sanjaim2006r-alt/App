import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { BadgeCheck, MoreHorizontal, ShoppingBag } from 'lucide-react-native';
import { Colors, FontFamily, Radii, Shadows } from '../../theme';
import type { FeedPost } from '../../types/social';
import { CommunityActions } from './CommunityActions';
import { CommunityProductCard } from './CommunityProductCard';

interface CommunityPostCardProps {
  post: FeedPost;
  isLiked: boolean;
  isSaved: boolean;
  isFollowed: boolean;
  onToggleLike: () => void;
  onToggleSave: () => void;
  onToggleFollow: () => void;
  onShare: () => void;
  onMore: () => void;
  onPressBuyNow: () => void;
  onPressPost: () => void;
}

export const CommunityPostCard: React.FC<CommunityPostCardProps> = ({
  post,
  isLiked,
  isSaved,
  isFollowed,
  onToggleLike,
  onToggleSave,
  onToggleFollow,
  onShare,
  onMore,
  onPressBuyNow,
  onPressPost,
}) => {
  const likesCount = post.baseLikes + (isLiked ? 1 : 0);
  const hasMultiple = post.images.length >= 2;
  const hasThree = post.images.length >= 3;

  return (
    <View style={[styles.card, Shadows.otpBox]}>
      {/* Creator Header */}
      <View style={styles.header}>
        <Image source={post.avatar} style={styles.avatar} resizeMode="cover" />
        <View style={styles.authorMeta}>
          <View style={styles.nameRow}>
            <Text style={styles.username}>{post.username}</Text>
            {post.isVerified ? (
              <BadgeCheck size={15} color={Colors.white} fill={Colors.coral} />
            ) : null}
          </View>
          <Text style={styles.subLine}>
            {post.creatorType} · {post.timeAgo}
          </Text>
        </View>

        {!post.isMine ? (
          <Pressable
            onPress={onToggleFollow}
            style={[styles.followBtn, isFollowed && styles.followBtnActive]}
          >
            <Text style={[styles.followText, isFollowed && styles.followTextActive]}>
              {isFollowed ? 'Following' : 'Follow'}
            </Text>
          </Pressable>
        ) : post.isVerifiedPurchase ? (
          <View style={styles.verifiedTag}>
            <Text style={styles.verifiedTagText}>Verified</Text>
          </View>
        ) : null}

        <Pressable onPress={onMore} hitSlop={8} style={styles.moreBtn}>
          <MoreHorizontal size={20} color={Colors.dark} />
        </Pressable>
      </View>

      {/* Caption */}
      <Pressable onPress={onPressPost} style={styles.captionBlock}>
        {post.captionLines.map((line, i) => (
          <Text key={i} style={styles.captionText}>
            {line}
          </Text>
        ))}
      </Pressable>

      {/* Photo collage */}
      <Pressable onPress={onPressPost} style={styles.mediaWrap}>
        {hasMultiple ? (
          <View style={styles.collageRow}>
            <View style={styles.mainPhotoSlot}>
              <Image
                source={post.images[0]}
                style={styles.fillImage}
                resizeMode="cover"
              />
              <View style={styles.shopIconOverlay}>
                <ShoppingBag size={14} color={Colors.white} strokeWidth={2.2} />
              </View>
            </View>
            <View style={styles.sideCol}>
              <View style={styles.sideSlot}>
                <Image
                  source={post.images[1]}
                  style={styles.fillImage}
                  resizeMode="cover"
                />
              </View>
              {hasThree ? (
                <View style={styles.sideSlot}>
                  <Image
                    source={post.images[2]}
                    style={styles.fillImage}
                    resizeMode="cover"
                  />
                </View>
              ) : null}
            </View>
          </View>
        ) : (
          <View style={styles.singlePhoto}>
            <Image
              source={post.images[0]}
              style={styles.fillImage}
              resizeMode="cover"
            />
            <View style={styles.shopIconOverlay}>
              <ShoppingBag size={14} color={Colors.white} strokeWidth={2.2} />
            </View>
          </View>
        )}
      </Pressable>

      {/* Integrated Product Card */}
      <CommunityProductCard
        name={post.linkedProductName}
        image={post.linkedProductImage}
        price={post.linkedProductPrice}
        originalPrice={post.linkedProductOriginalPrice}
        discountLabel={post.linkedProductDiscount}
        onPressBuyNow={onPressBuyNow}
      />

      {/* Interactions & Points Pill */}
      <CommunityActions
        likesCount={likesCount}
        sharesCount={post.baseShares}
        isLiked={isLiked}
        isSaved={isSaved}
        earnPoints={post.earnPoints}
        pointsStatus={post.pointsStatus}
        onToggleLike={onToggleLike}
        onShare={onShare}
        onToggleSave={onToggleSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 13,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.peachSoft,
  },
  authorMeta: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    fontFamily: FontFamily.extraBold,
    fontSize: 13.8,
    color: Colors.dark,
  },
  subLine: {
    fontFamily: FontFamily.medium,
    fontSize: 11.2,
    color: Colors.secondaryText,
    marginTop: 1,
  },
  followBtn: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1.2,
    borderColor: Colors.coral,
    backgroundColor: Colors.white,
  },
  followBtnActive: {
    backgroundColor: Colors.coral,
  },
  followText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.8,
    color: Colors.coral,
  },
  followTextActive: {
    color: Colors.white,
  },
  verifiedTag: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    backgroundColor: '#E8F7EE',
  },
  verifiedTagText: {
    fontFamily: FontFamily.bold,
    fontSize: 10.5,
    color: '#168B47',
  },
  moreBtn: {
    padding: 2,
  },
  captionBlock: {
    marginTop: 8,
    marginBottom: 9,
    gap: 1,
  },
  captionText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.dark,
  },
  mediaWrap: {
    width: '100%',
  },
  collageRow: {
    flexDirection: 'row',
    gap: 6,
    height: 212,
  },
  mainPhotoSlot: {
    flex: 1.45,
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
    position: 'relative',
  },
  sideCol: {
    flex: 1,
    gap: 6,
  },
  sideSlot: {
    flex: 1,
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
  },
  singlePhoto: {
    height: 224,
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
    position: 'relative',
  },
  fillImage: {
    width: '100%',
    height: '100%',
  },
  shopIconOverlay: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(18, 12, 10, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
