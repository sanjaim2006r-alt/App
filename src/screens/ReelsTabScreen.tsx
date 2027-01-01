import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bookmark,
  Copy,
  Flag,
  Link2,
  Search,
  Share2,
  ShoppingBag,
  UserPlus,
  X,
} from 'lucide-react-native';
import {
  BOTTOM_NAV_HEIGHT,
  BrandLogo,
  CreatorInfo,
  ProductDetailsSheet,
  ReelActionBar,
  ReelProductPanel,
  ReelVideoPlayer,
  SearchBar,
} from '../components';
import { useAppState } from '../context/AppStateContext';
import { MOCK_PRODUCTS, MOCK_REELS } from '../data/mockCatalog';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type { Product, ReelItem } from '../types/commerce';

interface ReelsTabScreenProps {
  initialReelId?: string;
  isTabActive: boolean;
  onOpenProductDetail: (productId: string) => void;
}

/**
 * Reference 03 – Full-Screen Shoppable Reels Screen.
 * - Top overlay keeps ONLY DROPLINE logo + Search icon (no For You / Following / Shop tabs).
 * - Product shopping panel sits at the very bottom immediately above the 5-item bottom nav.
 * - No comments UI.
 */
export const ReelsTabScreen: React.FC<ReelsTabScreenProps> = ({
  initialReelId,
  isTabActive,
  onOpenProductDetail,
}) => {
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList<ReelItem>>(null);

  const navTotalHeight = BOTTOM_NAV_HEIGHT + Math.max(insets.bottom, 6);
  const productPanelBottomOffset = navTotalHeight + 16;
  const progressBottomOffset = navTotalHeight + 6;

  const {
    wishlistIds,
    likedReelIds,
    savedReelIds,
    followedCreatorIds,
    toggleWishlist,
    toggleLikeReel,
    toggleSaveReel,
    toggleFollowCreator,
    addToCart,
  } = useAppState();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);
  const [shareReel, setShareReel] = useState<ReelItem | null>(null);
  const [moreReel, setMoreReel] = useState<ReelItem | null>(null);

  const productById = useMemo(() => {
    const map = new Map<string, Product>();
    MOCK_PRODUCTS.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  // Scroll to requested reel when opened from Home Trending Reels
  useEffect(() => {
    if (!initialReelId) return;
    const idx = MOCK_REELS.findIndex((r) => r.id === initialReelId);
    if (idx >= 0) {
      setActiveIndex(idx);
      setIsPaused(false);
      requestAnimationFrame(() => {
        flatListRef.current?.scrollToIndex({ index: idx, animated: false });
      });
    }
  }, [initialReelId]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null }> }) => {
      const nextIndex = viewableItems[0]?.index;
      if (typeof nextIndex === 'number') {
        setActiveIndex(nextIndex);
        setIsPaused(false);
      }
    },
  ).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const filteredReels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_REELS;
    return MOCK_REELS.filter(
      (r) =>
        r.creatorUsername.toLowerCase().includes(q) ||
        r.captionTitle.toLowerCase().includes(q) ||
        r.captionSubtitle.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const handleSimulatedShare = (channel: string) => {
    setShareReel(null);
    Alert.alert('Shared!', `Reel link prepared for ${channel} (demo preview).`);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <FlatList
        ref={flatListRef}
        data={MOCK_REELS}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={windowHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: windowHeight,
          offset: windowHeight * index,
          index,
        })}
        renderItem={({ item, index }) => {
          const isCurrent = isTabActive && index === activeIndex;
          const product = productById.get(item.productId) ?? MOCK_PRODUCTS[0];
          const isLiked = likedReelIds.includes(item.id);
          const isSaved = savedReelIds.includes(item.id);
          const isFollowed = followedCreatorIds.includes(item.creatorId);
          const likesCount = item.baseLikes + (isLiked ? 1 : 0);
          const sharesCount = item.baseShares;

          return (
            <View style={[styles.reelSlide, { height: windowHeight }]}>
              <ReelVideoPlayer
                mediaSource={item.mediaImage}
                isActive={isCurrent}
                isPaused={isPaused}
                durationMs={item.durationMs}
                bottomProgressOffset={progressBottomOffset}
                onTogglePause={() => setIsPaused((prev) => !prev)}
              />

              {/* Right-side engagement bar & bottom-left creator info positioned ABOVE product panel */}
              <View
                style={[
                  styles.overlaysContainer,
                  { bottom: productPanelBottomOffset + 82 },
                ]}
                pointerEvents="box-none"
              >
                <View style={styles.creatorCol} pointerEvents="box-none">
                  <CreatorInfo
                    creatorInitial={item.creatorInitial}
                    username={item.creatorUsername}
                    isVerified={item.isVerified}
                    isFollowed={isFollowed}
                    captionTitle={item.captionTitle}
                    captionSubtitle={item.captionSubtitle}
                    onToggleFollow={() => toggleFollowCreator(item.creatorId)}
                  />
                </View>

                <ReelActionBar
                  creatorAvatar={item.creatorAvatar}
                  isFollowed={isFollowed}
                  isLiked={isLiked}
                  isSaved={isSaved}
                  likesCount={likesCount}
                  sharesCount={sharesCount}
                  onToggleFollow={() => toggleFollowCreator(item.creatorId)}
                  onToggleLike={() => toggleLikeReel(item.id)}
                  onShare={() => setShareReel(item)}
                  onToggleSave={() => toggleSaveReel(item.id)}
                  onOpenShopSheet={() => setSheetProduct(product)}
                  onOpenMore={() => setMoreReel(item)}
                />
              </View>

              {/* CRITICAL: White Product Panel anchored at VERY BOTTOM immediately above 5-item bottom nav */}
              <View
                style={[
                  styles.productPanelAnchor,
                  { bottom: productPanelBottomOffset },
                ]}
              >
                <ReelProductPanel
                  product={product}
                  isActive={isCurrent}
                  onPressCard={() => setSheetProduct(product)}
                  onPressViewProduct={() => onOpenProductDetail(product.id)}
                />
              </View>
            </View>
          );
        }}
      />

      {/* Minimal Top Overlay: ONLY DROPLINE Logo + Search Icon (Zero top tabs) */}
      <View
        style={[styles.topHeader, { top: Math.max(insets.top, 12) + 4 }]}
        pointerEvents="box-none"
      >
        <BrandLogo
          variant="dark"
          scale={0.78}
          showTagline={false}
          showUnderline={false}
          align="left"
        />
        <Pressable
          onPress={() => setSearchOpen(true)}
          style={({ pressed }) => [styles.searchBtn, pressed && { opacity: 0.7 }]}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Search reels"
        >
          <Search size={23} color={Colors.white} strokeWidth={2.2} />
        </Pressable>
      </View>

      {/* Product Details Quick Sheet */}
      <ProductDetailsSheet
        visible={Boolean(sheetProduct)}
        product={sheetProduct}
        isWishlisted={sheetProduct ? wishlistIds.includes(sheetProduct.id) : false}
        onClose={() => setSheetProduct(null)}
        onToggleWishlist={toggleWishlist}
        onAddToBag={(p) => addToCart(p.earnPoints)}
        onViewFullProduct={onOpenProductDetail}
      />

      {/* In-Reels Search Modal */}
      <Modal
        visible={searchOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSearchOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setSearchOpen(false)} />
          <View
            style={[
              styles.searchModalSheet,
              { paddingTop: Math.max(insets.top, 16) + 8 },
            ]}
          >
            <View style={styles.searchModalTop}>
              <View style={styles.flex1}>
                <SearchBar
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search reels or creators..."
                  autoFocus
                />
              </View>
              <Pressable
                onPress={() => setSearchOpen(false)}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelText}>Close</Text>
              </Pressable>
            </View>

            <View style={styles.searchResultsList}>
              {filteredReels.map((r) => (
                <Pressable
                  key={r.id}
                  onPress={() => {
                    const idx = MOCK_REELS.findIndex((item) => item.id === r.id);
                    setSearchOpen(false);
                    setSearchQuery('');
                    if (idx >= 0) {
                      setActiveIndex(idx);
                      flatListRef.current?.scrollToIndex({ index: idx, animated: true });
                    }
                  }}
                  style={styles.searchResultItem}
                >
                  <Text style={styles.resultUser}>@{r.creatorUsername}</Text>
                  <Text style={styles.resultCaption} numberOfLines={1}>
                    {r.captionTitle} · {r.viewsLabel} views
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* Share Sheet */}
      <Modal
        visible={Boolean(shareReel)}
        transparent
        animationType="slide"
        onRequestClose={() => setShareReel(null)}
      >
        <View style={styles.bottomModalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setShareReel(null)} />
          <View
            style={[
              styles.optionSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.sheetHandle} />
            <View style={styles.optionHeader}>
              <Text style={styles.optionTitle}>Share Reel</Text>
              <Pressable onPress={() => setShareReel(null)}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            <Pressable
              onPress={() => handleSimulatedShare('Copy Link')}
              style={styles.optionRow}
            >
              <Link2 size={20} color={Colors.coral} />
              <Text style={styles.optionLabel}>Copy Reel Link</Text>
            </Pressable>
            <Pressable
              onPress={() => handleSimulatedShare('WhatsApp')}
              style={styles.optionRow}
            >
              <Share2 size={20} color="#20A159" />
              <Text style={styles.optionLabel}>Share to WhatsApp</Text>
            </Pressable>
            <Pressable
              onPress={() => handleSimulatedShare('DROPLINE Story')}
              style={styles.optionRow}
            >
              <Copy size={20} color={Colors.dark} />
              <Text style={styles.optionLabel}>Repost to Your Story</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* More Options Sheet */}
      <Modal
        visible={Boolean(moreReel)}
        transparent
        animationType="slide"
        onRequestClose={() => setMoreReel(null)}
      >
        <View style={styles.bottomModalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setMoreReel(null)} />
          <View
            style={[
              styles.optionSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.sheetHandle} />
            <View style={styles.optionHeader}>
              <Text style={styles.optionTitle}>More Options</Text>
              <Pressable onPress={() => setMoreReel(null)}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            {moreReel ? (
              <>
                <Pressable
                  onPress={() => {
                    toggleSaveReel(moreReel.id);
                    setMoreReel(null);
                  }}
                  style={styles.optionRow}
                >
                  <Bookmark size={20} color={Colors.dark} />
                  <Text style={styles.optionLabel}>
                    {savedReelIds.includes(moreReel.id) ? 'Unsave Reel' : 'Save Reel'}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    toggleFollowCreator(moreReel.creatorId);
                    setMoreReel(null);
                  }}
                  style={styles.optionRow}
                >
                  <UserPlus size={20} color={Colors.dark} />
                  <Text style={styles.optionLabel}>
                    {followedCreatorIds.includes(moreReel.creatorId)
                      ? `Unfollow @${moreReel.creatorUsername}`
                      : `Follow @${moreReel.creatorUsername}`}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    const pId = moreReel.productId;
                    setMoreReel(null);
                    onOpenProductDetail(pId);
                  }}
                  style={styles.optionRow}
                >
                  <ShoppingBag size={20} color={Colors.coral} />
                  <Text style={styles.optionLabel}>View Featured Product</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    setMoreReel(null);
                    Alert.alert('Feedback Noted', 'Thanks! We will refine your Reels feed.');
                  }}
                  style={styles.optionRow}
                >
                  <Flag size={20} color={Colors.secondaryText} />
                  <Text style={styles.optionLabel}>Not Interested / Report</Text>
                </Pressable>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0E0A08',
  },
  reelSlide: {
    width: '100%',
    position: 'relative',
  },
  topHeader: {
    position: 'absolute',
    left: 18,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 20,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(18, 12, 10, 0.25)',
  },
  overlaysContainer: {
    position: 'absolute',
    left: 16,
    right: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    zIndex: 12,
  },
  creatorCol: {
    flex: 1,
    paddingBottom: 4,
  },
  productPanelAnchor: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 14,
  },
  modalBackdrop: {
    flex: 1,
  },
  bottomModalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 10, 8, 0.52)',
  },
  searchModalSheet: {
    backgroundColor: Colors.ivory,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  searchModalTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  flex1: {
    flex: 1,
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  cancelText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.coral,
  },
  searchResultsList: {
    marginTop: 12,
  },
  searchResultItem: {
    paddingVertical: 11,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dividerLight,
  },
  resultUser: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.dark,
  },
  resultCaption: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  optionSheet: {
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
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  optionTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Colors.dark,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dividerLight,
  },
  optionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Colors.dark,
  },
});
