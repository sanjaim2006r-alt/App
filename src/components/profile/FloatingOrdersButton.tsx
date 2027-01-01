import React, { useEffect } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ShoppingBag } from 'lucide-react-native';
import { Colors, FontFamily } from '../../theme';

interface FloatingOrdersButtonProps {
  onPress: () => void;
  bottomOffset: number;
}

/**
 * SIGNATURE DROPLINE Floating "My Orders" button anchored bottom-right on Profile.
 * Uses React Native Reanimated for a gentle 2-second pulsing glow and scale (1.0 → 1.04).
 */
export const FloatingOrdersButton: React.FC<FloatingOrdersButtonProps> = ({
  onPress,
  bottomOffset,
}) => {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      true,
    );
  }, [pulse]);

  const outerGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.28 + pulse.value * 0.34,
    transform: [{ scale: 1.0 + pulse.value * 0.14 }],
  }));

  const buttonAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1.0 + pulse.value * 0.04 }],
  }));

  return (
    <View style={[styles.anchor, { bottom: bottomOffset }]} pointerEvents="box-none">
      <Animated.View style={[styles.outerGlow, outerGlowStyle]} pointerEvents="none" />
      <Animated.View style={buttonAnimStyle}>
        <Pressable
          onPress={onPress}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="My Orders"
        >
          <View style={styles.innerRing}>
            <ShoppingBag size={22} color={Colors.white} strokeWidth={2.3} />
            <Text style={styles.label}>My Orders</Text>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    right: 16,
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 25,
  },
  outerGlow: {
    position: 'absolute',
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#FF7A45',
  },
  button: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.coral,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#FF5138',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.42,
        shadowRadius: 16,
      },
      android: {
        elevation: 10,
        shadowColor: '#FF5138',
      },
      default: {},
    }),
  },
  innerRing: {
    width: '100%',
    height: '100%',
    borderRadius: 33,
    borderWidth: 2,
    borderColor: 'rgba(255, 240, 210, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    fontFamily: FontFamily.extraBold,
    fontSize: 9.8,
    color: Colors.white,
    letterSpacing: -0.1,
  },
  pressed: {
    opacity: 0.9,
  },
});
