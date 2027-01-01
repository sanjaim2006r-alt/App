import type { ImageSourcePropType } from 'react-native';

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  isVerified: boolean;
  creatorType: string;
  avatar: ImageSourcePropType;
  bioLines: string[];
  postsCount: number;
  followersCount: number;
  followingCount: number;
  // Private account fields (never shown on public profile screen)
  dob: string;
  email: string;
  gender: 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say';
  location: string;
}

export type OrderStatus =
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export interface OrderItem {
  id: string;
  orderNumber: string;
  date: string;
  productId: string;
  productName: string;
  productImage: ImageSourcePropType;
  price: number;
  status: OrderStatus;
  size: string;
  color: string;
  deliveryNote: string;
  reelsCreatedCount: number;
  maxReelsAllowed: number;
}

export interface CollectionItem {
  id: string;
  title: string;
  itemCount: number;
  coverImage: ImageSourcePropType;
  subtitle: string;
}

export interface PolicyItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'terms' | 'privacy' | 'returns' | 'shipping' | 'content';
  effectiveDate: string;
  sections: Array<{ heading: string; body: string }>;
}

export interface RewardSummary {
  // Strictly separate non-cash Shopping Points vs Creator Cash Commission
  shoppingPointsPending: number;
  shoppingPointsApproved: number;
  creatorCommissionPending: number;
  creatorCommissionApproved: number;
  productLinkedSalesCount: number;
}

export interface CouponItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountLabel: string;
  minOrder: number;
  expiresIn: string;
}

export interface DeviceSession {
  id: string;
  deviceName: string;
  platform: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface BlockedUser {
  id: string;
  username: string;
  fullName: string;
  avatar: ImageSourcePropType;
  blockedOn: string;
}

export interface NotificationPrefs {
  orderUpdates: boolean;
  likes: boolean;
  newFollowers: boolean;
  reelActivity: boolean;
  shoppingRewards: boolean;
  promotional: boolean;
}

export interface PrivacyPrefs {
  isPrivateProfile: boolean;
  whoCanFollow: 'Everyone' | 'Friends of Friends' | 'No One';
  whoCanViewContent: 'Everyone' | 'Followers Only';
  showProfileInSearch: boolean;
}

export interface FaqItem {
  id: string;
  category: 'Orders' | 'Payments' | 'Points' | 'Account';
  question: string;
  answer: string;
}

export interface HighlightItem {
  id: string;
  label: string;
  isNew?: boolean;
  image?: ImageSourcePropType;
  iconType?: 'hanger';
}

export interface FeedPost {
  id: string;
  authorId: string;
  username: string;
  creatorType: string;
  isVerified: boolean;
  avatar: ImageSourcePropType;
  timeAgo: string;
  captionLines: string[];
  images: ImageSourcePropType[];
  categoryTag: string;
  isTrending?: boolean;
  isMine?: boolean;
  isCollection?: boolean;
  isVerifiedPurchase?: boolean;
  linkedProductId: string;
  linkedProductName: string;
  linkedProductPrice: number;
  linkedProductOriginalPrice: number;
  linkedProductDiscount: string;
  linkedProductImage: ImageSourcePropType;
  baseLikes: number;
  baseShares: number;
  earnPoints: number;
  pointsStatus?: 'Approved' | 'Pending';
}

export interface ProfileGridItem {
  id: string;
  image: ImageSourcePropType;
  type: 'post' | 'reel' | 'collection';
  isProductLinked: boolean;
  isPinned?: boolean;
  viewsLabel?: string;
  caption: string;
  productId: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  line: string;
  phone: string;
  isDefault: boolean;
}
