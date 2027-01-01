import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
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
import {
  ChevronDown,
  Coins,
  Gift,
  ShoppingBag,
  Video,
} from 'lucide-react-native';
import {
  CountryFlag,
  CountryPickerModal,
  DroplineWordmark,
  HeroEditorialCollage,
  IvoryWaveBackground,
  PrimaryButton,
} from '../components';
import { COUNTRIES, DEFAULT_COUNTRY } from '../data/countries';
import {
  sanitizeDigits,
  sendMockOtp,
  validatePhoneNumber,
} from '../data/mockAuth';
import {
  Colors,
  FontFamily,
  Layout,
  Radii,
  Spacing,
  Typography,
} from '../theme';
import type { CountryOption } from '../types/auth';
import type { MobileLoginScreenProps } from '../types/navigation';

/**
 * Screen 02 – DROPLINE Mobile Number Login
 * Warm ivory editorial aesthetic, layered fashion hero collage,
 * country code selector (+91 default), mobile input, OTP CTA, and 4-column benefits.
 */
export const MobileLoginScreen: React.FC<MobileLoginScreenProps> = ({
  navigation,
  route,
}) => {
  const { width, height } = useWindowDimensions();
  const isCompact = height < 740;
  const contentWidth = Math.min(width, Layout.maxContentWidth);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const [country, setCountry] = useState<CountryOption>(() => {
    const code = route.params?.countryCode;
    return COUNTRIES.find((c) => c.iso2 === code) ?? DEFAULT_COUNTRY;
  });
  const [phoneNumber, setPhoneNumber] = useState<string>(
    route.params?.prefillNumber ?? '',
  );
  const [pickerVisible, setPickerVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync prefill when navigating back via "Edit mobile number"
  useEffect(() => {
    if (route.params?.prefillNumber !== undefined) {
      setPhoneNumber(route.params.prefillNumber);
    }
    if (route.params?.countryCode) {
      const match = COUNTRIES.find((c) => c.iso2 === route.params?.countryCode);
      if (match) setCountry(match);
    }
  }, [route.params?.prefillNumber, route.params?.countryCode]);

  const handlePhoneChange = (text: string) => {
    const cleaned = sanitizeDigits(text).slice(0, country.maxLength);
    setPhoneNumber(cleaned);
    if (errorMsg) {
      setErrorMsg(null);
    }
  };

  const handleSelectCountry = (nextCountry: CountryOption) => {
    setCountry(nextCountry);
    setPhoneNumber((prev) => prev.slice(0, nextCountry.maxLength));
    setErrorMsg(null);
  };

  const handleContinue = async () => {
    Keyboard.dismiss();
    const validationError = validatePhoneNumber(phoneNumber, country);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      await sendMockOtp();
      navigation.navigate('OtpVerification', {
        phoneNumber,
        country,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreviewReel = () => {
    Alert.alert(
      'DROPLINE Reels',
      'Sign in with your mobile number to watch shoppable fashion reels, tag outfits, and earn rewards.',
    );
  };

  const wordmarkScale = isCompact ? 0.92 : 1;
  const heroHeight = isCompact ? 228 : Math.min(282, height * 0.34);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <IvoryWaveBackground variant="login" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 4 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContent,
                isCompact && styles.scrollContentCompact,
              ]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View style={[styles.inner, { width: contentWidth }]}>
                {/* Header Branding */}
                <View style={[styles.brandHeader, isCompact && styles.brandHeaderCompact]}>
                  <DroplineWordmark
                    variant="light"
                    scale={wordmarkScale}
                    showTagline
                    showUnderline
                  />
                </View>

                {/* Fashion Editorial Collage */}
                <View style={[styles.heroSection, isCompact && styles.heroSectionCompact]}>
                  <HeroEditorialCollage
                    availableWidth={contentWidth - 20}
                    height={heroHeight}
                    onPlayPress={handlePreviewReel}
                  />
                </View>

                {/* Editorial Heading */}
                <View style={styles.headingBlock}>
                  <Text
                    style={[
                      styles.heroTitle,
                      isCompact && styles.heroTitleCompact,
                    ]}
                    accessibilityRole="header"
                  >
                    Discover Fashion{'\n'}Create. Share.{' '}
                    <Text style={styles.heroTitleAccent}>Earn.</Text>
                  </Text>
                  <Text style={styles.subtitle}>
                    A Social Commerce Platform for{'\n'}Shoppers, Creators and Brands
                  </Text>
                </View>

                {/* Mobile Number Input & CTA */}
                <View style={styles.formBlock}>
                  <Pressable
                    onPress={() => inputRef.current?.focus()}
                    style={[
                      styles.phoneInputWrap,
                      isFocused && styles.phoneInputFocused,
                      Boolean(errorMsg) && styles.phoneInputError,
                    ]}
                  >
                    <Pressable
                      onPress={() => {
                        Keyboard.dismiss();
                        setPickerVisible(true);
                      }}
                      style={({ pressed }) => [
                        styles.countrySelector,
                        pressed && styles.countrySelectorPressed,
                      ]}
                      hitSlop={4}
                      accessibilityRole="button"
                      accessibilityLabel={`Selected country ${country.name} ${country.dialCode}. Tap to change.`}
                    >
                      <CountryFlag country={country} width={25} />
                      <Text style={styles.dialCode}>{country.dialCode}</Text>
                      <ChevronDown
                        size={16}
                        color={Colors.secondaryText}
                        strokeWidth={2.2}
                      />
                    </Pressable>

                    <View style={styles.verticalDivider} />

                    <TextInput
                      ref={inputRef}
                      value={phoneNumber}
                      onChangeText={handlePhoneChange}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder={country.placeholder}
                      placeholderTextColor={Colors.placeholder}
                      keyboardType="number-pad"
                      returnKeyType="done"
                      onSubmitEditing={handleContinue}
                      maxLength={country.maxLength}
                      autoComplete="tel-national"
                      textContentType="telephoneNumber"
                      style={styles.textInput}
                      accessibilityLabel="Mobile number input"
                      accessibilityHint={`Enter your ${country.minLength}-digit mobile number`}
                    />
                  </Pressable>

                  {errorMsg ? (
                    <Text
                      style={styles.errorText}
                      accessibilityLiveRegion="polite"
                    >
                      {errorMsg}
                    </Text>
                  ) : null}

                  <PrimaryButton
                    label="Continue with OTP"
                    onPress={handleContinue}
                    loading={isSubmitting}
                    style={styles.ctaButton}
                    accessibilityLabel="Continue with OTP"
                  />
                </View>

                {/* Bottom 4-Column Benefit Bar */}
                <View style={[styles.benefitsRow, isCompact && styles.benefitsRowCompact]}>
                  <View style={styles.benefitItem}>
                    <View style={[styles.benefitTile, { backgroundColor: Colors.shopBg }]}>
                      <ShoppingBag size={21} color={Colors.shopIcon} strokeWidth={2} />
                    </View>
                    <Text style={styles.benefitLabel}>Shop{'\n'}Products</Text>
                  </View>

                  <View style={styles.benefitDivider} />

                  <View style={styles.benefitItem}>
                    <View style={[styles.benefitTile, { backgroundColor: Colors.createBg }]}>
                      <Video size={21} color={Colors.createIcon} strokeWidth={2} />
                    </View>
                    <Text style={styles.benefitLabel}>Create{'\n'}Reels & Posts</Text>
                  </View>

                  <View style={styles.benefitDivider} />

                  <View style={styles.benefitItem}>
                    <View style={[styles.benefitTile, { backgroundColor: Colors.earnBg }]}>
                      <Coins size={21} color={Colors.earnIcon} strokeWidth={2} />
                    </View>
                    <Text style={styles.benefitLabel}>Earn{'\n'}Rewards</Text>
                  </View>

                  <View style={styles.benefitDivider} />

                  <View style={styles.benefitItem}>
                    <View style={[styles.benefitTile, { backgroundColor: Colors.redeemBg }]}>
                      <Gift size={21} color={Colors.redeemIcon} strokeWidth={2} />
                    </View>
                    <Text style={styles.benefitLabel}>Redeem{'\n'}& Shop Again</Text>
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
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 14,
  },
  scrollContentCompact: {
    paddingTop: 4,
    paddingBottom: 10,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingX,
  },
  brandHeader: {
    alignItems: 'center',
    marginTop: 4,
  },
  brandHeaderCompact: {
    marginTop: 0,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  heroSectionCompact: {
    marginVertical: 2,
  },
  headingBlock: {
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 16,
  },
  heroTitle: {
    ...Typography.heroTitle,
    color: Colors.dark,
    textAlign: 'center',
  },
  heroTitleCompact: {
    fontSize: 26,
    lineHeight: 32,
  },
  heroTitleAccent: {
    color: Colors.coral,
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.bodyText,
    textAlign: 'center',
    marginTop: 8,
  },
  formBlock: {
    width: '100%',
  },
  phoneInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: Layout.inputHeight,
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1.25,
    borderColor: Colors.coralBorder,
    paddingHorizontal: 14,
  },
  phoneInputFocused: {
    borderColor: Colors.coral,
    borderWidth: 1.8,
  },
  phoneInputError: {
    borderColor: Colors.error,
    backgroundColor: '#FFFCFB',
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingRight: 10,
    borderRadius: 10,
  },
  countrySelectorPressed: {
    opacity: 0.65,
  },
  dialCode: {
    fontFamily: FontFamily.bold,
    fontSize: 15.5,
    color: Colors.dark,
    marginLeft: 8,
    marginRight: 4,
  },
  verticalDivider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.divider,
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    ...Typography.input,
    color: Colors.dark,
    paddingVertical: 0,
    height: '100%',
  },
  errorText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.error,
    marginTop: 6,
    marginLeft: 6,
  },
  ctaButton: {
    marginTop: Spacing.md,
  },
  benefitsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 22,
    paddingTop: 4,
    paddingBottom: 6,
  },
  benefitsRowCompact: {
    marginTop: 14,
    paddingBottom: 2,
  },
  benefitItem: {
    flex: 1,
    alignItems: 'center',
  },
  benefitTile: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  benefitLabel: {
    ...Typography.benefitLabel,
    color: Colors.dark,
    textAlign: 'center',
  },
  benefitDivider: {
    width: 1,
    height: 54,
    backgroundColor: Colors.dividerLight,
    marginTop: 10,
  },
});
