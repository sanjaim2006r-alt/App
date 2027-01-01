import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '../theme';

interface IvoryWaveBackgroundProps {
  variant?: 'login' | 'otp';
}

/**
 * Subtle blush/peach flowing abstract curves over warm ivory (#FFF9F6),
 * mirroring the background treatment of Screens 02 and 03.
 */
export const IvoryWaveBackground: React.FC<IvoryWaveBackgroundProps> = ({
  variant = 'login',
}) => {
  return (
    <View style={styles.container} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 390 844"
        preserveAspectRatio="none"
      >
        {variant === 'login' ? (
          <>
            {/* Soft upper-left swirl behind hero collage */}
            <Path
              d="M-30 140 C40 90 120 120 175 160 C110 185 35 230 -30 280 Z"
              fill={Colors.peachWaveLight}
              opacity={0.78}
            />
            {/* Soft right glow curve behind hero collage */}
            <Path
              d="M270 110 C330 85 385 110 420 150 L420 340 C360 320 310 270 280 210 C255 160 250 125 270 110 Z"
              fill={Colors.peachWaveLight}
              opacity={0.62}
            />
            {/* Gentle bottom sweeping blush wave */}
            <Path
              d="M-10 742 C85 700 180 792 290 770 C345 759 385 732 410 715 L410 860 L-10 860 Z"
              fill={Colors.peachWave}
              opacity={0.75}
            />
            <Path
              d="M-10 788 C100 755 215 832 410 760 L410 860 L-10 860 Z"
              fill={Colors.peachStrong}
              opacity={0.38}
            />
          </>
        ) : (
          <>
            {/* Soft diagonal sweep on OTP screen */}
            <Path
              d="M275 -10 C340 40 395 100 415 165 L415 -10 Z"
              fill={Colors.peachWaveLight}
              opacity={0.7}
            />
            <Path
              d="M-20 165 C55 125 140 165 185 205 C115 245 35 275 -20 315 Z"
              fill={Colors.peachWaveLight}
              opacity={0.55}
            />
            {/* Flowing layered bottom peach wave */}
            <Path
              d="M-10 782 C75 738 175 815 275 785 C335 768 380 738 410 726 L410 860 L-10 860 Z"
              fill={Colors.peachWave}
              opacity={0.85}
            />
            <Path
              d="M-10 806 C95 762 215 836 410 768 L410 860 L-10 860 Z"
              fill="#FBCFC3"
              opacity={0.48}
            />
          </>
        )}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.ivory,
  },
});
