import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BadgeCheck } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../theme';

interface CreatorInfoProps {
  creatorInitial: string;
  username: string;
  isVerified: boolean;
  isFollowed: boolean;
  captionTitle: string;
  captionSubtitle: string;
  onToggleFollow: () => void;
}

/**
 * Bottom-left creator attribution, Follow pill, and caption overlay for Reels.
 */
export const CreatorInfo: React.FC<CreatorInfoProps> = ({
  creatorInitial,
  username,
  isVerified,
  isFollowed,
  captionTitle,
  captionSubtitle,
  onToggleFollow,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.initialCircle}>
          <Text style={styles.initialText}>{creatorInitial}</Text>
        </View>
        <Text style={styles.username} numberOfLines={1}>
          {username}
        </Text>
        {isVerified ? (
          <BadgeCheck size={16} color="#FFFFFF" fill="#FF5138" strokeWidth={2} />
        ) : null}
        <Pressable
          onPress={onToggleFollow}
          style={({ pressed }) => [
            styles.followBtn,
            isFollowed && styles.followBtnActive,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={isFollowed ? `Following ${username}` : `Follow ${username}`}
        >
          <Text style={styles.followText}>{isFollowed ? 'Following' : 'Follow'}</Text>
        </Pressable>
      </View>

      <Text style={styles.captionTitle} numberOfLines={1}>
        {captionTitle}
      </Text>
      <Text style={styles.captionSubtitle} numberOfLines={2}>
        {captionSubtitle}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingRight: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 7,
    flexWrap: 'wrap',
  },
  initialCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(23, 23, 23, 0.88)',
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 13.5,
    color: Colors.white,
  },
  username: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.white,
    textShadowColor: 'rgba(0, 0, 0, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  followBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.88)',
    backgroundColor: 'rgba(23, 23, 23, 0.25)',
    marginLeft: 2,
  },
  followBtnActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  followText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.5,
    color: Colors.white,
  },
  captionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.white,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  captionSubtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.92)',
    lineHeight: 17,
    marginTop: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  pressed: {
    opacity: 0.78,
  },
});
