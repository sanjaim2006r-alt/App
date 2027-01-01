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
import { ArrowRight, Flame, Play } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../theme';
import type { ReelItem } from '../types/commerce';

interface TrendingReelsProps {
  reels: ReelItem[];
  onPressReel: (reel: ReelItem) => void;
  onPressSeeAll: () => void;
}

/**
 * Home Trending Reels horizontal strip with play triangle and view counts.
 */
export const TrendingReels: React.FC<TrendingReelsProps> = ({
  reels,
  onPressReel,
  onPressSeeAll,
}) => {
  return (
    <View>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Flame size={19} color={Colors.coral} fill="#FF9238" strokeWidth={2} />
          <Text style={styles.title}>Trending Reels</Text>
        </View>
        <Pressable
          onPress={onPressSeeAll}
          style={({ pressed }) => [styles.seeAll, pressed && styles.pressed]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="See all trending reels"
        >
          <Text style={styles.seeAllText}>See All</Text>
          <ArrowRight size={14} color={Colors.coral} strokeWidth={2.5} />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {reels.map((reel) => (
          <Pressable
            key={reel.id}
            onPress={() => onPressReel(reel)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Watch reel ${reel.captionTitle}, ${reel.viewsLabel} views`}
          >
            <Image source={reel.mediaImage} style={styles.image} resizeMode="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(18, 12, 10, 0.72)']}
              style={styles.bottomGrad}
            />
            <View style={styles.viewsRow}>
              <Play size={11} color={Colors.white} fill={Colors.white} />
              <Text style={styles.viewsText}>{reel.viewsLabel}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17.5,
    color: Colors.dark,
    letterSpacing: -0.25,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Colors.coral,
  },
  list: {
    gap: 10,
    paddingRight: 4,
  },
  card: {
    width: 104,
    height: 142,
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.peachSoft,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  bottomGrad: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 48,
  },
  viewsRow: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewsText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.5,
    color: Colors.white,
  },
  pressed: {
    opacity: 0.85,
  },
});
