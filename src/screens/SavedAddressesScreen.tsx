import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MapPin, Plus } from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { INITIAL_ADDRESSES } from '../data/mockSocial';
import { Colors, FontFamily, Radii } from '../theme';
import type { SavedAddressesScreenProps } from '../types/navigation';

export const SavedAddressesScreen: React.FC<SavedAddressesScreenProps> = ({
  navigation,
}) => {
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Saved Addresses"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.list}>
            {INITIAL_ADDRESSES.map((addr) => (
              <View key={addr.id} style={styles.card}>
                <View style={styles.topRow}>
                  <View style={styles.labelRow}>
                    <MapPin size={16} color={Colors.coral} />
                    <Text style={styles.label}>{addr.label}</Text>
                  </View>
                  {addr.isDefault ? (
                    <View style={styles.defaultPill}>
                      <Text style={styles.defaultText}>Default</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.recipient}>{addr.recipient}</Text>
                <Text style={styles.line}>{addr.line}</Text>
                <Text style={styles.phone}>{addr.phone}</Text>
              </View>
            ))}
          </View>

          <Pressable
            onPress={() =>
              Alert.alert('Add Address', 'Demo mode: address creation is simulated locally.')
            }
            style={styles.addBtn}
          >
            <Plus size={18} color={Colors.coral} strokeWidth={2.4} />
            <Text style={styles.addText}>Add New Address</Text>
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
  list: { gap: 12, marginTop: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { fontFamily: FontFamily.extraBold, fontSize: 14.5, color: Colors.dark },
  defaultPill: {
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  defaultText: { fontFamily: FontFamily.bold, fontSize: 10.5, color: Colors.coral },
  recipient: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.dark,
    marginTop: 8,
  },
  line: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.bodyText,
    marginTop: 2,
    lineHeight: 18,
  },
  phone: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginTop: 4,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1.2,
    borderColor: Colors.coralBorderLight,
    marginTop: 18,
  },
  addText: { fontFamily: FontFamily.bold, fontSize: 14, color: Colors.coral },
});
