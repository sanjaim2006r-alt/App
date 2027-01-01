import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Pencil, Share2, UserPlus } from 'lucide-react-native';
import { Colors, FontFamily, Radii } from '../../theme';

interface ProfileActionsProps {
  onEditProfile: () => void;
  onShareProfile: () => void;
  onFindPeople: () => void;
}

export const ProfileActions: React.FC<ProfileActionsProps> = ({
  onEditProfile,
  onShareProfile,
  onFindPeople,
}) => {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onEditProfile}
        style={({ pressed }) => [styles.editBtn, pressed && { opacity: 0.88 }]}
        accessibilityRole="button"
        accessibilityLabel="Edit Profile"
      >
        <Pencil size={15} color={Colors.white} strokeWidth={2.4} />
        <Text style={styles.editText}>Edit Profile</Text>
      </Pressable>

      <Pressable
        onPress={onShareProfile}
        style={({ pressed }) => [styles.shareBtn, pressed && { opacity: 0.82 }]}
        accessibilityRole="button"
        accessibilityLabel="Share Profile"
      >
        <Share2 size={15} color={Colors.dark} strokeWidth={2.2} />
        <Text style={styles.shareText}>Share Profile</Text>
      </Pressable>

      <Pressable
        onPress={onFindPeople}
        style={({ pressed }) => [styles.addFriendBtn, pressed && { opacity: 0.82 }]}
        accessibilityRole="button"
        accessibilityLabel="Add friend or find people"
      >
        <UserPlus size={18} color={Colors.dark} strokeWidth={2.1} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },
  editBtn: {
    flex: 1.1,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  editText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.white,
  },
  shareBtn: {
    flex: 1.1,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1,
    borderColor: '#F3DFD7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  shareText: {
    fontFamily: FontFamily.bold,
    fontSize: 13.5,
    color: Colors.dark,
  },
  addFriendBtn: {
    width: 42,
    height: 40,
    borderRadius: 14,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1,
    borderColor: '#F3DFD7',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
