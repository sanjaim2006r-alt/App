import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ShieldCheck, ShoppingBag, X } from 'lucide-react-native';
import { AboutBrandCard } from '../components/policies/AboutBrandCard';
import { PolicyCard } from '../components/policies/PolicyCard';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { MOCK_POLICIES } from '../data/mockSocial';
import { Colors, FontFamily, Radii, Spacing } from '../theme';
import type { PoliciesLegalScreenProps } from '../types/navigation';
import type { PolicyItem } from '../types/social';

export const PoliciesLegalScreen: React.FC<PoliciesLegalScreenProps> = ({
  navigation,
  route,
}) => {
  const insets = useSafeAreaInsets();
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(null);
  const [aboutOpen, setAboutOpen] = useState(Boolean(route.params?.focusAbout));

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <SettingsHeader
            title="Policies & Legal"
            onBack={() => navigation.goBack()}
          />

          {/* Introductory Hero Card matching right panel of k7t2tm.png */}
          <View style={styles.introCard}>
            <View style={styles.introCopy}>
              <Text style={styles.introTitle}>Our Policies</Text>
              <Text style={styles.introDesc}>
                Understand how DROPLINE works, protects your data and ensures a
                safe shopping experience.
              </Text>
            </View>
            <View style={styles.introArt}>
              <View style={styles.shieldCircle}>
                <ShieldCheck size={34} color={Colors.white} strokeWidth={2.2} />
              </View>
              <View style={styles.bagMini}>
                <ShoppingBag size={16} color={Colors.white} strokeWidth={2.2} />
              </View>
            </View>
          </View>

          <Text style={styles.demoBanner}>
            Note: Placeholder policy summaries for frontend demonstration only.
          </Text>

          <View style={styles.list}>
            {MOCK_POLICIES.map((policy) => (
              <PolicyCard
                key={policy.id}
                policy={policy}
                onPress={() => setSelectedPolicy(policy)}
              />
            ))}

            <AboutBrandCard onPress={() => setAboutOpen(true)} />
          </View>

          {/* App Information Footer Card */}
          <View style={styles.appInfoCard}>
            <Text style={styles.appInfoTitle}>App Information</Text>
            <Text style={styles.appInfoRow}>App Version: 1.0.0</Text>
            <Text style={styles.appInfoRow}>Build: 2027.01.01 (Frontend Demo)</Text>
            <Text style={styles.appInfoRow}>© 2027 DROPLINE. All rights reserved.</Text>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Policy Detail Modal */}
      <Modal
        visible={Boolean(selectedPolicy)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedPolicy(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setSelectedPolicy(null)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 24) }]}>
            <View style={styles.handle} />
            {selectedPolicy ? (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.sheetHeader}>
                  <Text style={styles.sheetTitle}>{selectedPolicy.title}</Text>
                  <Pressable onPress={() => setSelectedPolicy(null)}>
                    <X size={20} color={Colors.dark} />
                  </Pressable>
                </View>
                <Text style={styles.effective}>{selectedPolicy.effectiveDate}</Text>
                {selectedPolicy.sections.map((s) => (
                  <View key={s.heading} style={styles.policySection}>
                    <Text style={styles.policyHeading}>{s.heading}</Text>
                    <Text style={styles.policyBody}>{s.body}</Text>
                  </View>
                ))}
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>

      {/* About DROPLINE Modal */}
      <Modal
        visible={aboutOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setAboutOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.scrim} onPress={() => setAboutOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 24) }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>About DROPLINE</Text>
              <Pressable onPress={() => setAboutOpen(false)}>
                <X size={20} color={Colors.dark} />
              </Pressable>
            </View>
            <View style={styles.policySection}>
              <Text style={styles.policyHeading}>Platform Overview</Text>
              <Text style={styles.policyBody}>
                DROPLINE unites fashion discovery, creator-led Reels, verified
                community posts, and rewarding shopping in one seamless mobile
                experience — Shop. Create. Share. Earn.
              </Text>
            </View>
            <View style={styles.policySection}>
              <Text style={styles.policyHeading}>Mission</Text>
              <Text style={styles.policyBody}>
                Empower everyday shoppers and independent style creators to share
                authentic fashion finds transparently.
              </Text>
            </View>
            <View style={styles.policySection}>
              <Text style={styles.policyHeading}>Vision</Text>
              <Text style={styles.policyBody}>
                Build India’s most trusted social-commerce fashion destination
                where every drape, review, and reel inspires confident choices.
              </Text>
            </View>
          </View>
        </View>
      </Modal>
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
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.peachSoft,
    borderRadius: 22,
    padding: 18,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#FCE0D6',
  },
  introCopy: {
    flex: 1,
    paddingRight: 10,
  },
  introTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 22,
    color: Colors.dark,
    letterSpacing: -0.4,
  },
  introDesc: {
    fontFamily: FontFamily.medium,
    fontSize: 12.8,
    lineHeight: 18,
    color: Colors.bodyText,
    marginTop: 5,
  },
  introArt: {
    width: 78,
    height: 78,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  shieldCircle: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFE08A',
  },
  bagMini: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.coral,
    borderWidth: 2,
    borderColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBanner: {
    fontFamily: FontFamily.medium,
    fontSize: 11.2,
    color: Colors.secondaryText,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  list: {
    gap: 10,
  },
  appInfoCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 15,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#F3E7E2',
    gap: 3,
  },
  appInfoTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 14,
    color: Colors.dark,
    marginBottom: 3,
  },
  appInfoRow: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.secondaryText,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18, 12, 10, 0.45)',
  },
  sheet: {
    backgroundColor: Colors.ivory,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
    maxHeight: '78%',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 99,
    backgroundColor: Colors.divider,
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  sheetTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 19,
    color: Colors.dark,
  },
  effective: {
    fontFamily: FontFamily.bold,
    fontSize: 11.5,
    color: Colors.coral,
    marginBottom: 12,
  },
  policySection: {
    marginBottom: 14,
  },
  policyHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Colors.dark,
    marginBottom: 4,
  },
  policyBody: {
    fontFamily: FontFamily.regular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.bodyText,
  },
});
