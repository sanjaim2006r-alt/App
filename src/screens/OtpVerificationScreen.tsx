import React, { useEffect, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  ArrowLeft,
  CheckCircle2,
  Pencil,
  ShieldCheck,
} from 'lucide-react-native';
import {
  DroplineWordmark,
  IvoryWaveBackground,
  OtpDigitInput,
  PrimaryButton,
} from '../components';
import {
  formatCountdown,
  formatDisplayPhone,
  MOCK_OTP_CODE,
  OTP_LENGTH,
  RESEND_COUNTDOWN_SECONDS,
  sendMockOtp,
  verifyMockOtp,
} from '../data/mockAuth';
import {
  Colors,
  FontFamily,
  Layout,
  Radii,
  Spacing,
  Typography,
} from '../theme';
import type { OtpVerificationScreenProps } from '../types/navigation';

/**
 * Screen 03 – DROPLINE OTP Verification
 * Matching ivory + coral theme, back navigation, phone edit action,
 * central 3D OTP illustration, 6-digit OTP boxes, countdown resend,
 * mock verification, and Secure & Private card.
 */
export const OtpVerificationScreen: React.FC<OtpVerificationScreenProps> = ({
  navigation,
  route,
}) => {
  const { phoneNumber, country } = route.params;
  const formattedPhone = formatDisplayPhone(country, phoneNumber);

  const { width, height } = useWindowDimensions();
  const isCompact = height < 740;
  const contentWidth = Math.min(width, Layout.maxContentWidth);
  const illustrationSize = isCompact
    ? Math.min(148, width * 0.38)
    : Math.min(182, width * 0.46);

  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN_SECONDS);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const illuOpacity = useSharedValue(0);
  const illuScale = useSharedValue(0.9);

  useEffect(() => {
    illuOpacity.value = withTiming(1, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
    illuScale.value = withSpring(1, { damping: 15, stiffness: 150 });
  }, [illuOpacity, illuScale]);

  const illuAnimatedStyle = useAnimatedStyle(() => ({
    opacity: illuOpacity.value,
    transform: [{ scale: illuScale.value }],
  }));

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleOtpChange = (nextValue: string) => {
    setOtp(nextValue);
    if (errorMsg) setErrorMsg(null);
    if (successMsg) setSuccessMsg(null);
  };

  const handleEditNumber = () => {
    navigation.navigate('MobileLogin', {
      prefillNumber: phoneNumber,
      countryCode: country.iso2,
    });
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsResending(true);
    try {
      await sendMockOtp();
      setOtp('');
      setCountdown(RESEND_COUNTDOWN_SECONDS);
      setSuccessMsg(`A new OTP has been sent. Demo code: ${MOCK_OTP_CODE}`);
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = async (codeOverride?: string) => {
    const code = codeOverride ?? otp;
    Keyboard.dismiss();

    if (code.length < OTP_LENGTH) {
      setErrorMsg(`Please enter all ${OTP_LENGTH} digits of the OTP.`);
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsVerifying(true);
    try {
      const result = await verifyMockOtp(code);
      if (result.valid) {
        navigation.replace('AccountSetup', {
          fullPhoneNumber: formattedPhone,
        });
      } else {
        setErrorMsg(result.error ?? 'Invalid OTP. Please try again.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleFillDemoOtp = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setOtp(MOCK_OTP_CODE);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <IvoryWaveBackground variant="otp" />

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
                {/* Header bar with back arrow & centered brand mark */}
                <View style={styles.headerRow}>
                  <Pressable
                    onPress={() => navigation.goBack()}
                    style={({ pressed }) => [
                      styles.backButton,
                      pressed && styles.backButtonPressed,
                    ]}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                  >
                    <ArrowLeft size={24} color={Colors.dark} strokeWidth={2.3} />
                  </Pressable>

                  <View style={styles.headerCenter}>
                    <DroplineWordmark
                      variant="light"
                      scale={isCompact ? 0.9 : 0.98}
                      showTagline
                      showUnderline
                    />
                  </View>

                  <View style={styles.headerSpacer} />
                </View>

                {/* Title & phone display */}
                <View style={[styles.headingBlock, isCompact && styles.headingBlockCompact]}>
                  <Text style={styles.title} accessibilityRole="header">
                    Enter OTP
                  </Text>
                  <Text style={styles.subtitle}>We’ve sent a 6-digit OTP to</Text>
                  <View style={styles.phoneRow}>
                    <Text style={styles.phoneText}>{formattedPhone}</Text>
                    <Pressable
                      onPress={handleEditNumber}
                      style={({ pressed }) => [
                        styles.editButton,
                        pressed && styles.editButtonPressed,
                      ]}
                      hitSlop={10}
                      accessibilityRole="button"
                      accessibilityLabel="Edit mobile number"
                    >
                      <Pencil size={16} color={Colors.coral} strokeWidth={2.3} />
                    </Pressable>
                  </View>
                </View>

                {/* Central 3D OTP Illustration */}
                <Animated.View
                  style={[
                    styles.illustrationWrap,
                    isCompact && styles.illustrationWrapCompact,
                    illuAnimatedStyle,
                  ]}
                >
                  <Image
                    source={require('../../assets/images/otp_illustration.png')}
                    style={{
                      width: illustrationSize,
                      height: illustrationSize,
                    }}
                    resizeMode="contain"
                    accessibilityLabel="OTP verification message illustration"
                  />
                </Animated.View>

                {/* 6-digit OTP Input */}
                <View style={styles.otpSection}>
                  <OtpDigitInput
                    value={otp}
                    onChange={handleOtpChange}
                    hasError={Boolean(errorMsg)}
                    disabled={isVerifying}
                  />

                  {errorMsg ? (
                    <Text
                      style={styles.errorText}
                      accessibilityLiveRegion="polite"
                    >
                      {errorMsg}
                    </Text>
                  ) : null}

                  {successMsg ? (
                    <View style={styles.successRow}>
                      <CheckCircle2 size={14} color={Colors.success} />
                      <Text style={styles.successText}>{successMsg}</Text>
                    </View>
                  ) : null}

                  {/* Resend countdown / action */}
                  <View style={styles.resendRow}>
                    <Text style={styles.resendPrompt}>Didn’t receive the OTP? </Text>
                    {countdown > 0 ? (
                      <Text style={styles.resendTimer}>
                        Resend in {formatCountdown(countdown)}
                      </Text>
                    ) : (
                      <Pressable
                        onPress={handleResend}
                        disabled={isResending}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel="Resend OTP"
                      >
                        <Text style={styles.resendLink}>
                          {isResending ? 'Sending...' : 'Resend OTP'}
                        </Text>
                      </Pressable>
                    )}
                  </View>
                </View>

                {/* Verify CTA */}
                <View style={styles.ctaWrap}>
                  <PrimaryButton
                    label="Verify & Continue"
                    onPress={() => handleVerify()}
                    loading={isVerifying}
                    accessibilityLabel="Verify and continue"
                  />

                  {/* Subtle demo autofill helper */}
                  <Pressable
                    onPress={handleFillDemoOtp}
                    style={styles.demoHintBtn}
                    hitSlop={6}
                    accessibilityRole="button"
                    accessibilityLabel={`Autofill demo OTP ${MOCK_OTP_CODE}`}
                  >
                    <Text style={styles.demoHintText}>
                      Demo OTP:{' '}
                      <Text style={styles.demoHintCode}>{MOCK_OTP_CODE}</Text> (tap to fill)
                    </Text>
                  </Pressable>
                </View>

                {/* Secure & Private Card */}
                <View style={styles.securityCard}>
                  <View style={styles.shieldWrap}>
                    <ShieldCheck
                      size={30}
                      color={Colors.coral}
                      strokeWidth={2.2}
                    />
                  </View>
                  <View style={styles.securityCopy}>
                    <Text style={styles.securityTitle}>Secure & Private</Text>
                    <Text style={styles.securityDesc}>
                      Your number is only used to create your DROPLINE account.
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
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
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 22,
  },
  scrollContentCompact: {
    paddingTop: 4,
    paddingBottom: 14,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingX,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  backButtonPressed: {
    backgroundColor: Colors.peachSoft,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerSpacer: {
    width: 32,
  },
  headingBlock: {
    alignItems: 'center',
    marginTop: 18,
  },
  headingBlockCompact: {
    marginTop: 10,
  },
  title: {
    ...Typography.screenTitle,
    color: Colors.dark,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.bodyText,
    marginTop: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  phoneText: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    color: Colors.dark,
    letterSpacing: 0.2,
  },
  editButton: {
    marginLeft: 8,
    padding: 4,
    borderRadius: 8,
  },
  editButtonPressed: {
    backgroundColor: Colors.peachSoft,
  },
  illustrationWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  illustrationWrapCompact: {
    marginVertical: 8,
  },
  otpSection: {
    width: '100%',
    alignItems: 'center',
  },
  errorText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.error,
    marginTop: 10,
    textAlign: 'center',
  },
  successRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
  },
  successText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.success,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    flexWrap: 'wrap',
  },
  resendPrompt: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.secondaryText,
  },
  resendTimer: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.coral,
  },
  resendLink: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.coral,
    textDecorationLine: 'underline',
  },
  ctaWrap: {
    width: '100%',
    marginTop: 22,
  },
  demoHintBtn: {
    alignSelf: 'center',
    marginTop: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  demoHintText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.secondaryText,
  },
  demoHintCode: {
    fontFamily: FontFamily.bold,
    color: Colors.coral,
  },
  securityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.peachSoft,
    borderRadius: Radii.card,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: Colors.peach,
  },
  shieldWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 81, 56, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  securityCopy: {
    flex: 1,
  },
  securityTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Colors.dark,
    marginBottom: 3,
  },
  securityDesc: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 18.5,
    color: Colors.bodyText,
  },
});
