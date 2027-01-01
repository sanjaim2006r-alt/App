import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CountryOption } from './auth';
import type { MainTabName, Product } from './commerce';

export type WalletTabName = 'Wishlist' | 'Points' | 'Rewards' | 'Coupons';

export type RootStackParamList = {
  MobileSignIn: undefined;
  MainTabs: {
    initialTab?: MainTabName;
    initialReelId?: string;
    initialCategory?: Product['category'] | 'All';
  } | undefined;
  ProductDetail: {
    productId: string;
  };
  // Profile & Orders screens (bottom nav hidden)
  MyOrders: undefined;
  RewardsWallet: {
    initialTab?: WalletTabName;
  } | undefined;
  // Settings & Privacy screens (bottom nav hidden)
  SettingsPrivacy: undefined;
  EditProfile: undefined;
  AccountSecurity: undefined;
  LoginDevices: undefined;
  NotificationPrefs: undefined;
  PrivacyVisibility: undefined;
  BlockedAccounts: undefined;
  SavedAddresses: undefined;
  PaymentMethods: undefined;
  // Policies & Help screens (bottom nav hidden)
  PoliciesLegal: {
    focusAbout?: boolean;
  } | undefined;
  HelpSupport: undefined;
  // Community Post Creation (bottom nav hidden)
  CreatePost: {
    preselectedOrderId?: string;
    preselectedProductId?: string;
  } | undefined;
  // Legacy screens preserved
  Splash: undefined;
  MobileLogin: { prefillNumber?: string; countryCode?: string } | undefined;
  OtpVerification: { phoneNumber: string; country: CountryOption };
  AccountSetup: { fullPhoneNumber: string };
  Home: { userName: string; userRole: 'Shopper' | 'Creator' | 'Brand'; fullPhoneNumber: string };
};

export type MobileSignInScreenProps = NativeStackScreenProps<RootStackParamList, 'MobileSignIn'>;
export type MainTabsScreenProps = NativeStackScreenProps<RootStackParamList, 'MainTabs'>;
export type ProductDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;
export type MyOrdersScreenProps = NativeStackScreenProps<RootStackParamList, 'MyOrders'>;
export type RewardsWalletScreenProps = NativeStackScreenProps<RootStackParamList, 'RewardsWallet'>;
export type SettingsPrivacyScreenProps = NativeStackScreenProps<RootStackParamList, 'SettingsPrivacy'>;
export type EditProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;
export type AccountSecurityScreenProps = NativeStackScreenProps<RootStackParamList, 'AccountSecurity'>;
export type LoginDevicesScreenProps = NativeStackScreenProps<RootStackParamList, 'LoginDevices'>;
export type NotificationPrefsScreenProps = NativeStackScreenProps<RootStackParamList, 'NotificationPrefs'>;
export type PrivacyVisibilityScreenProps = NativeStackScreenProps<RootStackParamList, 'PrivacyVisibility'>;
export type BlockedAccountsScreenProps = NativeStackScreenProps<RootStackParamList, 'BlockedAccounts'>;
export type SavedAddressesScreenProps = NativeStackScreenProps<RootStackParamList, 'SavedAddresses'>;
export type PaymentMethodsScreenProps = NativeStackScreenProps<RootStackParamList, 'PaymentMethods'>;
export type PoliciesLegalScreenProps = NativeStackScreenProps<RootStackParamList, 'PoliciesLegal'>;
export type HelpSupportScreenProps = NativeStackScreenProps<RootStackParamList, 'HelpSupport'>;
export type CreatePostScreenProps = NativeStackScreenProps<RootStackParamList, 'CreatePost'>;
export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
export type MobileLoginScreenProps = NativeStackScreenProps<RootStackParamList, 'MobileLogin'>;
export type OtpVerificationScreenProps = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;
export type AccountSetupScreenProps = NativeStackScreenProps<RootStackParamList, 'AccountSetup'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
