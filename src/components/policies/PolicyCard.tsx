import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ChevronRight,
  FileText,
  PackageCheck,
  PlaySquare,
  ShieldCheck,
  Truck,
} from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';
import type { PolicyItem } from '../../types/social';

interface PolicyCardProps {
  policy: PolicyItem;
  onPress: () => void;
}

const ICON_MAP = {
  terms: FileText,
  privacy: ShieldCheck,
  returns: PackageCheck,
  shipping: Truck,
  content: PlaySquare,
};

export const PolicyCard: React.FC<PolicyCardProps> = ({ policy, onPress }) => {
  const Icon = ICON_MAP[policy.iconKey];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: Colors.peachSoft }]}
      accessibilityRole="button"
      accessibilityLabel={policy.title}
    >
      <View style={styles.iconTile}>
        <Icon size={22} color={Colors.coral} strokeWidth={2.1} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{policy.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {policy.description}
        </Text>
      </View>
      <ChevronRight size={19} color={Colors.secondaryText} strokeWidth={2.1} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F3E7E2',
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  copy: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 15,
    color: Colors.dark,
  },
  desc: {
    fontFamily: FontFamily.medium,
    fontSize: 12.2,
    lineHeight: 17,
    color: Colors.secondaryText,
    marginTop: 2,
  },
});
