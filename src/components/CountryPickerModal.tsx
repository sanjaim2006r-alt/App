import React, { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, Search, X } from 'lucide-react-native';
import { COUNTRIES } from '../data/countries';
import { Colors, FontFamily, Radii, Spacing, Typography } from '../theme';
import type { CountryOption } from '../types/auth';
import { CountryFlag } from './CountryFlag';

interface CountryPickerModalProps {
  visible: boolean;
  selected: CountryOption;
  onSelect: (country: CountryOption) => void;
  onClose: () => void;
}

export const CountryPickerModal: React.FC<CountryPickerModalProps> = ({
  visible,
  selected,
  onSelect,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filteredCountries = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.dialCode.includes(trimmed) ||
        c.iso2.toLowerCase().includes(trimmed),
    );
  }, [query]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const handlePick = (country: CountryOption) => {
    onSelect(country);
    setQuery('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <Pressable style={styles.scrim} onPress={handleClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>Select Country</Text>
            <Pressable
              onPress={handleClose}
              style={styles.closeBtn}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Close country picker"
            >
              <X size={20} color={Colors.dark} strokeWidth={2.2} />
            </Pressable>
          </View>

          <View style={styles.searchBox}>
            <Search size={18} color={Colors.secondaryText} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search country or dial code"
              placeholderTextColor={Colors.placeholder}
              style={styles.searchInput}
              autoCorrect={false}
              clearButtonMode="while-editing"
              accessibilityLabel="Search country"
            />
          </View>

          <FlatList
            data={filteredCountries}
            keyExtractor={(item) => item.iso2}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No matching country found.</Text>
            }
            renderItem={({ item }) => {
              const isSelected = item.iso2 === selected.iso2;
              return (
                <Pressable
                  onPress={() => handlePick(item)}
                  style={({ pressed }) => [
                    styles.row,
                    isSelected && styles.rowSelected,
                    pressed && styles.rowPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name} ${item.dialCode}`}
                  accessibilityState={{ selected: isSelected }}
                >
                  <CountryFlag country={item} width={28} />
                  <Text style={styles.countryName}>{item.name}</Text>
                  <Text style={styles.dialCode}>{item.dialCode}</Text>
                  {isSelected ? (
                    <View style={styles.checkWrap}>
                      <Check size={16} color={Colors.coral} strokeWidth={2.8} />
                    </View>
                  ) : null}
                </Pressable>
              );
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.ivory,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '72%',
    paddingTop: 10,
    paddingHorizontal: Spacing.lg,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4.5,
    borderRadius: 99,
    backgroundColor: Colors.divider,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    ...Typography.sectionTitle,
    color: Colors.dark,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.divider,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.dark,
    paddingVertical: 0,
  },
  listContent: {
    paddingBottom: 12,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.dividerLight,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  rowSelected: {
    backgroundColor: Colors.peachSoft,
  },
  rowPressed: {
    backgroundColor: Colors.peach,
  },
  countryName: {
    flex: 1,
    marginLeft: 12,
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Colors.dark,
  },
  dialCode: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14.5,
    color: Colors.secondaryText,
    marginRight: 6,
  },
  checkWrap: {
    width: 24,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.secondaryText,
    ...Typography.body,
    paddingVertical: 24,
  },
});
