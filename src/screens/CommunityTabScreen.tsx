import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { X } from 'lucide-react-native';
import { BOTTOM_NAV_HEIGHT } from '../components';
import {
  CommunityFilter,
  CommunityFilterTabs,
} from '../components/community/CommunityFilterTabs';
import { CommunityHeader } from '../components/community/CommunityHeader';
import { CommunityHighlights } from '../components/community/CommunityHighlights';
import { CommunityPostCard } from '../components/community/CommunityPostCard';
import { CommunitySearch } from '../components/community/CommunitySearch';
import { useAppState } from '../context/AppStateContext';
import { MOCK_NOTIFICATIONS } from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type { MainTabName } from '../types/commerce';
import type { FeedPost } from '../types/social';
import type { WalletTabName } from '../types/navigation';

interface CommunityTabScreenProps {
  onNavigateTab: (tab: MainTabName) => void;
  onOpenProductDetail: (productId: string) => void;
  onOpenCreatePost: () => void;
  onOpenWallet: (tab: WalletTabName) => void;
}

/**
 * DROPLINE Community Screen matching the 4th uploaded reference (`8lzsoy.png`):
 * Header, Search bar + filter icon, horizontal feed filter chips,
 * Community Highlights (with Create Post), and product-linked multi-photo post cards.
 */
export const CommunityTabScreen: React.FC<CommunityTabScreenProps> = ({
  onNavigateTab,
  onOpenProductDetail,
  onOpenCreatePost,
  onOpenWallet,
}) => {
  const insets = useSafeAreaInsets();
  const bottomSpacer = BOTTOM_NAV_HEIGHT + Math.max(insets.bottom, 6) + 22;

  const {
    profile,
    points,
    communityPosts,
    likedPostIds,
    savedPostIds,
    followedCreatorIds,
    toggleLikePost,
    toggleSavePost,
    toggleFollowCreator,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CommunityFilter>('For You');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [detailPost, setDetailPost] = useState<FeedPost | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const visiblePosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return communityPosts.filter((post) => {
      if (activeFilter === 'Following' && !followedCreatorIds.includes(post.authorId) && !post.isMine) {
        return false;
      }
      if (activeFilter === 'Trending' && !post.isTrending) {
        return false;
      }
      if (activeFilter === 'Collections' && !post.isCollection) {
        return false;
      }
      if (activeFilter === 'My Posts' && !post.isMine) {
        return false;
      }
      if (selectedTag && post.categoryTag !== selectedTag) {
        return false;
      }
      if (q) {
        const hay = [
          post.username,
          post.categoryTag,
          post.linkedProductName,
          ...post.captionLines,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [activeFilter, communityPosts, followedCreatorIds, query, selectedTag]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomSpacer },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <CommunityHeader
            points={points}
            avatar={profile.avatar}
            onPressPoints={() => onOpenWallet('Points')}
            onPressNotifications={() => setNotificationsOpen(true)}
            onPressProfile={() => onNavigateTab('Profile')}
          />

          {/* Search bar */}
          <View style={styles.gapSm}>
            <CommunitySearch
              value={query}
              onChangeText={setQuery}
              onPressFilter={() =>
                Alert.alert(
                  'Filter Community',
                  'Use the feed chips (For You, Following, Trending, Collections, My Posts) or style highlights below to filter posts.',
                )
              }
            />
          </View>

          {/* Feed Filter Chips */}
          <View style={styles.gapSm}>
            <CommunityFilterTabs active={activeFilter} onSelect={setActiveFilter} />
          </View>

          {/* Community Highlights row (Create Post + style tags) */}
          <View style={styles.gapSm}>
            <CommunityHighlights
              selectedTag={selectedTag}
              onPressCreatePost={onOpenCreatePost}
              onSelectTag={setSelectedTag}
            />
          </View>

          {/* Posts Feed */}
          <View style={styles.feedList}>
            {visiblePosts.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No matching posts</Text>
                <Text style={styles.emptySub}>
                  Try clearing your search or switch to “For You” to explore more looks.
                </Text>
                <Pressable
                  onPress={() => {
                    setQuery('');
                    setSelectedTag(null);
                    setActiveFilter('For You');
                  }}
                  style={styles.resetBtn}
                >
                  <Text style={styles.resetText}>Show All Posts</Text>
                </Pressable>
              </View>
            ) : (
              visiblePosts.map((post) => (
                <CommunityPostCard
                  key={post.id}
                  post={post}
                  isLiked={likedPostIds.includes(post.id)}
                  isSaved={savedPostIds.includes(post.id)}
                  isFollowed={followedCreatorIds.includes(post.authorId)}
                  onToggleLike={() => toggleLikePost(post.id)}
                  onToggleSave={() => toggleSavePost(post.id)}
                  onToggleFollow={() => toggleFollowCreator(post.authorId)}
                  onShare={() =>
                    Alert.alert(
                      'Share Post',
                      `Link copied for @${post.username}'s post (demo preview).`,
                    )
                  }
                  onMore={() =>
                    Alert.alert(post.username, 'Save, view linked product, or report (demo preview).', [
                      { text: 'View Product', onPress: () => onOpenProductDetail(post.linkedProductId) },
                      { text: 'Close', style: 'cancel' },
                    ])
                  }
                  onPressBuyNow={() => onOpenProductDetail(post.linkedProductId)}
                  onPressPost={() => setDetailPost(post)}
                />
              ))
            )}
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Post Details Modal */}
      <Modal
        visible={Boolean(detailPost)}
        transparent
        animationType="slide"
        onRequestClose={() => setDetailPost(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setDetailPost(null)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
            <View style={styles.sheetHandle} />
            {detailPost ? (
              <>
                <View style={styles.sheetHeader}>
                  <Text style={styles.sheetTitle}>@{detailPost.username}</Text>
                  <Pressable onPress={() => setDetailPost(null)}>
                    <X size={20} color={Colors.dark} />
                  </Pressable>
                </View>
                <Image
                  source={detailPost.images[0]}
                  style={styles.detailImg}
                  resizeMode="cover"
                />
                <Text style={styles.detailCaption}>
                  {detailPost.captionLines.join('\n')}
                </Text>
                <Pressable
                  onPress={() => {
                    const pid = detailPost.linkedProductId;
                    setDetailPost(null);
                    onOpenProductDetail(pid);
                  }}
                  style={styles.detailCta}
                >
                  <Text style={styles.detailCtaText}>
                    Buy {detailPost.linkedProductName}
                  </Text>
                </Pressable>
              </>
            ) : null}
          </View>
        </View>
      </Modal>

      {/* Notifications Modal */}
      <Modal
        visible={notificationsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setNotificationsOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setNotificationsOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Notifications</Text>
              <Pressable onPress={() => setNotificationsOpen(false)}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            {MOCK_NOTIFICATIONS.map((n) => (
              <View key={n.id} style={styles.notifRow}>
                <Text style={styles.notifTitle}>{n.title}</Text>
                <Text style={styles.notifBody}>{n.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </Modal>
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
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 2,
  },
  gapSm: {
    marginTop: 9,
  },
  feedList: {
    marginTop: 12,
    gap: 14,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  emptyTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16,
    color: Colors.dark,
  },
  emptySub: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.secondaryText,
    textAlign: 'center',
    marginTop: 6,
  },
  resetBtn: {
    marginTop: 14,
    backgroundColor: Colors.coral,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  resetText: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.white,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18, 12, 10, 0.45)',
  },
  sheet: {
    backgroundColor: Colors.ivory,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 99,
    backgroundColor: Colors.divider,
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sheetTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
  },
  detailImg: {
    width: '100%',
    height: 240,
    borderRadius: 16,
  },
  detailCaption: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.dark,
    marginTop: 10,
    lineHeight: 19,
  },
  detailCta: {
    marginTop: 14,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailCtaText: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.white,
  },
  notifRow: {
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dividerLight,
  },
  notifTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.dark,
  },
  notifBody: {
    fontFamily: FontFamily.regular,
    fontSize: 12.2,
    color: Colors.bodyText,
    marginTop: 2,
  },
});
