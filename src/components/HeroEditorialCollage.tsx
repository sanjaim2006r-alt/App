import React, { useEffect } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Heart, Play, ShoppingCart } from 'lucide-react-native';
import { Colors, Radii, Shadows } from '../theme';
import { BurstRays } from './BurstRays';

interface HeroEditorialCollageProps {
  /** Scale factor for responsive sizing on compact vs tall phones */
  availableWidth: number;
  height?: number;
  onPlayPress?: () => void;
}

/**
 * Layered three-card fashion editorial hero collage matching Screen 02 reference.
 */
export const HeroEditorialCollage: React.FC<HeroEditorialCollageProps> = ({
  availableWidth,
  height = 270,
  onPlayPress,
}) => {
  const scale = Math.min(1.06, Math.max(0.76, availableWidth / 370));
  const stageW = Math.round(356 * scale);
  const stageH = Math.round(Math.min(height, 276 * scale));

  const cardEntrance = useSharedValue(0);
  const floatOffset = useSharedValue(0);

  useEffect(() => {
    cardEntrance.value = withTiming(1, {
      duration: 620,
      easing: Easing.out(Easing.cubic),
    });
    floatOffset.value = withDelay(
      650,
      withRepeat(
        withSequence(
          withTiming(-4, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );
  }, [cardEntrance, floatOffset]);

  const centerStyle = useAnimatedStyle(() => ({
    opacity: cardEntrance.value,
    transform: [
      { translateY: (1 - cardEntrance.value) * 18 },
      { scale: 0.94 + cardEntrance.value * 0.06 },
      { rotate: '4.5deg' },
    ],
  }));

  const leftStyle = useAnimatedStyle(() => ({
    opacity: cardEntrance.value,
    transform: [
      { translateX: -(1 - cardEntrance.value) * 20 },
      { rotate: '-8deg' },
    ],
  }));

  const rightStyle = useAnimatedStyle(() => ({
    opacity: cardEntrance.value,
    transform: [
      { translateX: (1 - cardEntrance.value) * 20 },
      { rotate: '10deg' },
    ],
  }));

  const badgeFloatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatOffset.value }],
  }));

  const centerW = Math.round(166 * scale);
  const centerH = Math.round(224 * scale);
  const sideW = Math.round(112 * scale);
  const sideH = Math.round(156 * scale);
  const badgeSize = Math.round(52 * scale);

  return (
    <View style={[styles.wrapper, { height: stageH + 8 }]}>
      <View style={[styles.stage, { width: stageW, height: stageH }]}>
        {/* Left tilted fashion portrait */}
        <Animated.View
          style={[
            styles.sideCard,
            Shadows.card,
            leftStyle,
            {
              width: sideW,
              height: sideH,
              left: Math.round(12 * scale),
              top: Math.round(44 * scale),
            },
          ]}
        >
          <Image
            source={require('../../assets/images/hero_man.jpg')}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="Men's editorial fashion portrait"
          />
        </Animated.View>

        {/* Right tilted saree detail card */}
        <Animated.View
          style={[
            styles.sideCard,
            Shadows.card,
            rightStyle,
            {
              width: Math.round(108 * scale),
              height: Math.round(148 * scale),
              right: Math.round(8 * scale),
              top: Math.round(58 * scale),
            },
          ]}
        >
          <Image
            source={require('../../assets/images/hero_saree.jpg')}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="Embroidered silk saree fashion detail"
          />
        </Animated.View>

        {/* Coral burst rays top-right of shopping cart badge */}
        <Animated.View
          style={[
            styles.burstWrap,
            badgeFloatStyle,
            {
              right: Math.round(30 * scale),
              top: Math.round(6 * scale),
            },
          ]}
          pointerEvents="none"
        >
          <BurstRays size={Math.round(34 * scale)} />
        </Animated.View>

        {/* Prominent center golden-hour portrait card */}
        <Animated.View
          style={[
            styles.centerCard,
            Shadows.card,
            centerStyle,
            {
              width: centerW,
              height: centerH,
              left: (stageW - centerW) / 2,
              top: Math.round(18 * scale),
            },
          ]}
        >
          <Image
            source={require('../../assets/images/hero_woman.jpg')}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="Woman in burgundy silk saree editorial portrait"
          />
          <Pressable
            onPress={onPlayPress}
            style={({ pressed }) => [
              styles.playButton,
              {
                width: Math.round(50 * scale),
                height: Math.round(50 * scale),
                borderRadius: Math.round(25 * scale),
                bottom: Math.round(26 * scale),
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Preview fashion reel"
          >
            <Play
              size={Math.round(21 * scale)}
              color={Colors.white}
              fill={Colors.white}
              style={{ marginLeft: 2 }}
            />
          </Pressable>
        </Animated.View>

        {/* Floating heart badge (bottom-left overlap) */}
        <Animated.View
          style={[
            styles.floatingBadge,
            Shadows.badge,
            badgeFloatStyle,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: badgeSize / 2,
              left: Math.round(70 * scale),
              bottom: Math.round(28 * scale),
            },
          ]}
          pointerEvents="none"
        >
          <Heart
            size={Math.round(23 * scale)}
            color={Colors.coral}
            fill={Colors.coral}
          />
        </Animated.View>

        {/* Floating shopping cart badge (top-right overlap) */}
        <Animated.View
          style={[
            styles.floatingBadge,
            Shadows.badge,
            badgeFloatStyle,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: badgeSize / 2,
              right: Math.round(64 * scale),
              top: Math.round(16 * scale),
            },
          ]}
          pointerEvents="none"
        >
          <ShoppingCart
            size={Math.round(22 * scale)}
            color={Colors.coral}
            strokeWidth={2.2}
          />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: {
    position: 'relative',
  },
  sideCard: {
    position: 'absolute',
    borderRadius: Radii.card,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.white,
    backgroundColor: Colors.peachSoft,
  },
  centerCard: {
    position: 'absolute',
    borderRadius: Radii.heroCard,
    overflow: 'hidden',
    borderWidth: 3.5,
    borderColor: Colors.white,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    backgroundColor: Colors.playOverlay,
    borderWidth: 1.8,
    borderColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBadge: {
    position: 'absolute',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  burstWrap: {
    position: 'absolute',
    zIndex: 9,
  },
});
