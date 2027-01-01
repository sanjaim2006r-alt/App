import React from 'react';
import Svg, { Line } from 'react-native-svg';
import { Colors } from '../theme';

interface BurstRaysProps {
  size?: number;
  color?: string;
}

/**
 * Three-dash coral burst accent used across DROPLINE branding and hero cards.
 */
export const BurstRays: React.FC<BurstRaysProps> = ({
  size = 28,
  color = Colors.coral,
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Line
        x1="6"
        y1="14"
        x2="9"
        y2="4"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Line
        x1="13"
        y1="18"
        x2="22"
        y2="9"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Line
        x1="17"
        y1="25"
        x2="27"
        y2="22"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </Svg>
  );
};
