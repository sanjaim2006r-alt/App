import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ban } from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingsMenuItem } from '../components/settings/SettingsMenuItem';
import { SettingsSection } from '../components/settings/SettingsSection';
import { useAppState } from '../context/AppStateContext';
import { Colors, FontFamily, Radii } from '../theme';
import type { PrivacyPrefs } from '../types/social';
import type { PrivacyVisibilityScreenProps } from '../types/navigation';

const FOLLOW_OPTIONS: PrivacyPrefs['whoCanFollow'][] = [
  'Everyone',
  'Friends of Friends',
  'No One',
];

const VIEW_OPTIONS: PrivacyPrefs['whoCanViewContent'][] = [
  'Everyone',
  'Followers Only',
];

export const PrivacyVisibilityScreen: React.FC<PrivacyVisibilityScreenProps> = ({
  navigation,
}) => {
  const { privacyPrefs, blockedUsers, updatePrivacyPrefs } = useAppState();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Privacy & Visibility"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.card}>
            <View style={[styles.toggleRow, styles.border]}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={styles.title}>Private Profile</Text>
                <Text style={styles.desc}>
                  Only approved followers see your full posts and collections.
                </Text>
              </View>
              <Switch
                value={privacyPrefs.isPrivateProfile}
                onValueChange={(v) => updatePrivacyPrefs({ isPrivateProfile: v })}
                trackColor={{ false: '#E5D8D2', true: '#FF9E8E' }}
                thumbColor={privacyPrefs.isPrivateProfile ? Colors.coral : '#FFFFFF'}
              />
            </View>
            <View style={styles.toggleRow}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={styles.title}>Profile Visibility in Search</Text>
                <Text style={styles.desc}>
                  Allow shoppers to discover your username in search results.
                </Text>
              </View>
              <Switch
                value={privacyPrefs.showProfileInSearch}
                onValueChange={(v) => updatePrivacyPrefs({ showProfileInSearch: v })}
                trackColor={{ false: '#E5D8D2', true: '#FF9E8E' }}
                thumbColor={privacyPrefs.showProfileInSearch ? Colors.coral : '#FFFFFF'}
              />
            </View>
          </View>

          <Text style={styles.groupLabel}>Who Can Follow You</Text>
          <View style={styles.chipsRow}>
            {FOLLOW_OPTIONS.map((opt) => {
              const active = privacyPrefs.whoCanFollow === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => updatePrivacyPrefs({ whoCanFollow: opt })}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && { color: Colors.white }]}>
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.groupLabel}>Who Can View Content</Text>
          <View style={styles.chipsRow}>
            {VIEW_OPTIONS.map((opt) => {
              const active = privacyPrefs.whoCanViewContent === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => updatePrivacyPrefs({ whoCanViewContent: opt })}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && { color: Colors.white }]}>
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <SettingsSection title="Blocked Users">
            <SettingsMenuItem
              icon={<Ban size={18} color={Colors.dark} />}
              label="Blocked Accounts"
              value={`${blockedUsers.length} users`}
              isLast
              onPress={() => navigation.navigate('BlockedAccounts')}
            />
          </SettingsSection>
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
  toggleRow: {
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
  groupLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 4,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5D8D2',
  },
  chipActive: { backgroundColor: Colors.coral, borderColor: Colors.coral },
  chipText: { fontFamily: FontFamily.semiBold, fontSize: 12.8, color: Colors.dark },
});
