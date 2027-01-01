import React, { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  Ban,
  Bell,
  Coins,
  CreditCard,
  FileText,
  Heart,
  HelpCircle,
  Info,
  Lock,
  LogOut,
  MapPin,
  Package,
  Shield,
  Smartphone,
  TicketPercent,
  User,
} from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingsMenuItem } from '../components/settings/SettingsMenuItem';
import { SettingsSearch } from '../components/settings/SettingsSearch';
import { SettingsSection } from '../components/settings/SettingsSection';
import { useAppState } from '../context/AppStateContext';
import { Colors, FontFamily, Radii } from '../theme';
import type { SettingsPrivacyScreenProps } from '../types/navigation';

interface MenuEntry {
  label: string;
  value?: string;
  icon: React.ReactNode;
  onPress: () => void;
}

/**
 * Settings & Privacy screen matching the middle panel of `k7t2tm.png`.
 * Groups: Account, Shopping & Payments, General & Support.
 * Intentionally excludes Creator Tools and Community (Community is its own main tab).
 */
export const SettingsPrivacyScreen: React.FC<SettingsPrivacyScreenProps> = ({
  navigation,
}) => {
  const { signOut } = useAppState();
  const [query, setQuery] = useState('');

  const groups = useMemo<Array<{ title: string; items: MenuEntry[] }>>(
    () => [
      {
        title: 'Account',
        items: [
          {
            label: 'Edit Profile',
            icon: <User size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('EditProfile'),
          },
          {
            label: 'Account & Security',
            icon: <Shield size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('AccountSecurity'),
          },
          {
            label: 'Login & Devices',
            icon: <Smartphone size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('LoginDevices'),
          },
          {
            label: 'Notification Preferences',
            icon: <Bell size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('NotificationPrefs'),
          },
          {
            label: 'Privacy & Visibility',
            icon: <Lock size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('PrivacyVisibility'),
          },
          {
            label: 'Blocked Accounts',
            icon: <Ban size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('BlockedAccounts'),
          },
        ],
      },
      {
        title: 'Shopping & Payments',
        items: [
          {
            label: 'My Orders',
            icon: <Package size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('MyOrders'),
          },
          {
            label: 'Wishlist',
            icon: <Heart size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('RewardsWallet', { initialTab: 'Wishlist' }),
          },
          {
            label: 'My Points & Rewards',
            icon: <Coins size={19} color="#F5A623" strokeWidth={2} />,
            onPress: () => navigation.navigate('RewardsWallet', { initialTab: 'Points' }),
          },
          {
            label: 'Coupons & Offers',
            icon: <TicketPercent size={19} color="#E62E4D" strokeWidth={1.9} />,
            onPress: () => navigation.navigate('RewardsWallet', { initialTab: 'Coupons' }),
          },
          {
            label: 'Saved Addresses',
            icon: <MapPin size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('SavedAddresses'),
          },
          {
            label: 'Payment Methods',
            icon: <CreditCard size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('PaymentMethods'),
          },
        ],
      },
      {
        title: 'General & Support',
        items: [
          {
            label: 'About DROPLINE',
            icon: <Info size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('PoliciesLegal', { focusAbout: true }),
          },
          {
            label: 'Policies & Legal',
            icon: <FileText size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('PoliciesLegal'),
          },
          {
            label: 'Help & Support',
            icon: <HelpCircle size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () => navigation.navigate('HelpSupport'),
          },
          {
            label: 'App Info',
            value: 'v1.0.0',
            icon: <Info size={19} color={Colors.dark} strokeWidth={1.9} />,
            onPress: () =>
              Alert.alert(
                'App Information',
                'DROPLINE Mobile Demo\nVersion: 1.0.0\nBuild: 2027.01.01 (Expo SDK 58)\n© 2027 DROPLINE (Frontend Preview)',
              ),
          },
        ],
      },
    ],
    [navigation],
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => item.label.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out of DROPLINE?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          signOut();
          navigation.reset({ index: 0, routes: [{ name: 'MobileSignIn' }] });
        },
      },
    ]);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <SettingsHeader
            title="Settings & Privacy"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.searchWrap}>
            <SettingsSearch value={query} onChangeText={setQuery} />
          </View>

          {filteredGroups.map((group) => (
            <SettingsSection key={group.title} title={group.title}>
              {group.items.map((item, idx) => (
                <SettingsMenuItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                  isLast={idx === group.items.length - 1}
                  onPress={item.onPress}
                />
              ))}
            </SettingsSection>
          ))}

          {filteredGroups.length === 0 ? (
            <Text style={styles.emptyText}>No settings match “{query}”.</Text>
          ) : null}

          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutBtn,
              pressed && { backgroundColor: Colors.peach },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Log Out"
          >
            <LogOut size={18} color={Colors.coral} strokeWidth={2.2} />
            <Text style={styles.logoutText}>Log Out</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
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
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  searchWrap: {
    marginTop: 4,
    marginBottom: 4,
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.secondaryText,
    paddingVertical: 28,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1.3,
    borderColor: Colors.coralBorder,
    marginTop: 22,
  },
  logoutText: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Colors.coral,
  },
});
