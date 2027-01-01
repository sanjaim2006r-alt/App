import { TextStyle } from 'react-native';

export const FontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const Typography: Record<string, TextStyle> = {
  heroTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 30,
    lineHeight: 37,
    letterSpacing: -0.6,
  },
  screenTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyMedium: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    fontFamily: FontFamily.bold,
    fontSize: 16.5,
    lineHeight: 22,
    letterSpacing: 0.1,
  },
  input: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  otpDigit: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    lineHeight: 28,
  },
  caption: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  benefitLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11.5,
    lineHeight: 15,
    letterSpacing: -0.1,
  },
  tagline: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
};
