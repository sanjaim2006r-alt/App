import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, FontFamily } from '../../theme';

interface ProfileStatsProps {
  posts: number;
  followers: number;
  following: number;
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({
  posts,
  followers,
  following,
}) => {
  return (
    <View style={styles.row}>
      <View style={styles.col}>
        <Text style={styles.value}>{posts.toLocaleString('en-IN')}</Text>
        <Text style={styles.label}>Posts</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.col}>
        <Text style={styles.value}>{followers.toLocaleString('en-IN')}</Text>
        <Text style={styles.label}>Followers</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.col}>
        <Text style={styles.value}>{following.toLocaleString('en-IN')}</Text>
        <Text style={styles.label}>Following</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  col: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16.5,
    color: Colors.dark,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 11.5,
    color: Colors.secondaryText,
    marginTop: 1,
  },
  divider: {
    width: 1,
    height: 26,
    backgroundColor: Colors.divider,
  },
});
