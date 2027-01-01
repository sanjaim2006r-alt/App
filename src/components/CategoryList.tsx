import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, FontFamily } from '../theme';
import type { CategoryItem } from '../types/commerce';

interface CategoryListProps {
  categories: CategoryItem[];
  onPressCategory: (category: CategoryItem) => void;
}

/**
 * Five-column circular fashion category row: Sarees, Kurtis, Tops, Women, Men.
 */
export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  onPressCategory,
}) => {
  return (
    <View style={styles.row}>
      {categories.map((cat) => (
        <Pressable
          key={cat.id}
          onPress={() => onPressCategory(cat)}
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`Browse ${cat.label}`}
        >
          <View style={[styles.circle, { backgroundColor: cat.bgColor }]}>
            <Image
              source={cat.image}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.label} numberOfLines={1}>
            {cat.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3E7E1',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11.5,
    color: Colors.dark,
    marginTop: 6,
    textAlign: 'center',
  },
});
