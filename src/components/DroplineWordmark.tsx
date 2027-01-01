import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Colors, FontFamily } from '../theme';

interface DroplineWordmarkProps {
  variant?: 'dark' | 'light';
  scale?: number;
  showTagline?: boolean;
  showUnderline?: boolean;
}

/**
 * DROPLINE wordmark with signature coral-orange segmented 'O',
 * matching tagline, and rounded coral underline bar.
 */
export const DroplineWordmark: React.FC<DroplineWordmarkProps> = ({
  variant = 'light',
  scale = 1,
  showTagline = true,
  showUnderline = true,
}) => {
  const isDark = variant === 'dark';
  const letterColor = isDark ? Colors.white : Colors.dark;
  const taglineColor = isDark ? 'rgba(255, 255, 255, 0.92)' : Colors.dark;
  const dotColor = isDark ? Colors.coral : Colors.dark;

  const fontSize = Math.round((isDark ? 38 : 30) * scale);
  const ringSize = Math.round(fontSize * 0.88);
  const strokeW = ringSize * 0.24;
  const radius = (ringSize - strokeW) / 2;
  const cx = ringSize / 2;
  const cy = ringSize / 2;
  const underlineWidth = Math.round((isDark ? 56 : 42) * scale);

  const letterStyle = {
    fontFamily: FontFamily.extraBold,
    fontSize,
    lineHeight: Math.round(fontSize * 1.12),
    letterSpacing: isDark ? 1.2 * scale : 0.6 * scale,
    color: letterColor,
  };

  const taglineFontSize = Math.round((isDark ? 15 : 12.5) * scale);

  return (
    <View style={styles.container} accessibilityLabel="DROPLINE. Shop. Create. Share. Earn.">
      <View style={styles.wordRow}>
        <Text style={letterStyle}>DR</Text>
        <View style={[styles.ringWrap, { marginHorizontal: Math.round(1.5 * scale) }]}>
          <Svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
            <Circle
              cx={cx}
              cy={cy}
              r={radius}
              stroke={Colors.coral}
              strokeWidth={strokeW}
              fill="none"
            />
            {/* Signature subtle top-left darker segment matching brand mark */}
            <Path
              d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx} ${cy - radius}`}
              stroke="#C83420"
              strokeWidth={strokeW}
              fill="none"
              opacity={isDark ? 0.55 : 0.16}
            />
          </Svg>
        </View>
        <Text style={letterStyle}>PLINE</Text>
      </View>

      {showTagline ? (
        <Text
          style={[
            styles.tagline,
            {
              fontSize: taglineFontSize,
              lineHeight: Math.round(taglineFontSize * 1.38),
              color: taglineColor,
              marginTop: Math.round((isDark ? 6 : 2) * scale),
            },
          ]}
        >
          Shop
          <Text style={{ color: dotColor }}>. </Text>
          Create
          <Text style={{ color: dotColor }}>. </Text>
          Share
          <Text style={{ color: dotColor }}>. </Text>
          Earn
          <Text style={{ color: dotColor }}>.</Text>
        </Text>
      ) : null}

      {showUnderline ? (
        <View
          style={[
            styles.underline,
            {
              width: underlineWidth,
              height: Math.max(2.5, 3 * scale),
              marginTop: Math.round((isDark ? 12 : 7) * scale),
            },
          ]}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateY: 0.5 }],
  },
  tagline: {
    fontFamily: FontFamily.medium,
    letterSpacing: 0.15,
  },
  underline: {
    borderRadius: 99,
    backgroundColor: Colors.coral,
  },
});
