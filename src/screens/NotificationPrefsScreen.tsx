import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { Colors, FontFamily, Radii } from '../theme';
import type { NotificationPrefs } from '../types/social';
import type { NotificationPrefsScreenProps } from '../types/navigation';

const PREF_ROWS: Array<{
  key: keyof NotificationPrefs;
  title: string;
  desc: string;
}> = [
  { key: 'orderUpdates', title: 'Order Updates', desc: 'Shipping, delivery, and return alerts' },
  { key: 'likes', title: 'Likes', desc: 'When shoppers like your posts or Reels' },
  { key: 'newFollowers', title: 'New Followers', desc: 'Alerts when someone follows your profile' },
  { key: 'reelActivity', title: 'Reel Activity', desc: 'Views milestones & product-linked saves' },
  { key: 'shoppingRewards', title: 'Shopping Rewards', desc: 'Pending & approved points updates' },
  { key: 'promotional', title: 'Promotional Notifications', desc: 'Sales, coupons, and seasonal drops' },
];

export const NotificationPrefsScreen: React.FC<NotificationPrefsScreenProps> = ({
  navigation,
}) => {
  const { notificationPrefs, updateNotificationPrefs } = useAppState();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Notification Preferences"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.card}>
            {PREF_ROWS.map((row, idx) => (
              <View
                key={row.key}
                style={[styles.row, idx < PREF_ROWS.length - 1 && styles.border]}
              >
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.title}>{row.title}</Text>
                  <Text style={styles.desc}>{row.desc}</Text>
                </View>
                <Switch
                  value={notificationPrefs[row.key]}
                  onValueChange={(val) => updateNotificationPrefs({ [row.key]: val })}
                  trackColor={{ false: '#E5D8D2', true: '#FF9E8E' }}
                  thumbColor={notificationPrefs[row.key] ? Colors.coral : '#FFFFFF'}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.ivory },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: '#F2E7E2',
    marginTop: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  border: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F0E6E2',
  },
  title: { fontFamily: FontFamily.bold, fontSize: 14.5, color: Colors.dark },
  desc: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.secondaryText,
    marginTop: 2,
  },
});
