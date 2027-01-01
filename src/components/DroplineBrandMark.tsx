import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Path, Line } from 'react-native-svg';
import { Colors } from '../theme';

interface DroplineBrandMarkProps {
  size?: number;
}

/**
 * Signature DROPLINE shopping bag + play button + orbital swoosh + burst rays mark.
 * Rendered as crisp vector SVG to stay razor-sharp across all screen densities.
 */
export const DroplineBrandMark: React.FC<DroplineBrandMarkProps> = ({ size = 148 }) => {
  const height = Math.round(size * 0.84);
  return (
    <Svg
      width={size}
      height={height}
      viewBox="0 0 180 152"
      fill="none"
      accessibilityLabel="DROPLINE brand icon"
    >
      <Defs>
        <LinearGradient id="bagStroke" x1="36" y1="22" x2="124" y2="126" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#FF7A59" />
          <Stop offset="0.52" stopColor="#FF5138" />
          <Stop offset="1" stopColor="#D6321F" />
        </LinearGradient>
        <LinearGradient id="bagFillGlow" x1="78" y1="54" x2="112" y2="126" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#1A1211" stopOpacity="0.92" />
          <Stop offset="1" stopColor="#3B1510" stopOpacity="0.95" />
        </LinearGradient>
        <LinearGradient id="swooshGrad" x1="20" y1="126" x2="152" y2="66" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#FF6B4A" />
          <Stop offset="0.55" stopColor="#FF5138" />
          <Stop offset="1" stopColor="#FF7A59" />
        </LinearGradient>
      </Defs>

      {/* Top-right coral burst rays */}
      <Line x1="127" y1="30" x2="131" y2="14" stroke={Colors.coral} strokeWidth="3.2" strokeLinecap="round" />
      <Line x1="138" y1="36" x2="150" y2="23" stroke={Colors.coral} strokeWidth="3.2" strokeLinecap="round" />
      <Line x1="143" y1="47" x2="158" y2="41" stroke={Colors.coral} strokeWidth="3.2" strokeLinecap="round" />

      {/* Back portion of orbital ring behind the bag */}
      <Path
        d="M119 72 C133 67 141 69 140 76"
        stroke="url(#swooshGrad)"
        strokeWidth="5.2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Shopping bag handle */}
      <Path
        d="M65 53 C65 30 97 30 97 53"
        stroke="url(#bagStroke)"
        strokeWidth="6.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Shopping bag trapezoidal body */}
      <Path
        d="M52 55 C52.5 52.5 54.8 51 57.5 51 L104.5 51 C107.2 51 109.5 52.5 110 55 L118 110 C118.6 114.2 115.3 118 111 118 L51 118 C46.7 118 43.4 114.2 44 110 Z"
        fill="url(#bagFillGlow)"
        stroke="url(#bagStroke)"
        strokeWidth="5.8"
        strokeLinejoin="round"
      />

      {/* Inner white play triangle */}
      <Path
        d="M72.5 72.5 C72.5 70.6 74.6 69.5 76.2 70.5 L94.8 82.2 C96.3 83.2 96.3 85.4 94.8 86.3 L76.2 98 C74.6 99 72.5 97.9 72.5 96 Z"
        fill={Colors.white}
      />

      {/* Front glowing orbital swoosh wrapping around lower bag */}
      <Path
        d="M44 108 C22 122 25 135 55 132 C84 129 124 111 139 90 C145 81 144 74 139 71 C141 79 131 93 112 106 C85 123 48 131 37 125 C31 122 36 115 44 108 Z"
        fill="url(#swooshGrad)"
      />
    </Svg>
  );
};
