import React, { useEffect } from 'react';
import {
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { DroplineBrandMark, DroplineWordmark } from '../components';
import { SPLASH_DURATION_MS } from '../data/mockAuth';
import { Colors } from '../theme';
import type { SplashScreenProps } from '../types/navigation';

/**
 * Screen 01 – DROPLINE Splash Screen
 * Dark obsidian atmosphere with flowing coral-orange abstract lighting,
 * centered animated brand mark, wordmark, tagline, and smooth transition to login.
 */
export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const markSize = Math.min(182, Math.max(132, Math.round(width * 0.43)));
  const wordmarkScale = Math.min(1.08, Math.max(0.84, width / 390));

  const bgScale = useSharedValue(1.06);
  const markOpacity = useSharedValue(0);
  const markScale = useSharedValue(0.82);
  const markTranslateY = useSharedValue(14);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(18);
  const screenFade = useSharedValue(1);

  useEffect(() => {
    bgScale.value = withTiming(1, {
      duration: 1400,
      easing: Easing.out(Easing.cubic),
    });

    markOpacity.value = withDelay(
      120,
      withTiming(1, { duration: 550, easing: Easing.out(Easing.quad) }),
    );
    markScale.value = withDelay(
      120,
      withSpring(1, { damping: 14, stiffness: 120 }),
    );
    markTranslateY.value = withDelay(
      120,
      withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) }),
    );

    textOpacity.value = withDelay(
      340,
      withTiming(1, { duration: 550, easing: Easing.out(Easing.quad) }),
    );
    textTranslateY.value = withDelay(
      340,
      withTiming(0, { duration: 580, easing: Easing.out(Easing.cubic) }),
    );

    const fadeTimer = setTimeout(() => {
      screenFade.value = withTiming(0.92, { duration: 240 });
    }, SPLASH_DURATION_MS - 260);

    const navTimer = setTimeout(() => {
      navigation.replace('MobileLogin');
    }, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [
    bgScale,
    markOpacity,
    markScale,
    markTranslateY,
    navigation,
    screenFade,
    textOpacity,
    textTranslateY,
  ]);

  const bgAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bgScale.value }],
  }));

  const markAnimatedStyle = useAnimatedStyle(() => ({
    opacity: markOpacity.value,
    transform: [
      { translateY: markTranslateY.value },
      { scale: markScale.value },
    ],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const containerFadeStyle = useAnimatedStyle(() => ({
    opacity: screenFade.value,
  }));

  return (
    <Animated.View style={[styles.root, containerFadeStyle]}>
      <StatusBar style="light" />

      {/* Full-bleed dark charcoal & flowing coral-orange light wave artwork */}
      <Animated.View style={[StyleSheet.absoluteFill, bgAnimatedStyle]}>
        <Image
          source={require('../../assets/images/splash_bg.jpg')}
          style={styles.backgroundImage}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </Animated.View>

      {/* Safe-area centered lockup */}
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.centerContent}>
          <Animated.View style={[styles.markWrap, markAnimatedStyle]}>
            <DroplineBrandMark size={markSize} />
          </Animated.View>

          <Animated.View style={textAnimatedStyle}>
            <DroplineWordmark
              variant="dark"
              scale={wordmarkScale}
              showTagline
              showUnderline
            />
          </Animated.View>
        </View>
      </SafeAreaView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.darkDeep,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  markWrap: {
    marginBottom: 8,
  },
});
