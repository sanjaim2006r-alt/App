import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Coins,
  LogOut,
  ShoppingBag,
  Sparkles,
} from 'lucide-react-native';
import { DroplineWordmark, IvoryWaveBackground } from '../components';
import { Colors, FontFamily, Layout, Radii, Shadows, Spacing, Typography } from '../theme';
import type { HomeScreenProps } from '../types/navigation';

/**
 * Placeholder DROPLINE Home Screen shown after completing auth & account setup.
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, route }) => {
  const { userName, userRole, fullPhoneNumber } = route.params;

  const handleSignOut = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MobileLogin' }],
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <IvoryWaveBackground variant="login" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topBar}>
            <DroplineWordmark variant="light" scale={0.78} showTagline={false} showUnderline={false} />
            <View style={styles.roleBadge}>
              <Sparkles size={13} color={Colors.coral} />
              <Text style={styles.roleBadgeText}>{userRole}</Text>
            </View>
          </View>

          <View style={[styles.welcomeCard, Shadows.card]}>
            <Text style={styles.welcomeLabel}>Welcome to DROPLINE</Text>
            <Text style={styles.welcomeName}>{userName}</Text>
            <Text style={styles.welcomePhone}>{fullPhoneNumber}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <ShoppingBag size={18} color={Colors.coral} />
                <Text style={styles.statValue}>0</Text>
                <Text style={styles.statLabel}>Orders</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Coins size={18} color={Colors.earnIcon} />
                <Text style={styles.statValue}>100</Text>
                <Text style={styles.statLabel}>Bonus Coins</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Trending Edits</Text>
          <View style={styles.editorialGrid}>
            <View style={[styles.editorialCardLarge, Shadows.card]}>
              <Image
                source={require('../../assets/images/hero_woman.jpg')}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.cardCaption}>
                <Text style={styles.cardCaptionText}>Festive Silk Sarees</Text>
              </View>
            </View>
            <View style={styles.editorialSideCol}>
              <View style={[styles.editorialCardSmall, Shadows.card]}>
                <Image
                  source={require('../../assets/images/hero_man.jpg')}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <View style={styles.cardCaption}>
                  <Text style={styles.cardCaptionText}>Linen Edit</Text>
                </View>
              </View>
              <View style={[styles.editorialCardSmall, Shadows.card]}>
                <Image
                  source={require('../../assets/images/hero_saree.jpg')}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <View style={styles.cardCaption}>
                  <Text style={styles.cardCaptionText}>Zari Drops</Text>
                </View>
              </View>
            </View>
          </View>

          <Pressable
            onPress={handleSignOut}
            style={({ pressed }) => [
              styles.signOutBtn,
              pressed && { backgroundColor: Colors.peach },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Sign out and return to login"
          >
            <LogOut size={18} color={Colors.coral} strokeWidth={2.2} />
            <Text style={styles.signOutText}>Sign Out & Test Auth Flow Again</Text>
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
  scrollContent: {
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: 12,
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.peach,
  },
  roleBadgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.coral,
  },
  welcomeCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.heroCard,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.dividerLight,
  },
  welcomeLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Colors.coral,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  welcomeName: {
    ...Typography.screenTitle,
    color: Colors.dark,
    marginTop: 4,
  },
  welcomePhone: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerLight,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.dividerLight,
  },
  statValue: {
    fontFamily: FontFamily.extraBold,
    fontSize: 20,
    color: Colors.dark,
  },
  statLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.secondaryText,
  },
  sectionTitle: {
    ...Typography.sectionTitle,
    color: Colors.dark,
    marginBottom: 12,
  },
  editorialGrid: {
    flexDirection: 'row',
    gap: 12,
    height: 240,
    marginBottom: 26,
  },
  editorialCardLarge: {
    flex: 1.25,
    borderRadius: Radii.card,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
  },
  editorialSideCol: {
    flex: 1,
    gap: 12,
  },
  editorialCardSmall: {
    flex: 1,
    borderRadius: Radii.card,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardCaption: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(23, 23, 23, 0.62)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  cardCaptionText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11.5,
    color: Colors.white,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.peachSoft,
    borderRadius: Radii.pill,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.coralBorderLight,
  },
  signOutText: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Colors.coral,
  },
});
