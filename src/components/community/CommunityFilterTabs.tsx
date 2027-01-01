import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Flame, Folder, User } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';

export type CommunityFilter =
  | 'For You'
  | 'Following'
  | 'Trending'
  | 'Collections'
  | 'My Posts';

const FILTERS: CommunityFilter[] = [
  'For You',
  'Following',
  'Trending',
  'Collections',
  'My Posts',
];

interface CommunityFilterTabsProps {
  active: CommunityFilter;
  onSelect: (filter: CommunityFilter) => void;
}

export const CommunityFilterTabs: React.FC<CommunityFilterTabsProps> = ({
  active,
  onSelect,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {FILTERS.map((filter) => {
        const isActive = active === filter;
        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            style={[styles.chip, isActive && styles.chipActive]}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            {filter === 'Trending' ? (
              <Flame
                size={13}
                color={isActive ? Colors.white : Colors.coral}
                fill={isActive ? Colors.white : '#FF9238'}
              />
            ) : filter === 'Collections' ? (
              <Folder
                size={13}
                color={isActive ? Colors.white : Colors.dark}
                strokeWidth={2}
              />
            ) : filter === 'My Posts' ? (
              <User
                size={13}
                color={isActive ? Colors.white : Colors.dark}
                strokeWidth={2}
              />
            ) : null}
            <Text style={[styles.text, isActive && styles.textActive]}>
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EFE4DF',
  },
  chipActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  text: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  textActive: {
    color: Colors.white,
  },
});
