import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  Sparkles,
  Store,
  User,
} from 'lucide-react-native';
import {
  DroplineWordmark,
  IvoryWaveBackground,
  PrimaryButton,
} from '../components';
import {
  Colors,
  FontFamily,
  Layout,
  Radii,
  Spacing,
  Typography,
} from '../theme';
import type { UserRole } from '../types/auth';
import type { AccountSetupScreenProps } from '../types/navigation';

const ROLE_OPTIONS: Array<{
  role: UserRole;
  description: string;
  Icon: typeof ShoppingBag;
}> = [
  {
    role: 'Shopper',
    description: 'Discover curated fashion & earn on orders',
    Icon: ShoppingBag,
  },
  {
    role: 'Creator',
    description: 'Post shoppable reels & earn commissions',
    Icon: Sparkles,
  },
  {
    role: 'Brand',
    description: 'Showcase collections & collaborate with creators',
    Icon: Store,
  },
];

/**
 * Placeholder Account Setup / Profile Creation screen continuing the ivory + coral theme.
 */
export const AccountSetupScreen: React.FC<AccountSetupScreenProps> = ({
  navigation,
  route,
}) => {
  const { fullPhoneNumber } = route.params;
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('Shopper');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleComplete = () => {
    Keyboard.dismiss();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setErrorMsg('Please enter your full name to continue.');
      return;
    }
    setErrorMsg(null);
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'Home',
          params: {
            userName: trimmed,
            userRole: role,
            fullPhoneNumber,
          },
        },
      ],
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <IvoryWaveBackground variant="otp" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.headerRow}>
                <Pressable
                  onPress={() => navigation.goBack()}
                  style={({ pressed }) => [
                    styles.backButton,
                    pressed && { backgroundColor: Colors.peachSoft },
                  ]}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel="Go back"
                >
                  <ArrowLeft size={24} color={Colors.dark} strokeWidth={2.3} />
                </Pressable>
                <DroplineWordmark variant="light" scale={0.94} showTagline showUnderline />
                <View style={styles.headerSpacer} />
              </View>

              <View style={styles.headingBlock}>
                <View style={styles.verifiedBadge}>
                  <CheckCircle2 size={14} color={Colors.success} strokeWidth={2.4} />
                  <Text style={styles.verifiedText}>{fullPhoneNumber} verified</Text>
                </View>
                <Text style={styles.title} accessibilityRole="header">
                  Set Up Your Profile
                </Text>
                <Text style={styles.subtitle}>
                  Personalize your DROPLINE experience in seconds.
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Full Name</Text>
                <View
                  style={[
                    styles.inputWrap,
                    Boolean(errorMsg) && styles.inputWrapError,
                  ]}
                >
                  <User size={18} color={Colors.secondaryText} />
                  <TextInput
                    value={name}
                    onChangeText={(text) => {
                      setName(text);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="e.g. Ananya Sharma"
                    placeholderTextColor={Colors.placeholder}
                    style={styles.input}
                    autoCapitalize="words"
                    returnKeyType="done"
                    onSubmitEditing={handleComplete}
                    accessibilityLabel="Full name"
                  />
                </View>
                {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Choose Your Primary Role</Text>
                <View style={styles.roleList}>
                  {ROLE_OPTIONS.map(({ role: optionRole, description, Icon }) => {
                    const selected = role === optionRole;
                    return (
                      <Pressable
                        key={optionRole}
                        onPress={() => setRole(optionRole)}
                        style={({ pressed }) => [
                          styles.roleCard,
                          selected && styles.roleCardSelected,
                          pressed && { opacity: 0.9 },
                        ]}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: selected }}
                      >
                        <View
                          style={[
                            styles.roleIconWrap,
                            selected && styles.roleIconWrapSelected,
                          ]}
                        >
                          <Icon
                            size={20}
                            color={selected ? Colors.white : Colors.coral}
                            strokeWidth={2.2}
                          />
                        </View>
                        <View style={styles.roleCopy}>
                          <Text style={styles.roleTitle}>{optionRole}</Text>
                          <Text style={styles.roleDesc}>{description}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <PrimaryButton
                label="Continue to DROPLINE"
                onPress={handleComplete}
                style={styles.ctaButton}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.ivory,
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: 10,
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  headerSpacer: {
    width: 32,
  },
  headingBlock: {
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 22,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.successBg,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginBottom: 12,
  },
  verifiedText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12.5,
    color: Colors.success,
  },
  title: {
    ...Typography.screenTitle,
    color: Colors.dark,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 14.5,
    color: Colors.bodyText,
    textAlign: 'center',
    marginTop: 6,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Colors.dark,
    marginBottom: 8,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1.25,
    borderColor: Colors.coralBorder,
    paddingHorizontal: 14,
    height: Layout.inputHeight,
  },
  inputWrapError: {
    borderColor: Colors.error,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    ...Typography.input,
    color: Colors.dark,
    paddingVertical: 0,
  },
  errorText: {
    fontFamily: FontFamily.medium,
    fontSize: 12.5,
    color: Colors.error,
    marginTop: 6,
    marginLeft: 4,
  },
  roleList: {
    gap: 12,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1.25,
    borderColor: Colors.dividerLight,
  },
  roleCardSelected: {
    borderColor: Colors.coral,
    backgroundColor: Colors.peachSoft,
  },
  roleIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  roleIconWrapSelected: {
    backgroundColor: Colors.coral,
  },
  roleCopy: {
    flex: 1,
  },
  roleTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Colors.dark,
    marginBottom: 2,
  },
  roleDesc: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.bodyText,
  },
  ctaButton: {
    marginTop: Spacing.sm,
  },
});
