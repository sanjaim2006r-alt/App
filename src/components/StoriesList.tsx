import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Crown, Percent, Play, Plus, Users } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../theme';
import type { StoryItem } from '../types/commerce';

interface StoriesListProps {
  stories: StoryItem[];
  onPressStory: (story: StoryItem) => void;
}

const StoryBadge: React.FC<{ type: StoryItem['badgeType'] }> = ({ type }) => {
  if (!type) return null;
  if (type === 'new') {
    return (
      <View style={[styles.textBadge, { backgroundColor: '#F2337E' }]}>
        <Text style={styles.textBadgeLabel}>NEW</Text>
      </View>
    );
  }
  const map = {
    crown: { bg: '#FFA012', Icon: Crown },
    percent: { bg: '#F2337E', Icon: Percent },
    play: { bg: '#FF5138', Icon: Play },
    users: { bg: '#9B35DC', Icon: Users },
  } as const;
  const { bg, Icon } = map[type];
  return (
    <View style={[styles.iconBadge, { backgroundColor: bg }]}>
      <Icon
        size={11}
        color={Colors.white}
        fill={type === 'play' || type === 'crown' ? Colors.white : 'none'}
        strokeWidth={2.5}
      />
    </View>
  );
};

/**
 * Horizontal stories strip matching Reference 02:
 * Your Story (+), New In, Best Sellers, Offers, Creators, Community.
 */
export const StoriesList: React.FC<StoriesListProps> = ({ stories, onPressStory }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {stories.map((story) => (
        <Pressable
          key={story.id}
          onPress={() => onPressStory(story)}
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={story.label}
        >
          <View style={styles.ringSlot}>
            {story.isYourStory ? (
              <View style={styles.yourStoryCircle}>
                <Plus size={25} color={Colors.white} strokeWidth={2} />
              </View>
            ) : (
              <LinearGradient
                colors={story.ringColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientRing}
              >
                <View style={styles.avatarBorder}>
                  {story.image ? (
                    <Image
                      source={story.image}
                      style={styles.avatar}
                      resizeMode="cover"
                    />
                  ) : null}
                </View>
              </LinearGradient>
            )}
            {story.badgeType ? (
              <View style={styles.badgeAnchor}>
                <StoryBadge type={story.badgeType} />
              </View>
            ) : null}
          </View>
          <Text style={styles.label} numberOfLines={1}>
            {story.label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 11,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  item: {
    alignItems: 'center',
    width: 64,
  },
  pressed: {
    opacity: 0.78,
  },
  ringSlot: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  yourStoryCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    padding: 2.3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBorder: {
    width: '100%',
    height: '100%',
    borderRadius: 27,
    backgroundColor: Colors.ivory,
    padding: 2,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
  },
  badgeAnchor: {
    position: 'absolute',
    bottom: -2,
    alignSelf: 'center',
  },
  textBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: Colors.ivory,
  },
  textBadgeLabel: {
    fontFamily: FontFamily.extraBold,
    fontSize: 7.5,
    color: Colors.white,
    letterSpacing: 0.3,
  },
  iconBadge: {
    width: 22,
    height: 17,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.ivory,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Colors.dark,
    marginTop: 7,
    textAlign: 'center',
  },
});
