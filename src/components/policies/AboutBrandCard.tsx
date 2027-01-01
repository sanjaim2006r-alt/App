import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';

interface AboutBrandCardProps {
  onPress: () => void;
}

export const AboutBrandCard: React.FC<AboutBrandCardProps> = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: Colors.peachSoft }]}
      accessibilityRole="button"
      accessibilityLabel="About DROPLINE"
    >
      <View style={styles.badge}>
        <Text style={styles.badgeLetter}>D</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>About DROPLINE</Text>
        <Text style={styles.desc}>
          Our mission, vision and the story behind DROPLINE.
        </Text>
      </View>
      <ChevronRight size={19} color={Colors.secondaryText} strokeWidth={2.1} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F3E7E2',
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  badgeLetter: {
    fontFamily: FontFamily.extraBold,
    fontSize: 22,
    color: Colors.white,
  },
  copy: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 15,
    color: Colors.dark,
  },
  desc: {
    fontFamily: FontFamily.medium,
    fontSize: 12.2,
    lineHeight: 17,
    color: Colors.secondaryText,
    marginTop: 2,
  },
});
