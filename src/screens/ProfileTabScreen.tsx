import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BadgeCheck, Crown, X } from 'lucide-react-native';
import { BOTTOM_NAV_HEIGHT } from '../components';
import { FloatingOrdersButton } from '../components/profile/FloatingOrdersButton';
import { ProfileActions } from '../components/profile/ProfileActions';
import { ProfileAvatar } from '../components/profile/ProfileAvatar';
import { ProfileBio } from '../components/profile/ProfileBio';
import {
  ProfileContentTabs,
  ProfileTabKey,
} from '../components/profile/ProfileContentTabs';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { ProfilePostGrid } from '../components/profile/ProfilePostGrid';
import { ProfileShortcuts } from '../components/profile/ProfileShortcuts';
import { ProfileStats } from '../components/profile/ProfileStats';
import { StoryHighlights } from '../components/profile/StoryHighlights';
import { useAppState } from '../context/AppStateContext';
import { MOCK_NOTIFICATIONS } from '../data/mockCatalog';
import {
  AVATAR_CHOICES,
  MOCK_COUPONS,
  PROFILE_COLLECTIONS,
  PROFILE_POST_GRID,
  PROFILE_REELS_GRID,
} from '../data/mockSocial';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type { ProfileGridItem } from '../types/social';
import type { WalletTabName } from '../types/navigation';

interface ProfileTabScreenProps {
  onOpenProductDetail: (productId: string) => void;
  onOpenOrders: () => void;
  onOpenSettings: () => void;
  onOpenEditProfile: () => void;
  onOpenWallet: (tab: WalletTabName) => void;
  onOpenReel: (reelId?: string) => void;
  onSignOut: () => void;
}

/**
 * DROPLINE Profile Screen matching uploaded reference (`bglif7.png`):
 * Header (logo, points, bell, settings), gradient avatar + camera,
 * username + verified badge + creator label, stats, 3-line public bio,
 * Edit/Share/Add Friend actions, 4 shortcuts (Wishlist, My Points, Rewards, Coupons),
 * horizontal Story Highlights, 5 content tabs, responsive 3-col grid,
 * and Reanimated pulsing Floating My Orders button bottom-right.
 */
export const ProfileTabScreen: React.FC<ProfileTabScreenProps> = ({
  onOpenProductDetail,
  onOpenOrders,
  onOpenSettings,
  onOpenEditProfile,
  onOpenWallet,
  onOpenReel,
}) => {
  const insets = useSafeAreaInsets();
  const navTotalHeight = BOTTOM_NAV_HEIGHT + Math.max(insets.bottom, 6);
  const bottomSpacer = navTotalHeight + 96;

  const {
    profile,
    points,
    wishlistIds,
    highlights,
    communityPosts,
    likedPostIds,
    savedPostIds,
    updateProfile,
    addHighlight,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ProfileTabKey>('Posts');
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [highlightModalOpen, setHighlightModalOpen] = useState(false);
  const [newHighlightLabel, setNewHighlightLabel] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<ProfileGridItem | null>(null);
  const [unread, setUnread] = useState(true);

  const gridItems = useMemo<ProfileGridItem[]>(() => {
    if (activeTab === 'Posts') {
      const createdByMe = communityPosts
        .filter((p) => p.isMine && !p.id.startsWith('feed-1'))
        .map((p) => ({
          id: p.id,
          image: p.images[0],
          type: 'post' as const,
          isProductLinked: true,
          caption: p.captionLines.join(' '),
          productId: p.linkedProductId,
        }));
      return [...createdByMe, ...PROFILE_POST_GRID];
    }
    if (activeTab === 'Reels') {
      return PROFILE_REELS_GRID;
    }
    if (activeTab === 'Liked') {
      return communityPosts
        .filter((p) => likedPostIds.includes(p.id))
        .map((p) => ({
          id: p.id,
          image: p.images[0],
          type: 'post' as const,
          isProductLinked: true,
          caption: p.captionLines.join(' '),
          productId: p.linkedProductId,
        }));
    }
    if (activeTab === 'Saved') {
      return communityPosts
        .filter((p) => savedPostIds.includes(p.id))
        .map((p) => ({
          id: p.id,
          image: p.images[0],
          type: 'post' as const,
          isProductLinked: true,
          caption: p.captionLines.join(' '),
          productId: p.linkedProductId,
        }));
    }
    return [];
  }, [activeTab, communityPosts, likedPostIds, savedPostIds]);

  const handleCreateHighlight = () => {
    const trimmed = newHighlightLabel.trim();
    if (!trimmed) return;
    addHighlight(trimmed);
    setNewHighlightLabel('');
    setHighlightModalOpen(false);
  };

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
        >
          {/* Header */}
          <ProfileHeader
            points={points}
            unreadNotifications={unread}
            onPressPoints={() => onOpenWallet('Points')}
            onPressNotifications={() => {
              setUnread(false);
              setNotificationsOpen(true);
            }}
            onPressSettings={onOpenSettings}
          />

          {/* Top Profile Identity Section */}
          <View style={styles.identityRow}>
            <ProfileAvatar
              source={profile.avatar}
              size={92}
              onPressChangePhoto={() => setPhotoModalOpen(true)}
            />

            <View style={styles.identityMeta}>
              <View style={styles.usernameRow}>
                <Text style={styles.username}>{profile.username}</Text>
                {profile.isVerified ? (
                  <BadgeCheck size={18} color={Colors.white} fill={Colors.coral} />
                ) : null}
              </View>

              {profile.creatorType ? (
                <View style={styles.creatorBadge}>
                  <Crown size={11} color="#F5A623" fill="#F5A623" />
                  <Text style={styles.creatorBadgeText}>{profile.creatorType}</Text>
                </View>
              ) : null}

              <ProfileStats
                posts={profile.postsCount}
                followers={profile.followersCount}
                following={profile.followingCount}
              />
            </View>
          </View>

          {/* Editable 3-line public bio (NO DOB, email, or location!) */}
          <ProfileBio lines={profile.bioLines} />

          {/* Action buttons */}
          <ProfileActions
            onEditProfile={onOpenEditProfile}
            onShareProfile={() =>
              Alert.alert(
                'Share Profile',
                `dropline.app/@${profile.username} copied (demo preview).`,
              )
            }
            onFindPeople={() =>
              Alert.alert(
                'Find People',
                'Discover verified creators like @Meena_style, @arjun_styles, and @meera.drapes in the Community tab!',
              )
            }
          />

          {/* 4 Shopping Shortcuts (My Orders is the Floating Button!) */}
          <ProfileShortcuts
            wishlistCount={wishlistIds.length}
            points={points}
            couponsCount={MOCK_COUPONS.length}
            onOpenShortcut={onOpenWallet}
          />

          {/* Story Highlights */}
          <View style={styles.highlightsWrap}>
            <StoryHighlights
              highlights={highlights}
              onPressNew={() => setHighlightModalOpen(true)}
              onPressHighlight={(hl) =>
                Alert.alert(hl.label, `Viewing ${hl.label} story highlight (demo preview).`)
              }
            />
          </View>

          {/* 5 Content Tabs */}
          <ProfileContentTabs activeTab={activeTab} onChangeTab={setActiveTab} />

          {/* Tab Content */}
          {activeTab === 'Collections' ? (
            <View style={styles.collectionsGrid}>
              {PROFILE_COLLECTIONS.map((col) => (
                <Pressable
                  key={col.id}
                  onPress={() => onOpenWallet('Wishlist')}
                  style={({ pressed }) => [
                    styles.collectionCard,
                    pressed && { opacity: 0.88 },
                  ]}
                >
                  <Image
                    source={col.coverImage}
                    style={styles.collectionImage}
                    resizeMode="cover"
                  />
                  <View style={styles.collectionInfo}>
                    <Text style={styles.collectionTitle} numberOfLines={1}>
                      {col.title}
                    </Text>
                    <Text style={styles.collectionSub} numberOfLines={1}>
                      {col.itemCount} items · {col.subtitle}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : (
            <ProfilePostGrid
              items={gridItems}
              emptyMessage={
                activeTab === 'Liked'
                  ? 'Posts you like in Community will appear here.'
                  : activeTab === 'Saved'
                    ? 'Save posts or Reels to revisit them here.'
                    : 'No items posted yet.'
              }
              onPressItem={(item) => {
                if (item.type === 'reel') {
                  onOpenReel();
                } else {
                  setSelectedPost(item);
                }
              }}
            />
          )}
        </ScrollView>
      </SafeAreaView>

      {/* SIGNATURE Animated Floating My Orders Button */}
      <FloatingOrdersButton
        onPress={onOpenOrders}
        bottomOffset={navTotalHeight + 12}
      />

      {/* Profile Photo Picker Modal */}
      <Modal
        visible={photoModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPhotoModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setPhotoModalOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Choose Profile Photo</Text>
              <Pressable onPress={() => setPhotoModalOpen(false)}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            <View style={styles.avatarChoicesRow}>
              {AVATAR_CHOICES.map((img, i) => (
                <Pressable
                  key={i}
                  onPress={() => {
                    updateProfile({ avatar: img });
                    setPhotoModalOpen(false);
                  }}
                  style={styles.avatarChoice}
                >
                  <Image source={img} style={styles.choiceImg} resizeMode="cover" />
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* New Highlight Modal */}
      <Modal
        visible={highlightModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setHighlightModalOpen(false)}
      >
        <View style={styles.centerModalBackdrop}>
          <View style={styles.dialogCard}>
            <Text style={styles.dialogTitle}>New Story Highlight</Text>
            <TextInput
              value={newHighlightLabel}
              onChangeText={setNewHighlightLabel}
              placeholder="e.g. Ethnic Drops"
              placeholderTextColor={Colors.placeholder}
              style={styles.dialogInput}
              maxLength={18}
              autoFocus
            />
            <View style={styles.dialogActions}>
              <Pressable
                onPress={() => setHighlightModalOpen(false)}
                style={styles.dialogCancel}
              >
                <Text style={styles.dialogCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleCreateHighlight}
                style={styles.dialogSave}
              >
                <Text style={styles.dialogSaveText}>Add Highlight</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Post Quick Preview Modal */}
      <Modal
        visible={Boolean(selectedPost)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedPost(null)}
      >
        <View style={styles.centerModalBackdrop}>
          <View style={styles.postPreviewCard}>
            {selectedPost ? (
              <>
                <Image
                  source={selectedPost.image}
                  style={styles.postPreviewImg}
                  resizeMode="cover"
                />
                <Text style={styles.postPreviewCaption}>{selectedPost.caption}</Text>
                <View style={styles.dialogActions}>
                  <Pressable
                    onPress={() => setSelectedPost(null)}
                    style={styles.dialogCancel}
                  >
                    <Text style={styles.dialogCancelText}>Close</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      const id = selectedPost.productId;
                      setSelectedPost(null);
                      onOpenProductDetail(id);
                    }}
                    style={styles.dialogSave}
                  >
                    <Text style={styles.dialogSaveText}>View Product</Text>
                  </Pressable>
                </View>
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
    paddingHorizontal: 16,
    paddingTop: 2,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 8,
  },
  identityMeta: {
    flex: 1,
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  username: {
    fontFamily: FontFamily.extraBold,
    fontSize: 20,
    color: Colors.dark,
  },
  creatorBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    marginTop: 3,
  },
  creatorBadgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 11,
    color: Colors.dark,
  },
  highlightsWrap: {
    marginTop: 14,
  },
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 12,
  },
  collectionCard: {
    width: '48.2%',
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  collectionImage: {
    width: '100%',
    height: 110,
  },
  collectionInfo: {
    padding: 9,
  },
  collectionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.dark,
  },
  collectionSub: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  centerModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 12, 10, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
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
    marginBottom: 14,
  },
  sheetTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
  },
  avatarChoicesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 6,
  },
  avatarChoice: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.coralBorderLight,
  },
  choiceImg: {
    width: '100%',
    height: '100%',
  },
  dialogCard: {
    backgroundColor: Colors.ivory,
    borderRadius: 22,
    padding: 20,
  },
  dialogTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
    marginBottom: 12,
  },
  dialogInput: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1.2,
    borderColor: Colors.coralBorder,
    paddingHorizontal: 14,
    height: 46,
    fontFamily: FontFamily.medium,
    fontSize: 14.5,
    color: Colors.dark,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  dialogCancel: {
    flex: 1,
    height: 42,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogCancelText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.dark,
  },
  dialogSave: {
    flex: 1,
    height: 42,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogSaveText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.white,
  },
  postPreviewCard: {
    backgroundColor: Colors.ivory,
    borderRadius: 22,
    padding: 14,
  },
  postPreviewImg: {
    width: '100%',
    height: 280,
    borderRadius: 16,
  },
  postPreviewCaption: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.dark,
    marginTop: 10,
    lineHeight: 19,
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
