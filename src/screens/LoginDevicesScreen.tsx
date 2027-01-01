import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MonitorSmartphone, Smartphone } from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { Colors, FontFamily, Radii } from '../theme';
import type { LoginDevicesScreenProps } from '../types/navigation';

export const LoginDevicesScreen: React.FC<LoginDevicesScreenProps> = ({ navigation }) => {
  const { devices, logoutDevice } = useAppState();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Login & Devices"
            onBack={() => navigation.goBack()}
          />

          <Text style={styles.sub}>
            Manage simulated active sessions signed into your DROPLINE account.
          </Text>

          <View style={styles.list}>
            {devices.map((device) => (
              <View key={device.id} style={styles.card}>
                <View style={styles.iconTile}>
                  {device.deviceName.includes('Chrome') ? (
                    <MonitorSmartphone size={22} color={Colors.coral} />
                  ) : (
                    <Smartphone size={22} color={Colors.coral} />
                  )}
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.deviceName}>{device.deviceName}</Text>
                    {device.isCurrent ? (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentText}>This Device</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.meta}>{device.platform}</Text>
                  <Text style={styles.meta}>
                    {device.location} · {device.lastActive}
                  </Text>
                </View>

                {!device.isCurrent ? (
                  <Pressable
                    onPress={() =>
                      Alert.alert('Log Out Device', `Sign out ${device.deviceName}?`, [
                        { text: 'Cancel', style: 'cancel' },
                        {
                          text: 'Log Out',
                          style: 'destructive',
                          onPress: () => logoutDevice(device.id),
                        },
                      ])
                    }
                    style={styles.logoutPill}
                  >
                    <Text style={styles.logoutText}>Log Out</Text>
                  </Pressable>
                ) : null}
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
  sub: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 4,
    marginBottom: 14,
  },
  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F2E7E2',
    gap: 12,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  deviceName: { fontFamily: FontFamily.bold, fontSize: 14.5, color: Colors.dark },
  currentBadge: {
    backgroundColor: '#E8F7EE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  currentText: { fontFamily: FontFamily.bold, fontSize: 10, color: '#168B47' },
  meta: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  logoutPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#FEF3F2',
    borderWidth: 1,
    borderColor: '#FECDCA',
  },
  logoutText: { fontFamily: FontFamily.bold, fontSize: 11.8, color: '#D92D20' },
});
