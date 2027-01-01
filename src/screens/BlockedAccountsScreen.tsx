import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { useAppState } from '../context/AppStateContext';
import { Colors, FontFamily, Radii } from '../theme';
import type { BlockedAccountsScreenProps } from '../types/navigation';

export const BlockedAccountsScreen: React.FC<BlockedAccountsScreenProps> = ({
  navigation,
}) => {
  const { blockedUsers, unblockUser } = useAppState();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <SettingsHeader
            title="Blocked Accounts"
            onBack={() => navigation.goBack()}
          />

          {blockedUsers.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No blocked accounts</Text>
              <Text style={styles.emptySub}>
                Accounts you block will appear here so you can manage them anytime.
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {blockedUsers.map((user) => (
                <View key={user.id} style={styles.card}>
                  <Image source={user.avatar} style={styles.avatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.username}>@{user.username}</Text>
                    <Text style={styles.meta}>
                      {user.fullName} · Blocked {user.blockedOn}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => unblockUser(user.id)}
                    style={styles.unblockBtn}
                  >
                    <Text style={styles.unblockText}>Unblock</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.ivory },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  list: { gap: 10, marginTop: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 13,
    borderWidth: 1,
    borderColor: '#F2E7E2',
    gap: 12,
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  username: { fontFamily: FontFamily.bold, fontSize: 14, color: Colors.dark },
  meta: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  unblockBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1,
    borderColor: Colors.coralBorderLight,
  },
  unblockText: { fontFamily: FontFamily.bold, fontSize: 12.2, color: Colors.coral },
  emptyBox: { paddingVertical: 60, alignItems: 'center', paddingHorizontal: 20 },
  emptyTitle: { fontFamily: FontFamily.extraBold, fontSize: 16, color: Colors.dark },
  emptySub: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.secondaryText,
    textAlign: 'center',
    marginTop: 6,
  },
});
