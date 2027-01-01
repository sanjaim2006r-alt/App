import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Bookmark,
  Clapperboard,
  Grid3x3,
  Heart,
  Layers,
} from 'lucide-react-native';
import { Colors, FontFamily } from '../../theme';

export type ProfileTabKey = 'Posts' | 'Reels' | 'Collections' | 'Liked' | 'Saved';

interface ProfileContentTabsProps {
  activeTab: ProfileTabKey;
  onChangeTab: (tab: ProfileTabKey) => void;
}

const TABS: Array<{ key: ProfileTabKey; Icon: typeof Grid3x3 }> = [
  { key: 'Posts', Icon: Grid3x3 },
  { key: 'Reels', Icon: Clapperboard },
  { key: 'Collections', Icon: Layers },
  { key: 'Liked', Icon: Heart },
  { key: 'Saved', Icon: Bookmark },
];

export const ProfileContentTabs: React.FC<ProfileContentTabsProps> = ({
  activeTab,
  onChangeTab,
}) => {
  return (
    <View style={styles.row}>
      {TABS.map(({ key, Icon }) => {
        const active = activeTab === key;
        return (
          <Pressable
            key={key}
            onPress={() => onChangeTab(key)}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={key}
          >
            <Icon
              size={20}
              color={active ? Colors.coral : Colors.secondaryText}
              strokeWidth={active ? 2.2 : 1.8}
            />
            <Text style={[styles.label, active && styles.labelActive]}>
              {key}
            </Text>
            <View style={[styles.indicator, active && styles.indicatorActive]} />
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EBDED8',
    marginTop: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.8,
    color: Colors.secondaryText,
    marginTop: 3,
    marginBottom: 7,
  },
  labelActive: {
    fontFamily: FontFamily.bold,
    color: Colors.coral,
  },
  indicator: {
    height: 2.5,
    width: '72%',
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    backgroundColor: Colors.coral,
  },
});
