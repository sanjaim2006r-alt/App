import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_COUNTRY } from '../data/countries';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_BLOCKED_USERS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_DEVICES,
  INITIAL_ORDERS,
  INITIAL_PROFILE_HIGHLIGHTS,
  MOCK_REWARD_SUMMARY,
} from '../data/mockSocial';
import type { CountryOption } from '../types/auth';
import type {
  BlockedUser,
  DeviceSession,
  FeedPost,
  HighlightItem,
  NotificationPrefs,
  OrderItem,
  PrivacyPrefs,
  RewardSummary,
  UserProfile,
} from '../types/social';

interface AppStateContextValue {
  isSignedIn: boolean;
  phoneNumber: string;
  country: CountryOption;
  userName: string;
  profile: UserProfile;
  points: number;
  rewards: RewardSummary;
  cartCount: number;
  wishlistIds: string[];
  likedReelIds: string[];
  savedReelIds: string[];
  followedCreatorIds: string[];
  likedPostIds: string[];
  savedPostIds: string[];
  orders: OrderItem[];
  communityPosts: FeedPost[];
  highlights: HighlightItem[];
  devices: DeviceSession[];
  blockedUsers: BlockedUser[];
  notificationPrefs: NotificationPrefs;
  privacyPrefs: PrivacyPrefs;
  signInInstant: (digits: string, country: CountryOption) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleWishlist: (productId: string) => void;
  toggleLikeReel: (reelId: string) => void;
  toggleSaveReel: (reelId: string) => void;
  toggleFollowCreator: (creatorId: string) => void;
  toggleLikePost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addToCart: (earnPoints?: number) => void;
  createCommunityPost: (post: Omit<FeedPost, 'id' | 'baseLikes' | 'baseShares' | 'timeAgo'>) => void;
  addHighlight: (label: string) => void;
  logoutDevice: (deviceId: string) => void;
  unblockUser: (userId: string) => void;
  updateNotificationPrefs: (patch: Partial<NotificationPrefs>) => void;
  updatePrivacyPrefs: (patch: Partial<PrivacyPrefs>) => void;
  incrementOrderReelCount: (orderId: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [country, setCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [rewards, setRewards] = useState<RewardSummary>(MOCK_REWARD_SUMMARY);
  const [cartCount, setCartCount] = useState(1);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'prod-banarasi-purple',
    'prod-kurti-emerald',
    'prod-saree-beige',
  ]);
  const [likedReelIds, setLikedReelIds] = useState<string[]>(['reel-1']);
  const [savedReelIds, setSavedReelIds] = useState<string[]>(['reel-1', 'reel-3']);
  const [followedCreatorIds, setFollowedCreatorIds] = useState<string[]>(['creator-meera']);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['feed-1']);
  const [savedPostIds, setSavedPostIds] = useState<string[]>(['feed-2']);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [communityPosts, setCommunityPosts] = useState<FeedPost[]>(INITIAL_COMMUNITY_POSTS);
  const [highlights, setHighlights] = useState<HighlightItem[]>(INITIAL_PROFILE_HIGHLIGHTS);
  const [devices, setDevices] = useState<DeviceSession[]>(INITIAL_DEVICES);
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>(INITIAL_BLOCKED_USERS);
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    orderUpdates: true,
    likes: true,
    newFollowers: true,
    reelActivity: true,
    shoppingRewards: true,
    promotional: false,
  });
  const [privacyPrefs, setPrivacyPrefs] = useState<PrivacyPrefs>({
    isPrivateProfile: false,
    whoCanFollow: 'Everyone',
    whoCanViewContent: 'Everyone',
    showProfileInSearch: true,
  });

  const toggleId = (list: string[], id: string) =>
    list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

  const signInInstant = useCallback((digits: string, nextCountry: CountryOption) => {
    setPhoneNumber(digits);
    setCountry(nextCountry);
    setIsSignedIn(true);
  }, []);

  const signOut = useCallback(() => {
    setIsSignedIn(false);
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => toggleId(prev, productId));
  }, []);

  const toggleLikeReel = useCallback((reelId: string) => {
    setLikedReelIds((prev) => toggleId(prev, reelId));
  }, []);

  const toggleSaveReel = useCallback((reelId: string) => {
    setSavedReelIds((prev) => toggleId(prev, reelId));
  }, []);

  const toggleFollowCreator = useCallback((creatorId: string) => {
    setFollowedCreatorIds((prev) => toggleId(prev, creatorId));
  }, []);

  const toggleLikePost = useCallback((postId: string) => {
    setLikedPostIds((prev) => toggleId(prev, postId));
  }, []);

  const toggleSavePost = useCallback((postId: string) => {
    setSavedPostIds((prev) => toggleId(prev, postId));
  }, []);

  const addToCart = useCallback((bonusPendingPoints = 0) => {
    setCartCount((prev) => prev + 1);
    if (bonusPendingPoints > 0) {
      setRewards((prev) => ({
        ...prev,
        shoppingPointsPending: prev.shoppingPointsPending + bonusPendingPoints,
      }));
    }
  }, []);

  const createCommunityPost = useCallback(
    (payload: Omit<FeedPost, 'id' | 'baseLikes' | 'baseShares' | 'timeAgo'>) => {
      const nextPost: FeedPost = {
        ...payload,
        id: `feed-new-${Date.now()}`,
        baseLikes: 0,
        baseShares: 0,
        timeAgo: 'Just now',
        isMine: true,
        pointsStatus: 'Pending',
      };
      setCommunityPosts((prev) => [nextPost, ...prev]);
      setProfile((prev) => ({ ...prev, postsCount: prev.postsCount + 1 }));
      // Simulated eligibility only: mark estimated points as Pending, never immediately approved
      if (payload.earnPoints > 0) {
        setRewards((prev) => ({
          ...prev,
          shoppingPointsPending: prev.shoppingPointsPending + payload.earnPoints,
        }));
      }
    },
    [],
  );

  const addHighlight = useCallback((label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setHighlights((prev) => [
      prev[0],
      { id: `hl-${Date.now()}`, label: trimmed, iconType: 'hanger' },
      ...prev.slice(1),
    ]);
  }, []);

  const logoutDevice = useCallback((deviceId: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== deviceId || d.isCurrent));
  }, []);

  const unblockUser = useCallback((userId: string) => {
    setBlockedUsers((prev) => prev.filter((u) => u.id !== userId));
  }, []);

  const updateNotificationPrefs = useCallback((patch: Partial<NotificationPrefs>) => {
    setNotificationPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePrivacyPrefs = useCallback((patch: Partial<PrivacyPrefs>) => {
    setPrivacyPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const incrementOrderReelCount = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId && o.reelsCreatedCount < o.maxReelsAllowed
          ? { ...o, reelsCreatedCount: o.reelsCreatedCount + 1 }
          : o,
      ),
    );
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      isSignedIn,
      phoneNumber,
      country,
      userName: profile.fullName,
      profile,
      points: rewards.shoppingPointsApproved,
      rewards,
      cartCount,
      wishlistIds,
      likedReelIds,
      savedReelIds,
      followedCreatorIds,
      likedPostIds,
      savedPostIds,
      orders,
      communityPosts,
      highlights,
      devices,
      blockedUsers,
      notificationPrefs,
      privacyPrefs,
      signInInstant,
      signOut,
      updateProfile,
      toggleWishlist,
      toggleLikeReel,
      toggleSaveReel,
      toggleFollowCreator,
      toggleLikePost,
      toggleSavePost,
      addToCart,
      createCommunityPost,
      addHighlight,
      logoutDevice,
      unblockUser,
      updateNotificationPrefs,
      updatePrivacyPrefs,
      incrementOrderReelCount,
    }),
    [
      isSignedIn,
      phoneNumber,
      country,
      profile,
      rewards,
      cartCount,
      wishlistIds,
      likedReelIds,
      savedReelIds,
      followedCreatorIds,
      likedPostIds,
      savedPostIds,
      orders,
      communityPosts,
      highlights,
      devices,
      blockedUsers,
      notificationPrefs,
      privacyPrefs,
      signInInstant,
      signOut,
      updateProfile,
      toggleWishlist,
      toggleLikeReel,
      toggleSaveReel,
      toggleFollowCreator,
      toggleLikePost,
      toggleSavePost,
      addToCart,
      createCommunityPost,
      addHighlight,
      logoutDevice,
      unblockUser,
      updateNotificationPrefs,
      updatePrivacyPrefs,
      incrementOrderReelCount,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
