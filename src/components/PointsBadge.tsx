import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, FontFamily, Radii } from '../theme';

interface PointsBadgeProps {
  points: number;
  onPress?: () => void;
}

/**
 * Warm cream reward points balance pill displayed in AppHeader & Profile.
 */
export const PointsBadge: React.FC<PointsBadgeProps> = ({ points, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.pill, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${points.toLocaleString('en-IN')} shopping points`}
    >
      <View style={styles.coin}>
        <Text style={styles.coinText}>S</Text>
      </View>
      <Text style={styles.label}>{points.toLocaleString('en-IN')} pts</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF1E4',
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 10,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#FCE0C5',
  },
  pressed: {
    opacity: 0.8,
  },
  coin: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F5B01C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
    borderWidth: 1.5,
    borderColor: '#FFD666',
  },
  coinText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 11,
    color: '#FFFFFF',
    lineHeight: 13,
  },
  label: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.dark,
  },
});
