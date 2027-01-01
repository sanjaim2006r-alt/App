import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../theme';
import type { BannerItem } from '../types/commerce';

interface HomeBannerProps {
  banners: BannerItem[];
  cardWidth: number;
  onPressBanner: (banner: BannerItem) => void;
}

/**
 * Editorial New Arrivals promo banner carousel with warm gradient scrim,
 * Shop Now coral CTA button, and bottom pagination dots.
 */
export const HomeBanner: React.FC<HomeBannerProps> = ({
  banners,
  cardWidth,
  onPressBanner,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<BannerItem>>(null);
  const bannerHeight = Math.round(Math.min(182, Math.max(158, cardWidth * 0.48)));

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / cardWidth);
    setActiveIndex(Math.max(0, Math.min(banners.length - 1, index)));
  };

  return (
    <View style={[styles.outer, { width: cardWidth, height: bannerHeight }]}>
      <FlatList
        ref={flatListRef}
        data={banners}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, index) => ({
          length: cardWidth,
          offset: cardWidth * index,
          index,
        })}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onPressBanner(item)}
            style={[styles.slide, { width: cardWidth, height: bannerHeight }]}
            accessibilityRole="button"
            accessibilityLabel={`${item.titleLine1} ${item.titleLine2}. ${item.ctaLabel}`}
          >
            <Image
              source={item.image}
              style={styles.bannerImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={[
                'rgba(28, 17, 12, 0.88)',
                'rgba(60, 38, 24, 0.68)',
                'rgba(60, 38, 24, 0.10)',
              ]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 0.92, y: 0.5 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.copy}>
              <Text style={styles.title}>
                {item.titleLine1}
                {'\n'}
                {item.titleLine2}
              </Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              <View style={styles.ctaPill}>
                <Text style={styles.ctaText}>{item.ctaLabel}</Text>
                <ArrowRight size={14} color={Colors.white} strokeWidth={2.6} />
              </View>
            </View>
          </Pressable>
        )}
      />

      {/* Pagination indicator dots */}
      <View style={styles.dotsRow} pointerEvents="none">
        {banners.map((b, i) => {
          const active = i === activeIndex;
          return (
            <View
              key={b.id}
              style={[
                styles.dot,
                active ? styles.dotActive : styles.dotInactive,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#2E1E16',
  },
  slide: {
    position: 'relative',
    justifyContent: 'center',
  },
  bannerImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    left: '26%',
  },
  copy: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    maxWidth: '64%',
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontStyle: Platform.OS === 'ios' ? 'italic' : 'normal',
    fontSize: 27,
    lineHeight: 29,
    color: Colors.white,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    lineHeight: 16.5,
    color: 'rgba(255, 255, 255, 0.90)',
    marginTop: 7,
  },
  ctaPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.coral,
    paddingHorizontal: 14,
    paddingVertical: 7.5,
    borderRadius: Radii.pill,
    marginTop: 12,
  },
  ctaText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.white,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 10,
    backgroundColor: Colors.coral,
  },
  dotInactive: {
    width: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
  },
});
