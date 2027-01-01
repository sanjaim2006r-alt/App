import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AccountSecurityScreen,
  BlockedAccountsScreen,
  CreatePostScreen,
  EditProfileScreen,
  HelpSupportScreen,
  LoginDevicesScreen,
  MainTabsScreen,
  MobileSignInScreen,
  MyOrdersScreen,
  NotificationPrefsScreen,
  PaymentMethodsScreen,
  PoliciesLegalScreen,
  PrivacyVisibilityScreen,
  ProductDetailScreen,
  RewardsWalletScreen,
  SavedAddressesScreen,
  SettingsPrivacyScreen,
} from '../screens';
import { Colors } from '../theme';
import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

const DroplineNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.ivory,
    card: Colors.ivory,
    text: Colors.dark,
    primary: Colors.coral,
  },
};

/**
 * Complete DROPLINE navigation stack.
 * Bottom navigation renders inside MainTabs only and hides automatically
 * on Settings, Policies, Orders, Edit Profile, Help, Rewards, and Create Post.
 */
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer theme={DroplineNavTheme}>
      <Stack.Navigator
        initialRouteName="MobileSignIn"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
          contentStyle: { backgroundColor: Colors.ivory },
        }}
      >
        <Stack.Screen
          name="MobileSignIn"
          component={MobileSignInScreen}
          options={{ animation: 'fade', gestureEnabled: false }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabsScreen}
          options={{ animation: 'fade', gestureEnabled: false }}
        />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
        <Stack.Screen name="RewardsWallet" component={RewardsWalletScreen} />
        <Stack.Screen name="SettingsPrivacy" component={SettingsPrivacyScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="AccountSecurity" component={AccountSecurityScreen} />
        <Stack.Screen name="LoginDevices" component={LoginDevicesScreen} />
        <Stack.Screen name="NotificationPrefs" component={NotificationPrefsScreen} />
        <Stack.Screen name="PrivacyVisibility" component={PrivacyVisibilityScreen} />
        <Stack.Screen name="BlockedAccounts" component={BlockedAccountsScreen} />
        <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen name="PoliciesLegal" component={PoliciesLegalScreen} />
        <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
        <Stack.Screen name="CreatePost" component={CreatePostScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
