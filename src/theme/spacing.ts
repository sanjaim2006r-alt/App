import { Platform, ViewStyle } from 'react-native';

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const Radii = {
  sm: 10,
  md: 14,
  input: 16,
  card: 18,
  heroCard: 22,
  pill: 999,
} as const;

export const Layout = {
  screenPaddingX: 22,
  buttonHeight: 56,
  inputHeight: 56,
  maxContentWidth: 440,
} as const;

export const Shadows: Record<'button' | 'card' | 'badge' | 'otpBox', ViewStyle> = {
  button: Platform.select({
    ios: {
      shadowColor: '#FF5138',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.28,
      shadowRadius: 18,
    },
    android: {
      elevation: 6,
      shadowColor: '#FF5138',
    },
    default: {},
  }) as ViewStyle,
  card: Platform.select({
    ios: {
      shadowColor: '#2B1510',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.12,
      shadowRadius: 20,
    },
    android: {
      elevation: 5,
    },
    default: {},
  }) as ViewStyle,
  badge: Platform.select({
    ios: {
      shadowColor: '#2B1510',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.14,
      shadowRadius: 12,
    },
    android: {
      elevation: 5,
    },
    default: {},
  }) as ViewStyle,
  otpBox: Platform.select({
    ios: {
      shadowColor: '#FF5138',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
    },
    android: {
      elevation: 2,
      shadowColor: '#D98C7E',
    },
    default: {},
  }) as ViewStyle,
};
