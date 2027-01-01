import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { ScanLine, Search, X } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onPressVisualSearch?: () => void;
  onSubmit?: () => void;
  autoFocus?: boolean;
}

/**
 * Rounded white pill search bar with magnifying glass, clear control, and visual search icon.
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search products, creators, reels...',
  onPressVisualSearch,
  onSubmit,
  autoFocus = false,
}) => {
  return (
    <View style={styles.container}>
      <Search size={19} color={Colors.dark} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.secondaryText}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        autoFocus={autoFocus}
        autoCorrect={false}
        accessibilityLabel={placeholder}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          style={styles.iconBtn}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <X size={17} color={Colors.secondaryText} strokeWidth={2.2} />
        </Pressable>
      ) : null}
      {onPressVisualSearch ? (
        <Pressable
          onPress={onPressVisualSearch}
          hitSlop={8}
          style={styles.iconBtn}
          accessibilityRole="button"
          accessibilityLabel="Visual search"
        >
          <ScanLine size={19} color={Colors.dark} strokeWidth={1.9} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    height: 46,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EFE7E2',
    ...Platform.select({
      ios: {
        shadowColor: '#2B1510',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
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
