import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';

interface SettingsSearchProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const SettingsSearch: React.FC<SettingsSearchProps> = ({
  value,
  onChangeText,
  placeholder = 'Search settings...',
}) => {
  return (
    <View style={styles.box}>
      <Search size={18} color={Colors.dark} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.secondaryText}
        style={styles.input}
        autoCorrect={false}
      />
      {value.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8}>
          <X size={16} color={Colors.secondaryText} />
        </Pressable>
      ) : null}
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
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.dark,
    paddingVertical: 0,
  },
});
