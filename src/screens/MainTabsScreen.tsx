import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomNavigation } from '../components';
import { useAppState } from '../context/AppStateContext';
import type { MainTabName, Product } from '../types/commerce';
import type { MainTabsScreenProps, WalletTabName } from '../types/navigation';
import { CommunityTabScreen } from './CommunityTabScreen';
import { HomeTabScreen } from './HomeTabScreen';
import { ProfileTabScreen } from './ProfileTabScreen';
import { ReelsTabScreen } from './ReelsTabScreen';
import { ShopTabScreen } from './ShopTabScreen';

/**
 * Shared 5-tab container keeping the exact same floating BottomNavigation
 * across Home, Reels, Shop, Community, and Profile.
 * Secondary screens (Orders, Settings, Policies, Edit Profile, Create Post, etc.)
 * are pushed onto RootNavigator so bottom navigation is automatically hidden there.
 */
export const MainTabsScreen: React.FC<MainTabsScreenProps> = ({ navigation, route }) => {
  const { signOut } = useAppState();
  const [activeTab, setActiveTab] = useState<MainTabName>(
    route.params?.initialTab ?? 'Home',
  );
  const [reelId, setReelId] = useState<string | undefined>(route.params?.initialReelId);
  const [shopCategory, setShopCategory] = useState<Product['category'] | 'All'>(
    route.params?.initialCategory ?? 'All',
  );

  useEffect(() => {
    if (route.params?.initialTab) {
      setActiveTab(route.params.initialTab);
    }
    if (route.params?.initialReelId) {
      setReelId(route.params.initialReelId);
    }
    if (route.params?.initialCategory) {
      setShopCategory(route.params.initialCategory);
    }
  }, [route.params]);

  const handleNavigateTab = (
    tab: MainTabName,
    opts?: { reelId?: string; category?: Product['category'] | 'All' },
  ) => {
    if (opts?.reelId) setReelId(opts.reelId);
    if (opts?.category) setShopCategory(opts.category);
    setActiveTab(tab);
  };

  const handleOpenProductDetail = (productId: string) => {
    navigation.navigate('ProductDetail', { productId });
  };

  const handleOpenWallet = (tab: WalletTabName) => {
    navigation.navigate('RewardsWallet', { initialTab: tab });
  };

  const handleSignOut = () => {
    signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: 'MobileSignIn' }],
    });
  };

  return (
    <View style={styles.root}>
      <View style={styles.content}>
        {activeTab === 'Home' ? (
          <HomeTabScreen
            onNavigateTab={handleNavigateTab}
            onOpenProductDetail={handleOpenProductDetail}
          />
        ) : activeTab === 'Reels' ? (
          <ReelsTabScreen
            initialReelId={reelId}
            isTabActive={activeTab === 'Reels'}
            onOpenProductDetail={handleOpenProductDetail}
          />
        ) : activeTab === 'Shop' ? (
          <ShopTabScreen
            initialCategory={shopCategory}
            onOpenProductDetail={handleOpenProductDetail}
          />
        ) : activeTab === 'Community' ? (
          <CommunityTabScreen
            onNavigateTab={(tab) => handleNavigateTab(tab)}
            onOpenProductDetail={handleOpenProductDetail}
            onOpenCreatePost={() => navigation.navigate('CreatePost')}
            onOpenWallet={handleOpenWallet}
          />
        ) : (
          <ProfileTabScreen
            onOpenProductDetail={handleOpenProductDetail}
            onOpenOrders={() => navigation.navigate('MyOrders')}
            onOpenSettings={() => navigation.navigate('SettingsPrivacy')}
            onOpenEditProfile={() => navigation.navigate('EditProfile')}
            onOpenWallet={handleOpenWallet}
            onOpenReel={(id) => handleNavigateTab('Reels', { reelId: id })}
            onSignOut={handleSignOut}
          />
        )}
      </View>

      <BottomNavigation activeTab={activeTab} onSelectTab={handleNavigateTab} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
