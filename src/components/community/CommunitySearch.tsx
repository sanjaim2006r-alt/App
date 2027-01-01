import React from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Search, SlidersHorizontal, X } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';

interface CommunitySearchProps {
  value: string;
  onChangeText: (text: string) => void;
  onPressFilter: () => void;
}

export const CommunitySearch: React.FC<CommunitySearchProps> = ({
  value,
  onChangeText,
  onPressFilter,
}) => {
  return (
    <View style={styles.box}>
      <Search size={19} color={Colors.dark} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search posts, styles, collections..."
        placeholderTextColor={Colors.secondaryText}
        style={styles.input}
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8} style={styles.iconBtn}>
          <X size={16} color={Colors.secondaryText} />
        </Pressable>
      ) : null}
      <Pressable
        onPress={onPressFilter}
        hitSlop={8}
        style={styles.iconBtn}
        accessibilityRole="button"
        accessibilityLabel="Filter community feed"
      >
        <SlidersHorizontal size={18} color={Colors.dark} strokeWidth={2} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    height: 44,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EFE4DF',
    ...Platform.select({
      ios: {
        shadowColor: '#2B1510',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
      },
      android: {
        elevation: 1,
      },
      default: {},
    }),
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Colors.dark,
    paddingVertical: 0,
  },
  iconBtn: {
    padding: 4,
    marginLeft: 4,
  },
});
