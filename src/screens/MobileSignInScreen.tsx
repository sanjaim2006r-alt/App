import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  Check,
  ChevronDown,
  Coins,
  Gift,
  Lock,
  PlayCircle,
  ShoppingBag,
  Zap,
} from 'lucide-react-native';
import {
  BrandLogo,
  CountryFlag,
  CountryPickerModal,
  IvoryWaveBackground,
} from '../components';
import { useAppState } from '../context/AppStateContext';
import { DEFAULT_COUNTRY } from '../data/countries';
import { sanitizeDigits, validatePhoneNumber } from '../data/mockAuth';
import { IMG } from '../data/mockCatalog';
import { Colors, FontFamily, Layout, Radii, Shadows } from '../theme';
import type { CountryOption } from '../types/auth';
import type { MobileSignInScreenProps } from '../types/navigation';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function formatPhoneInput(digits: string, iso2: string): string {
  if (iso2 === 'IN' && digits.length > 5) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return digits;
}

/**
 * Reference 01 – DROPLINE Mobile Sign-In Screen ("Sign In In One Tap").
 * Entry screen on app launch. Frontend-only simulated sign-in that navigates straight to Home.
 */
export const MobileSignInScreen: React.FC<MobileSignInScreenProps> = ({ navigation }) => {
  const { width, height } = useWindowDimensions();
  const isCompact = height < 740;
  const contentWidth = Math.min(width, Layout.maxContentWidth);
  const { signInInstant } = useAppState();
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const [country, setCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const [phoneDigits, setPhoneDigits] = useState('9876543210');
  const [pickerVisible, setPickerVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const btnScale = useSharedValue(1);
  const btnAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: btnScale.value }],
  }));

  const isPhoneValid = validatePhoneNumber(phoneDigits, country) === null;

  const handleChangePhone = (raw: string) => {
    const cleaned = sanitizeDigits(raw).slice(0, country.maxLength);
    setPhoneDigits(cleaned);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSelectCountry = (next: CountryOption) => {
    setCountry(next);
    setPhoneDigits((prev) => prev.slice(0, next.maxLength));
    setErrorMsg(null);
  };

  const handleSignIn = () => {
    Keyboard.dismiss();
    const validationError = validatePhoneNumber(phoneDigits, country);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    setIsSigningIn(true);
    setTimeout(() => {
      signInInstant(phoneDigits, country);
      setIsSigningIn(false);
      navigation.replace('MainTabs', { initialTab: 'Home' });
    }, 520);
  };

  const heroImageWidth = Math.round(contentWidth * 0.56);
  const heroHeight = isCompact ? 290 : Math.min(358, height * 0.43);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <IvoryWaveBackground variant="login" />

      {/* Right-aligned editorial fashion hero seamlessly faded into warm ivory */}
      <View
        style={[
          styles.heroPhotoWrap,
          { width: heroImageWidth, height: heroHeight },
        ]}
        pointerEvents="none"
      >
        <Image
          source={IMG.heroWoman}
          style={styles.heroPhoto}
          resizeMode="cover"
        />
        {/* Left fade into ivory behind logo & headline */}
        <LinearGradient
          colors={[Colors.ivory, 'rgba(255, 249, 246, 0.85)', 'rgba(255, 249, 246, 0)']}
          start={{ x: 0, y: 0.45 }}
          end={{ x: 0.55, y: 0.45 }}
          style={StyleSheet.absoluteFill}
        />
        {/* Bottom fade into ivory right above the phone input */}
        <LinearGradient
          colors={['rgba(255, 249, 246, 0)', 'rgba(255, 249, 246, 0.72)', Colors.ivory]}
          start={{ x: 0.5, y: 0.62 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View style={[styles.inner, { width: contentWidth }]}>
                {/* Top logo + editorial copy area */}
                <View>
                  <View style={[styles.logoBlock, isCompact && styles.logoBlockCompact]}>
                    <BrandLogo
                      variant="light"
                      scale={isCompact ? 0.9 : 1.0}
                      showTagline
                      showUnderline
                      align="left"
                    />
                    <View style={styles.underlineAlign} />
                  </View>

                  <View style={[styles.headingBlock, isCompact && styles.headingBlockCompact]}>
                    <Text
                      style={[styles.heading, isCompact && styles.headingCompact]}
                      accessibilityRole="header"
                    >
                      Sign In{'\n'}In{' '}
                      <Text style={styles.headingAccent}>One Tap</Text>
                    </Text>
                    <Text style={styles.subtitle}>
                      Enter your mobile number and{'\n'}instantly sign in to DROPLINE
                    </Text>
                  </View>
                </View>

                {/* Form & feature indicators */}
                <View style={styles.bottomSection}>
                  {/* Mobile number input with +91 and green valid check */}
                  <Pressable
                    onPress={() => inputRef.current?.focus()}
                    style={[
                      styles.phoneCard,
                      isFocused && styles.phoneCardFocused,
                      Boolean(errorMsg) && styles.phoneCardError,
                    ]}
                  >
                    <Pressable
                      onPress={() => {
                        Keyboard.dismiss();
                        setPickerVisible(true);
                      }}
                      style={({ pressed }) => [
                        styles.countryBtn,
                        pressed && { opacity: 0.65 },
                      ]}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={`Selected country ${country.name} ${country.dialCode}`}
                    >
                      <CountryFlag country={country} width={26} />
                      <Text style={styles.dialCode}>{country.dialCode}</Text>
                      <ChevronDown size={16} color={Colors.dark} strokeWidth={2.2} />
                    </Pressable>

                    <View style={styles.divider} />

                    <TextInput
                      ref={inputRef}
                      value={formatPhoneInput(phoneDigits, country.iso2)}
                      onChangeText={handleChangePhone}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="98765 43210"
                      placeholderTextColor={Colors.placeholder}
                      keyboardType="number-pad"
                      returnKeyType="done"
                      onSubmitEditing={handleSignIn}
                      maxLength={country.maxLength + 2}
                      style={styles.input}
                      accessibilityLabel="Mobile number input"
                    />

                    {isPhoneValid ? (
                      <View
                        style={styles.validBadge}
                        accessibilityLabel="Valid mobile number"
                      >
                        <Check size={14} color={Colors.white} strokeWidth={3} />
                      </View>
                    ) : null}
                  </Pressable>

                  {errorMsg ? (
                    <Text style={styles.errorText} accessibilityLiveRegion="polite">
                      {errorMsg}
                    </Text>
                  ) : null}

                  {/* Sign In Instantly coral pill CTA */}
                  <AnimatedPressable
                    onPress={handleSignIn}
                    onPressIn={() => {
                      btnScale.value = withSpring(0.975, { damping: 16, stiffness: 320 });
                    }}
                    onPressOut={() => {
                      btnScale.value = withSpring(1, { damping: 16, stiffness: 280 });
                    }}
                    disabled={isSigningIn}
                    style={[styles.ctaBtn, Shadows.button, btnAnimStyle]}
                    accessibilityRole="button"
                    accessibilityLabel="Sign In Instantly"
                  >
                    {isSigningIn ? (
                      <ActivityIndicator color={Colors.white} size="small" />
                    ) : (
                      <View style={styles.ctaContent}>
                        <Zap size={19} color={Colors.white} fill={Colors.white} />
                        <Text style={styles.ctaText}>Sign In Instantly</Text>
                      </View>
                    )}
                  </AnimatedPressable>

                  {/* No OTP • No Password • Quick & Secure pill */}
                  <View style={styles.infoPill}>
                    <Lock size={14} color={Colors.coral} strokeWidth={2.2} />
                    <Text style={styles.infoText}>
                      No OTP <Text style={styles.dot}>•</Text> No Password{' '}
                      <Text style={styles.dot}>•</Text> Quick &amp; Secure
                    </Text>
                  </View>
                  <Text style={styles.demoNote}>
                    Demo preview · Simulated frontend sign-in only (no backend auth)
                  </Text>

                  {/* Four Feature Indicators: Shop, Create, Earn, Redeem */}
                  <View style={[styles.featuresRow, isCompact && styles.featuresRowCompact]}>
                    <View style={styles.featureItem}>
                      <View style={[styles.featureTile, { backgroundColor: '#FFEFE9' }]}>
                        <ShoppingBag size={22} color={Colors.coral} strokeWidth={2} />
                      </View>
                      <Text style={styles.featureLabel}>Shop</Text>
                    </View>

                    <View style={styles.featureDivider} />

                    <View style={styles.featureItem}>
                      <View style={[styles.featureTile, { backgroundColor: '#FCECF0' }]}>
                        <PlayCircle size={22} color="#D82B5E" strokeWidth={2} />
                      </View>
                      <Text style={styles.featureLabel}>Create</Text>
                    </View>

                    <View style={styles.featureDivider} />

                    <View style={styles.featureItem}>
                      <View style={[styles.featureTile, { backgroundColor: '#FFF3DF' }]}>
                        <Coins size={22} color="#E69500" strokeWidth={2} />
                      </View>
                      <Text style={styles.featureLabel}>Earn</Text>
                    </View>

                    <View style={styles.featureDivider} />

                    <View style={styles.featureItem}>
                      <View style={[styles.featureTile, { backgroundColor: '#FFEFE9' }]}>
                        <Gift size={22} color={Colors.coral} strokeWidth={2} />
                      </View>
                      <Text style={styles.featureLabel}>Redeem</Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>

      <CountryPickerModal
        visible={pickerVisible}
        selected={country}
        onSelect={handleSelectCountry}
        onClose={() => setPickerVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.ivory,
  },
  heroPhotoWrap: {
    position: 'absolute',
    top: 26,
    right: -12,
    overflow: 'hidden',
  },
  heroPhoto: {
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 18,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingX,
  },
  logoBlock: {
    marginTop: 16,
    alignItems: 'flex-start',
  },
  logoBlockCompact: {
    marginTop: 6,
  },
  underlineAlign: {
    height: 1,
  },
  headingBlock: {
    marginTop: 64,
    maxWidth: '64%',
  },
  headingBlockCompact: {
    marginTop: 42,
  },
  heading: {
    fontFamily: FontFamily.extraBold,
    fontSize: 33,
    lineHeight: 38,
    color: Colors.dark,
    letterSpacing: -0.7,
  },
  headingCompact: {
    fontSize: 29,
    lineHeight: 34,
  },
  headingAccent: {
    color: Colors.coral,
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.bodyText,
    marginTop: 10,
  },
  bottomSection: {
    marginTop: 28,
  },
  phoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 18,
    height: 58,
    paddingHorizontal: 14,
    borderWidth: 1.3,
    borderColor: Colors.coralBorder,
  },
  phoneCardFocused: {
    borderColor: Colors.coral,
    borderWidth: 1.8,
  },
  phoneCardError: {
    borderColor: Colors.error,
  },
  countryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    paddingVertical: 6,
  },
  dialCode: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Colors.dark,
    marginLeft: 8,
    marginRight: 4,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.divider,
    marginRight: 12,
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamily.semiBold,
    fontSize: 16.5,
    color: Colors.dark,
    letterSpacing: 0.3,
    paddingVertical: 0,
    paddingRight: 4,
  },
  validBadge: {
    width: 24,
    height: 24,
    flexShrink: 0,
    borderRadius: 12,
    backgroundColor: '#199A3B',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  errorText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.error,
    marginTop: 6,
    marginLeft: 6,
  },
  ctaBtn: {
    height: 56,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  ctaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ctaText: {
    fontFamily: FontFamily.bold,
    fontSize: 16.5,
    color: Colors.white,
  },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.peachSoft,
    borderRadius: Radii.pill,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 16,
  },
  infoText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.dark,
  },
  dot: {
    color: Colors.coral,
    fontFamily: FontFamily.extraBold,
  },
  demoNote: {
    fontFamily: FontFamily.regular,
    fontSize: 10.5,
    color: Colors.secondaryText,
    textAlign: 'center',
    marginTop: 6,
  },
  featuresRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
    paddingBottom: 6,
  },
  featuresRowCompact: {
    marginTop: 20,
  },
  featureItem: {
    flex: 1,
    alignItems: 'center',
  },
  featureTile: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Colors.dark,
  },
  featureDivider: {
    width: 1,
    height: 50,
    backgroundColor: Colors.dividerLight,
  },
});
