import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { CreditCard, ShieldCheck, Smartphone } from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { Colors, FontFamily, Radii } from '../theme';
import type { PaymentMethodsScreenProps } from '../types/navigation';

export const PaymentMethodsScreen: React.FC<PaymentMethodsScreenProps> = ({
  navigation,
}) => {
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Payment Methods"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.noticeCard}>
            <ShieldCheck size={20} color={Colors.coral} />
            <Text style={styles.noticeText}>
              Frontend demo only — no real cards, UPI apps, or payment gateways are linked.
            </Text>
          </View>

          <View style={styles.list}>
            <View style={styles.card}>
              <Smartphone size={22} color={Colors.coral} />
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>UPI (Demo Placeholder)</Text>
                <Text style={styles.sub}>priya@exampleupi</Text>
              </View>
            </View>
            <View style={styles.card}>
              <CreditCard size={22} color={Colors.dark} />
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>Saved Card (Demo Placeholder)</Text>
                <Text style={styles.sub}>•••• •••• •••• 4242</Text>
              </View>
            </View>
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
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.peachSoft,
    borderRadius: Radii.card,
    padding: 14,
    marginTop: 8,
  },
  noticeText: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.dark,
  },
  list: { gap: 10, marginTop: 14 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  title: { fontFamily: FontFamily.bold, fontSize: 14.5, color: Colors.dark },
  sub: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginTop: 2,
  },
});
