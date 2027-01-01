import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Colors, FontFamily } from '../../theme';

interface SettingsMenuItemProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  isLast?: boolean;
  onPress: () => void;
}

export const SettingsMenuItem: React.FC<SettingsMenuItemProps> = ({
  icon,
  label,
  value,
  isLast = false,
  onPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !isLast && styles.borderBottom,
        pressed && { backgroundColor: Colors.peachSoft },
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View style={styles.iconSlot}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
      {value ? <Text style={styles.value}>{value}</Text> : null}
      <ChevronRight size={17} color={Colors.secondaryText} strokeWidth={2.1} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  borderBottom: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F0E6E2',
  },
  iconSlot: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  label: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: 14.5,
    color: Colors.dark,
  },
  value: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.secondaryText,
    marginRight: 6,
  },
});
