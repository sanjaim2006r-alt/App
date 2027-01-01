import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Lock } from 'lucide-react-native';
import { PrimaryButton } from '../components';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { AVATAR_CHOICES } from '../data/mockSocial';
import { Colors, FontFamily, Radii } from '../theme';
import type { UserProfile } from '../types/social';
import type { EditProfileScreenProps } from '../types/navigation';

const GENDERS: UserProfile['gender'][] = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
];

export const EditProfileScreen: React.FC<EditProfileScreenProps> = ({ navigation }) => {
  const { profile, updateProfile } = useAppState();
  const [avatar, setAvatar] = useState(profile.avatar);
  const [fullName, setFullName] = useState(profile.fullName);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bioLines.join('\n'));
  const [dob, setDob] = useState(profile.dob);
  const [email, setEmail] = useState(profile.email);
  const [gender, setGender] = useState<UserProfile['gender']>(profile.gender);
  const [location, setLocation] = useState(profile.location);

  const handleSave = () => {
    const bioLines = bio
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 3);
    updateProfile({
      avatar,
      fullName: fullName.trim() || profile.fullName,
      username: username.trim().replace(/\s+/g, '_') || profile.username,
      bioLines: bioLines.length > 0 ? bioLines : profile.bioLines,
      dob: dob.trim(),
      email: email.trim(),
      gender,
      location: location.trim(),
    });
    Alert.alert('Profile Updated', 'Your changes have been saved locally (demo).', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <SettingsHeader title="Edit Profile" onBack={() => navigation.goBack()} />

            {/* Avatar selector */}
            <View style={styles.avatarCenter}>
              <Image source={avatar} style={styles.avatarLarge} resizeMode="cover" />
              <Text style={styles.pickLabel}>Tap to preview photo</Text>
              <View style={styles.choicesRow}>
                {AVATAR_CHOICES.map((img, i) => (
                  <Pressable
                    key={i}
                    onPress={() => setAvatar(img)}
                    style={[
                      styles.choiceWrap,
                      avatar === img && styles.choiceActive,
                    ]}
                  >
                    <Image source={img} style={styles.choiceImg} resizeMode="cover" />
                  </Pressable>
                ))}
              </View>
            </View>

            <Text style={styles.sectionTitle}>Public Profile</Text>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput value={fullName} onChangeText={setFullName} style={styles.input} />

              <Text style={styles.label}>Username</Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                style={styles.input}
              />

              <Text style={styles.label}>Bio (up to 3 lines)</Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={3}
                style={[styles.input, styles.textArea]}
              />
            </View>

            <View style={styles.privateHeader}>
              <Lock size={14} color={Colors.coral} />
              <Text style={styles.sectionTitleNoTop}>
                Private Account Details (Hidden from Public Profile)
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Date of Birth</Text>
              <TextInput
                value={dob}
                onChangeText={setDob}
                placeholder="YYYY-MM-DD"
                style={styles.input}
              />

              <Text style={styles.label}>Email Address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />

              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderWrap}>
                {GENDERS.map((g) => (
                  <Pressable
                    key={g}
                    onPress={() => setGender(g)}
                    style={[styles.genderChip, gender === g && styles.genderChipActive]}
                  >
                    <Text
                      style={[styles.genderText, gender === g && { color: Colors.white }]}
                    >
                      {g}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.label}>Location</Text>
              <TextInput value={location} onChangeText={setLocation} style={styles.input} />
            </View>

            <PrimaryButton
              label="Save Changes"
              onPress={handleSave}
              showArrow={false}
              style={{ marginTop: 22 }}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.ivory },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  avatarCenter: { alignItems: 'center', marginTop: 8, marginBottom: 16 },
  avatarLarge: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 2.5,
    borderColor: Colors.coral,
  },
  pickLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Colors.secondaryText,
    marginTop: 8,
    marginBottom: 8,
  },
  choicesRow: { flexDirection: 'row', gap: 10 },
  choiceWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  choiceActive: { borderColor: Colors.coral },
  choiceImg: { width: '100%', height: '100%' },
  sectionTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 13.5,
    color: Colors.dark,
    marginTop: 10,
    marginBottom: 8,
  },
  privateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 18,
    marginBottom: 8,
  },
  sectionTitleNoTop: {
    fontFamily: FontFamily.extraBold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  fieldGroup: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  label: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Colors.secondaryText,
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    backgroundColor: Colors.ivory,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EBDED8',
    paddingHorizontal: 12,
    height: 44,
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Colors.dark,
  },
  textArea: {
    height: 80,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  genderWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genderChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#E5D8D2',
    backgroundColor: Colors.ivory,
  },
  genderChipActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  genderText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Colors.dark,
  },
});
