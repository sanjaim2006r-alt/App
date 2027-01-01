import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowRight, Bell, Sparkles, X } from 'lucide-react-native';
import {
  AppHeader,
  BOTTOM_NAV_HEIGHT,
  CategoryList,
  HomeBanner,
  ProductCard,
  SearchBar,
  StoriesList,
  TrendingReels,
} from '../components';
import { useAppState } from '../context/AppStateContext';
import {
  formatINR,
  IMG,
  MOCK_BANNERS,
  MOCK_CATEGORIES,
  MOCK_NOTIFICATIONS,
  MOCK_PRODUCTS,
  MOCK_REELS,
  MOCK_STORIES,
} from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type {
  BannerItem,
  CategoryItem,
  MainTabName,
  Product,
  ReelItem,
  StoryItem,
} from '../types/commerce';

interface HomeTabScreenProps {
  onNavigateTab: (
    tab: MainTabName,
    opts?: { reelId?: string; category?: Product['category'] | 'All' },
  ) => void;
  onOpenProductDetail: (productId: string) => void;
}

/**
 * Reference 02 – DROPLINE Home Screen.
 * Complete social-commerce homepage matching header, search, stories,
 * New Arrivals banner, categories, Trending Reels, and Top Picks for You.
 */
export const HomeTabScreen: React.FC<HomeTabScreenProps> = ({
  onNavigateTab,
  onOpenProductDetail,
}) => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const horizontalPad = 16;
  const contentWidth = Math.min(width, 460) - horizontalPad * 2;
  const bottomSpacer = BOTTOM_NAV_HEIGHT + Math.max(insets.bottom, 6) + 22;

  const { points, wishlistIds, toggleWishlist } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [unreadCount, setUnreadCount] = useState(
    MOCK_NOTIFICATIONS.filter((n) => n.unread).length,
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const products = MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q),
    );
    const reels = MOCK_REELS.filter(
      (r) =>
        r.creatorUsername.toLowerCase().includes(q) ||
        r.captionTitle.toLowerCase().includes(q),
    );
    return { products, reels };
  }, [searchQuery]);

  const handlePressBanner = (banner: BannerItem) => {
    onNavigateTab('Shop', { category: banner.targetCategory ?? 'All' });
  };

  const handlePressCategory = (category: CategoryItem) => {
    onNavigateTab('Shop', { category: category.label });
  };

  const handlePressReel = (reel: ReelItem) => {
    onNavigateTab('Reels', { reelId: reel.id });
  };

  const handleVisualSearch = () => {
    Alert.alert(
      'Visual Search',
      'Snap or upload an outfit photo to discover matching sarees, kurtis, and silhouettes (preview mode).',
    );
  };

  const topPicksCardW = Math.round((contentWidth - 16) / 2.55);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPad, paddingBottom: bottomSpacer },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <AppHeader
            points={points}
            avatar={IMG.heroWoman}
            unreadNotifications={unreadCount > 0}
            onPressPoints={() => onNavigateTab('Profile')}
            onPressNotifications={() => {
              setNotificationsOpen(true);
              setUnreadCount(0);
            }}
            onPressProfile={() => onNavigateTab('Profile')}
          />

          {/* Search bar */}
          <View style={styles.sectionGapSm}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              onPressVisualSearch={handleVisualSearch}
            />
          </View>

          {/* Live instant search results card */}
          {searchResults ? (
            <View style={styles.searchDropdown}>
              <Text style={styles.searchDropdownHeading}>
                Results for “{searchQuery.trim()}”
              </Text>
              {searchResults.products.length === 0 &&
              searchResults.reels.length === 0 ? (
                <Text style={styles.emptySearch}>
                  No matching products, creators, or reels found.
                </Text>
              ) : (
                <>
                  {searchResults.products.slice(0, 3).map((p) => (
                    <Pressable
                      key={p.id}
                      onPress={() => {
                        setSearchQuery('');
                        onOpenProductDetail(p.id);
                      }}
                      style={styles.searchRow}
                    >
                      <Image source={p.image} style={styles.searchThumb} />
                      <View style={styles.searchRowMeta}>
                        <Text style={styles.searchRowTitle} numberOfLines={1}>
                          {p.name}
                        </Text>
                        <Text style={styles.searchRowSub}>
                          {p.category} · {formatINR(p.price)}
                        </Text>
                      </View>
                      <ArrowRight size={15} color={Colors.coral} />
                    </Pressable>
                  ))}
                  {searchResults.reels.slice(0, 2).map((r) => (
                    <Pressable
                      key={r.id}
                      onPress={() => {
                        setSearchQuery('');
                        onNavigateTab('Reels', { reelId: r.id });
                      }}
                      style={styles.searchRow}
                    >
                      <Image source={r.mediaImage} style={styles.searchThumb} />
                      <View style={styles.searchRowMeta}>
                        <Text style={styles.searchRowTitle} numberOfLines={1}>
                          @{r.creatorUsername}
                        </Text>
                        <Text style={styles.searchRowSub} numberOfLines={1}>
                          Reel · {r.captionTitle}
                        </Text>
                      </View>
                      <ArrowRight size={15} color={Colors.coral} />
                    </Pressable>
                  ))}
                </>
              )}
            </View>
          ) : null}

          {/* Stories strip */}
          <View style={styles.sectionGapSm}>
            <StoriesList stories={MOCK_STORIES} onPressStory={setActiveStory} />
          </View>

          {/* Editorial New Arrivals Banner */}
          <View style={styles.sectionGapMd}>
            <HomeBanner
              banners={MOCK_BANNERS}
              cardWidth={contentWidth}
              onPressBanner={handlePressBanner}
            />
          </View>

          {/* Categories row */}
          <View style={styles.sectionGapMd}>
            <CategoryList
              categories={MOCK_CATEGORIES}
              onPressCategory={handlePressCategory}
            />
          </View>

          {/* Trending Reels strip */}
          <View style={styles.sectionGapLg}>
            <TrendingReels
              reels={MOCK_REELS}
              onPressReel={handlePressReel}
              onPressSeeAll={() => onNavigateTab('Reels')}
            />
          </View>

          {/* Top Picks for You */}
          <View style={styles.sectionGapLg}>
            <View style={styles.sectionHeader}>
              <View style={styles.titleRow}>
                <Sparkles size={19} color="#F5B01C" fill="#F5B01C" />
                <Text style={styles.sectionTitle}>Top Picks for You</Text>
              </View>
              <Pressable
                onPress={() => onNavigateTab('Shop', { category: 'All' })}
                style={({ pressed }) => [
                  styles.viewAllBtn,
                  pressed && { opacity: 0.72 },
                ]}
                hitSlop={8}
              >
                <Text style={styles.viewAllText}>View All</Text>
                <ArrowRight size={14} color={Colors.coral} strokeWidth={2.5} />
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.picksScroll}
            >
              {MOCK_PRODUCTS.slice(0, 5).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  width={Math.max(138, topPicksCardW)}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onPress={() => onOpenProductDetail(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Secondary editorial grid preview */}
          <View style={styles.sectionGapLg}>
            <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>
              More Styles to Love
            </Text>
            <View style={styles.gridRow}>
              {MOCK_PRODUCTS.slice(3, 5).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onPress={() => onOpenProductDetail(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Story preview modal */}
      <Modal
        visible={Boolean(activeStory)}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveStory(null)}
      >
        <View style={styles.storyOverlay}>
          {activeStory?.image ? (
            <Image
              source={activeStory.image}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
          ) : null}
          <View style={styles.storyScrim} />
          <SafeAreaView style={styles.storyContent}>
            <View style={styles.storyTop}>
              <Text style={styles.storyTitle}>{activeStory?.label}</Text>
              <Pressable
                onPress={() => setActiveStory(null)}
                style={styles.storyClose}
              >
                <X size={20} color={Colors.white} />
              </Pressable>
            </View>
            <View style={styles.storyFooter}>
              <Text style={styles.storyCaption}>{activeStory?.previewCaption}</Text>
              <Pressable
                onPress={() => {
                  const target = activeStory?.label === 'Creators' ? 'Reels' : 'Shop';
                  setActiveStory(null);
                  onNavigateTab(target);
                }}
                style={styles.storyCta}
              >
                <Text style={styles.storyCtaText}>Explore Now</Text>
                <ArrowRight size={15} color={Colors.white} />
              </Pressable>
            </View>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Notifications modal */}
      <Modal
        visible={notificationsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setNotificationsOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.modalScrim}
            onPress={() => setNotificationsOpen(false)}
          />
          <View
            style={[
              styles.notifSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.sheetHandle} />
            <View style={styles.notifHeader}>
              <View style={styles.titleRow}>
                <Bell size={18} color={Colors.coral} />
                <Text style={styles.notifHeading}>Notifications</Text>
              </View>
              <Pressable onPress={() => setNotificationsOpen(false)} hitSlop={8}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            {MOCK_NOTIFICATIONS.map((item) => (
              <View key={item.id} style={styles.notifRow}>
                <View
                  style={[
                    styles.notifDot,
                    !item.unread && { backgroundColor: Colors.divider },
                  ]}
                />
                <View style={styles.notifCopy}>
                  <Text style={styles.notifTitle}>{item.title}</Text>
                  <Text style={styles.notifBody}>{item.body}</Text>
                  <Text style={styles.notifTime}>{item.timeAgo}</Text>
                </View>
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
    paddingTop: 2,
  },
  sectionGapSm: {
    marginTop: 10,
  },
  sectionGapMd: {
    marginTop: 14,
  },
  sectionGapLg: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17.5,
    color: Colors.dark,
    letterSpacing: -0.25,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.coral,
  },
  picksScroll: {
    gap: 10,
    paddingRight: 4,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  searchDropdown: {
    marginTop: 8,
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EFE4DF',
  },
  searchDropdownHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Colors.secondaryText,
    marginBottom: 8,
  },
  emptySearch: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.secondaryText,
    paddingVertical: 6,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dividerLight,
  },
  searchThumb: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.peachSoft,
  },
  searchRowMeta: {
    flex: 1,
  },
  searchRowTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.dark,
  },
  searchRowSub: {
    fontFamily: FontFamily.medium,
    fontSize: 11.5,
    color: Colors.secondaryText,
  },
  storyOverlay: {
    flex: 1,
    backgroundColor: Colors.dark,
  },
  storyScrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 10, 8, 0.52)',
  },
  storyContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  storyTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  storyTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 20,
    color: Colors.white,
  },
  storyClose: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyFooter: {
    gap: 14,
    paddingBottom: 24,
  },
  storyCaption: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    lineHeight: 23,
    color: Colors.white,
  },
  storyCta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.coral,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: Radii.pill,
  },
  storyCtaText: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.white,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalScrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(20, 14, 10, 0.45)',
  },
  notifSheet: {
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
    marginBottom: 14,
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  notifHeading: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
  },
  notifRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dividerLight,
  },
  notifDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.coral,
    marginTop: 6,
  },
  notifCopy: {
    flex: 1,
  },
  notifTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.dark,
  },
  notifBody: {
    fontFamily: FontFamily.regular,
    fontSize: 12.5,
    color: Colors.bodyText,
    marginTop: 2,
    lineHeight: 18,
  },
  notifTime: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Colors.secondaryText,
    marginTop: 4,
  },
});
