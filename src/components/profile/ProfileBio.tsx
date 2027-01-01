import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, FontFamily } from '../../theme';

interface ProfileBioProps {
  lines: string[];
}

/**
 * Renders the 3-line public bio only. Private details (DOB, email, location)
 * are intentionally excluded from the public profile screen.
 */
export const ProfileBio: React.FC<ProfileBioProps> = ({ lines }) => {
  return (
    <View style={styles.container}>
      {lines.slice(0, 3).map((line, index) => (
        <Text key={index} style={styles.line}>
          {line}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    gap: 3,
  },
  line: {
    fontFamily: FontFamily.medium,
    fontSize: 12.8,
    lineHeight: 18,
    color: Colors.dark,
  },
});
