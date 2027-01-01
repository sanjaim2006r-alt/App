import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { KeyRound, Phone, RefreshCcw, ShieldCheck, Trash2 } from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingsMenuItem } from '../components/settings/SettingsMenuItem';
import { SettingsSection } from '../components/settings/SettingsSection';
import { useAppState } from '../context/AppStateContext';
import { formatDisplayPhone } from '../data/mockAuth';
import { Colors, FontFamily, Radii } from '../theme';
import type { AccountSecurityScreenProps } from '../types/navigation';

export const AccountSecurityScreen: React.FC<AccountSecurityScreenProps> = ({
  navigation,
}) => {
  const { country, phoneNumber, profile } = useAppState();
  const [passkeyEnabled, setPasskeyEnabled] = useState(true);
  const formattedPhone = formatDisplayPhone(country, phoneNumber);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Account & Security"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.heroCard}>
            <ShieldCheck size={28} color={Colors.coral} strokeWidth={2.2} />
            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>Security Overview (Demo)</Text>
              <Text style={styles.heroSub}>
                Simulated settings only. No real authentication backend is connected.
              </Text>
            </View>
          </View>

          <SettingsSection title="Account Information">
            <SettingsMenuItem
              icon={<Phone size={18} color={Colors.dark} />}
              label="Registered Mobile"
              value={formattedPhone}
              onPress={() =>
                Alert.alert('Mobile Number', `Registered demo number: ${formattedPhone}`)
              }
            />
            <SettingsMenuItem
              icon={<KeyRound size={18} color={Colors.dark} />}
              label="Passkey & Sign-In"
              value={passkeyEnabled ? 'Enabled (Demo)' : 'Disabled'}
              onPress={() => setPasskeyEnabled((p) => !p)}
            />
            <SettingsMenuItem
              icon={<RefreshCcw size={18} color={Colors.dark} />}
              label="Account Recovery"
              value={profile.email}
              isLast
              onPress={() =>
                Alert.alert(
                  'Account Recovery',
                  `Demo recovery contact: ${profile.email}`,
                )
              }
            />
          </SettingsSection>

          <Pressable
            onPress={() =>
              Alert.alert(
                'Delete Account Request',
                'In a production app this would initiate account deletion after verification. No data is removed in this demo.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Understand', style: 'destructive' },
                ],
              )
            }
            style={styles.deleteBtn}
          >
            <Trash2 size={17} color="#D92D20" />
            <Text style={styles.deleteText}>Request Account Deletion</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.ivory },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.peachSoft,
    padding: 15,
    borderRadius: Radii.card,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#FCE0D6',
  },
  heroTitle: { fontFamily: FontFamily.extraBold, fontSize: 15, color: Colors.dark },
  heroSub: {
    fontFamily: FontFamily.medium,
    fontSize: 12.2,
    color: Colors.bodyText,
    marginTop: 2,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: '#FEF3F2',
    borderWidth: 1,
    borderColor: '#FECDCA',
    marginTop: 24,
  },
  deleteText: { fontFamily: FontFamily.bold, fontSize: 14, color: '#D92D20' },
});
