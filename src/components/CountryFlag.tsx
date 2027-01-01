import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Rect } from 'react-native-svg';
import type { CountryOption } from '../types/auth';

interface CountryFlagProps {
  country: CountryOption;
  width?: number;
}

/**
 * Renders a razor-sharp inline vector Indian flag for the default +91 selector
 * so it matches the reference cleanly on every Android/iOS font stack.
 */
export const CountryFlag: React.FC<CountryFlagProps> = ({ country, width = 26 }) => {
  const height = Math.round(width * 0.72);

  if (country.iso2 === 'IN') {
    return (
      <View style={[styles.flagContainer, { width, height }]}>
        <Svg width={width} height={height} viewBox="0 0 28 20">
          <Rect x="0" y="0" width="28" height="6.67" fill="#FF9933" />
          <Rect x="0" y="6.67" width="28" height="6.67" fill="#FFFFFF" />
          <Rect x="0" y="13.34" width="28" height="6.67" fill="#138808" />
          <Circle
            cx="14"
            cy="10"
            r="2.2"
            stroke="#000080"
            strokeWidth="0.65"
            fill="none"
          />
          <Circle cx="14" cy="10" r="0.55" fill="#000080" />
        </Svg>
      </View>
    );
  }

  return (
    <View style={styles.emojiWrap}>
      <Text style={{ fontSize: width * 0.8 }}>{country.flag}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  flagContainer: {
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  emojiWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
