/**
 * DROPLINE Brand Design Tokens
 * Matches the dark obsidian splash identity and the warm ivory + coral auth theme.
 */
export const Colors = {
  // Primary brand palette
  dark: '#171717',
  darkDeep: '#0E0C0C',
  darkSurface: '#1E1A1A',
  coral: '#FF5138',
  coralPressed: '#E6422A',
  coralSoft: '#FF6B54',
  coralBorder: '#F27C69',
  coralBorderLight: '#F4ABA0',
  ivory: '#FFF9F6',
  white: '#FFFFFF',
  peach: '#FFE9E2',
  peachStrong: '#FFE0D6',
  peachSoft: '#FFF2ED',
  peachWave: '#FDE8E1',
  peachWaveLight: '#FFF0EA',
  secondaryText: '#777777',
  bodyText: '#4A4A4A',
  placeholder: '#8A8A8A',
  divider: '#E6DDD9',
  dividerLight: '#F0E6E2',

  // Benefit tile pastel accents (Screen 02)
  shopBg: '#FFEFE9',
  shopIcon: '#FF5138',
  createBg: '#F2ECFE',
  createIcon: '#7E4BFF',
  earnBg: '#FFF4E0',
  earnIcon: '#F5A623',
  redeemBg: '#E9F7EE',
  redeemIcon: '#20A159',

  // Semantic feedback
  error: '#D92D20',
  errorBg: '#FEF3F2',
  errorBorder: '#FECDCA',
  success: '#12805C',
  successBg: '#ECFDF3',
  overlay: 'rgba(23, 23, 23, 0.45)',
  playOverlay: 'rgba(23, 23, 23, 0.42)',
} as const;

export type ColorToken = keyof typeof Colors;
