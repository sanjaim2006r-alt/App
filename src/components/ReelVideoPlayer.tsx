import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Pause, Play } from 'lucide-react-native';
import { Colors } from '../theme';

interface ReelVideoPlayerProps {
  mediaSource: ImageSourcePropType;
  isActive: boolean;
  isPaused: boolean;
  durationMs: number;
  bottomProgressOffset: number;
  onTogglePause: () => void;
}

/**
 * Full-screen 9:16 vertical fashion reel player surface.
 * Uses high-resolution fashion editorial media with subtle ambient Ken Burns motion,
 * tap-to-play/pause feedback, contrast gradients, and a sleek progress bar.
 */
export const ReelVideoPlayer: React.FC<ReelVideoPlayerProps> = ({
  mediaSource,
  isActive,
  isPaused,
  durationMs,
  bottomProgressOffset,
  onTogglePause,
}) => {
  const [indicatorType, setIndicatorType] = useState<'play' | 'pause' | null>(null);
  const scale = useSharedValue(1);
  const progress = useSharedValue(0);
  const indicatorOpacity = useSharedValue(0);

  useEffect(() => {
    if (isActive && !isPaused) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.06, { duration: 6000, easing: Easing.inOut(Easing.sin) }),
          withTiming(1.0, { duration: 6000, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      );
      progress.value = withRepeat(
        withTiming(1, { duration: durationMs, easing: Easing.linear }),
        -1,
        false,
      );
    } else {
      cancelAnimation(scale);
      cancelAnimation(progress);
      if (!isActive) {
        scale.value = 1;
        progress.value = 0;
      }
    }
    return () => {
      cancelAnimation(scale);
      cancelAnimation(progress);
    };
  }, [durationMs, isActive, isPaused, progress, scale]);

  const mediaStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 1000) / 10}%`,
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorOpacity.value,
    transform: [{ scale: 0.9 + indicatorOpacity.value * 0.1 }],
  }));

  const handleTap = () => {
    const nextState = isPaused ? 'play' : 'pause';
    setIndicatorType(nextState);
    indicatorOpacity.value = 1;
    indicatorOpacity.value = withSequence(
      withTiming(1, { duration: 150 }),
      withTiming(0, { duration: 480 }),
    );
    onTogglePause();
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[StyleSheet.absoluteFill, mediaStyle]}>
        <Image
          source={mediaSource}
          style={styles.media}
          resizeMode="cover"
        />
      </Animated.View>

      {/* Top gradient for crisp white DROPLINE logo & search icon */}
      <LinearGradient
        colors={['rgba(12, 8, 6, 0.56)', 'rgba(12, 8, 6, 0.14)', 'transparent']}
        style={styles.topGradient}
        pointerEvents="none"
      />

      {/* Bottom gradient for crisp creator caption, controls, and product panel */}
      <LinearGradient
        colors={[
          'transparent',
          'rgba(12, 8, 6, 0.25)',
          'rgba(12, 8, 6, 0.78)',
        ]}
        style={styles.bottomGradient}
        pointerEvents="none"
      />

      {/* Interactive tap surface for play / pause */}
      <Pressable
        onPress={handleTap}
        style={StyleSheet.absoluteFill}
        accessibilityRole="button"
        accessibilityLabel={isPaused ? 'Resume reel playback' : 'Pause reel playback'}
      />

      {/* Brief play / pause center indicator */}
      {indicatorType ? (
        <Animated.View style={[styles.centerBadge, indicatorStyle]} pointerEvents="none">
          {indicatorType === 'play' ? (
            <Play size={30} color={Colors.white} fill={Colors.white} style={{ marginLeft: 3 }} />
          ) : (
            <Pause size={30} color={Colors.white} fill={Colors.white} />
          )}
        </Animated.View>
      ) : null}

      {/* Sleek playback progress track */}
      <View
        style={[styles.progressTrack, { bottom: bottomProgressOffset }]}
        pointerEvents="none"
      >
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#120D0B',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 360,
  },
  centerBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(23, 23, 23, 0.52)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.32)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.white,
    borderRadius: 2,
  },
});
