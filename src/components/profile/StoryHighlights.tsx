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
import { Plus, Shirt } from 'lucide-react-native';
import { Colors, FontFamily } from '../../theme';
import type { HighlightItem } from '../../types/social';

interface StoryHighlightsProps {
  highlights: HighlightItem[];
  onPressNew: () => void;
  onPressHighlight: (highlight: HighlightItem) => void;
}

export const StoryHighlights: React.FC<StoryHighlightsProps> = ({
  highlights,
  onPressNew,
  onPressHighlight,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {highlights.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => (item.isNew ? onPressNew() : onPressHighlight(item))}
          style={({ pressed }) => [styles.item, pressed && { opacity: 0.78 }]}
          accessibilityRole="button"
          accessibilityLabel={item.isNew ? 'Create new highlight' : item.label}
        >
          {item.isNew ? (
            <View style={styles.newCircle}>
              <Plus size={24} color={Colors.dark} strokeWidth={1.8} />
            </View>
          ) : (
            <LinearGradient
              colors={['#F2337E', '#FF784E', '#F5A623']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.ring}
            >
              <View style={styles.innerCircle}>
                {item.image ? (
                  <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <Shirt size={24} color={Colors.dark} strokeWidth={1.7} />
                )}
              </View>
            </LinearGradient>
          )}
          <Text style={styles.label} numberOfLines={1}>
            {item.label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  item: {
    alignItems: 'center',
    width: 70,
  },
  newCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1.4,
    borderColor: '#E5D8D2',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    width: 58,
    height: 58,
    borderRadius: 29,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 27,
    backgroundColor: Colors.ivory,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.8,
    color: Colors.dark,
    marginTop: 5,
    textAlign: 'center',
  },
});
