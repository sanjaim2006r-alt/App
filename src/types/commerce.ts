import type { ImageSourcePropType } from 'react-native';

export type MainTabName = 'Home' | 'Reels' | 'Shop' | 'Community' | 'Profile';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Sarees' | 'Kurtis' | 'Tops' | 'Women' | 'Men';
  price: number;
  originalPrice: number;
  discountLabel: string;
  rating: number;
  reviewCount: number;
  earnPoints: number;
  image: ImageSourcePropType;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
}

export interface StoryItem {
  id: string;
  label: string;
  isYourStory?: boolean;
  badgeType?: 'new' | 'crown' | 'percent' | 'play' | 'users';
  image?: ImageSourcePropType;
  ringColors: [string, string];
  previewCaption: string;
}

export interface BannerItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  image: ImageSourcePropType;
  targetCategory?: Product['category'];
}

export interface CategoryItem {
  id: string;
  label: Product['category'];
  image: ImageSourcePropType;
  bgColor: string;
}

export interface ReelItem {
  id: string;
  creatorId: string;
  creatorUsername: string;
  creatorInitial: string;
  isVerified: boolean;
  creatorAvatar: ImageSourcePropType;
  mediaImage: ImageSourcePropType;
  viewsLabel: string;
  captionTitle: string;
  captionSubtitle: string;
  baseLikes: number;
  baseShares: number;
  durationMs: number;
  productId: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  unread: boolean;
}

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  avatar: ImageSourcePropType;
  image: ImageSourcePropType;
  caption: string;
  likes: number;
  tag: string;
}
