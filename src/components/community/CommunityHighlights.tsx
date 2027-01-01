import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Plus } from 'lucide-react-native';
import { IMG } from '../../data/mockCatalog';
import { Colors, FontFamily } from '../../theme';

interface HighlightDef {
  id: string;
  label: string;
  isCreate?: boolean;
  image?: ImageSourcePropType;
}

const COMMUNITY_HIGHLIGHTS: HighlightDef[] = [
  { id: 'create', label: 'Create Post', isCreate: true },
  { id: 'saree', label: 'Saree Looks', image: IMG.catSareeFold },
  { id: 'festive', label: 'Festive Style', image: IMG.heroSaree },
  { id: 'daily', label: 'Daily Wear', image: IMG.kurtiGreen },
  { id: 'wedding', label: 'Wedding', image: IMG.reelPurple },
  { id: 'office', label: 'Office Wear', image: IMG.topMaroon },
];

interface CommunityHighlightsProps {
  selectedTag: string | null;
  onPressCreatePost: () => void;
  onSelectTag: (tag: string | null) => void;
}

export const CommunityHighlights: React.FC<CommunityHighlightsProps> = ({
  selectedTag,
  onPressCreatePost,
  onSelectTag,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {COMMUNITY_HIGHLIGHTS.map((item) => {
        const isSelected = selectedTag === item.label;
        return (
          <Pressable
            key={item.id}
            onPress={() => {
              if (item.isCreate) {
                onPressCreatePost();
              } else {
                onSelectTag(isSelected ? null : item.label);
              }
            }}
            style={({ pressed }) => [styles.item, pressed && { opacity: 0.78 }]}
          >
            {item.isCreate ? (
              <View style={styles.createCircle}>
                <Plus size={25} color={Colors.white} strokeWidth={2.2} />
              </View>
            ) : (
              <View style={[styles.imageWrap, isSelected && styles.imageWrapSelected]}>
                {item.image ? (
                  <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : null}
              </View>
            )}
            <Text
              style={[styles.label, isSelected && styles.labelSelected]}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    gap: 11,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  item: {
    alignItems: 'center',
    width: 72,
  },
  createCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2E1612',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#F3DFD7',
    backgroundColor: Colors.peachSoft,
  },
  imageWrapSelected: {
    borderColor: Colors.coral,
    borderWidth: 2.5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.6,
    color: Colors.dark,
    marginTop: 6,
    textAlign: 'center',
  },
  labelSelected: {
    fontFamily: FontFamily.bold,
    color: Colors.coral,
  },
});
