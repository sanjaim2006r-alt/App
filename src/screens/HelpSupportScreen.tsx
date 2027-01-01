import React, { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  ChevronDown,
  ChevronUp,
  Coins,
  CreditCard,
  Flag,
  MessageCircle,
  Package,
  User,
} from 'lucide-react-native';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingsSearch } from '../components/settings/SettingsSearch';
import { MOCK_FAQS } from '../data/mockSocial';
import { Colors, FontFamily, Radii } from '../theme';
import type { FaqItem } from '../types/social';
import type { HelpSupportScreenProps } from '../types/navigation';

const HELP_CATS: Array<{ key: FaqItem['category']; label: string; Icon: typeof Package }> = [
  { key: 'Orders', label: 'Orders & Delivery', Icon: Package },
  { key: 'Payments', label: 'Payments & Refunds', Icon: CreditCard },
  { key: 'Points', label: 'Shopping Points', Icon: Coins },
  { key: 'Account', label: 'Account Issues', Icon: User },
];

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<FaqItem['category'] | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(MOCK_FAQS[0].id);

  const visibleFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_FAQS.filter((faq) => {
      if (selectedCat && faq.category !== selectedCat) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCat]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <SettingsHeader
            title="Help & Support"
            onBack={() => navigation.goBack()}
          />

          <View style={styles.searchWrap}>
            <SettingsSearch
              value={query}
              onChangeText={setQuery}
              placeholder="Search help topics..."
            />
          </View>

          {/* Topic Tiles */}
          <View style={styles.topicsGrid}>
            {HELP_CATS.map(({ key, label, Icon }) => {
              const active = selectedCat === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => setSelectedCat(active ? null : key)}
                  style={[styles.topicCard, active && styles.topicCardActive]}
                >
                  <Icon
                    size={20}
                    color={active ? Colors.white : Colors.coral}
                    strokeWidth={2.1}
                  />
                  <Text style={[styles.topicLabel, active && { color: Colors.white }]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

          <View style={styles.faqList}>
            {visibleFaqs.map((faq) => {
              const open = expandedId === faq.id;
              return (
                <Pressable
                  key={faq.id}
                  onPress={() => setExpandedId(open ? null : faq.id)}
                  style={styles.faqCard}
                >
                  <View style={styles.faqHeader}>
                    <Text style={styles.faqQ}>{faq.question}</Text>
                    {open ? (
                      <ChevronUp size={18} color={Colors.coral} />
                    ) : (
                      <ChevronDown size={18} color={Colors.secondaryText} />
                    )}
                  </View>
                  {open ? <Text style={styles.faqA}>{faq.answer}</Text> : null}
                </Pressable>
              );
            })}
          </View>

          {/* Contact & Report */}
          <View style={styles.supportRow}>
            <Pressable
              onPress={() =>
                Alert.alert(
                  'Report a Problem',
                  'Demo feedback recorded. In a live app, you would attach screenshots and order IDs here.',
                )
              }
              style={styles.supportOutlineBtn}
            >
              <Flag size={16} color={Colors.dark} />
              <Text style={styles.supportOutlineText}>Report a Problem</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Contact Support',
                  'Demo support hours: 9 AM – 9 PM IST\nsupport@dropline.example (placeholder)',
                )
              }
              style={styles.supportCoralBtn}
            >
              <MessageCircle size={16} color={Colors.white} />
              <Text style={styles.supportCoralText}>Contact Support</Text>
            </Pressable>
          </View>
        </ScrollView>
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
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  searchWrap: {
    marginTop: 4,
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
  },
  topicCard: {
    width: '48.2%',
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  topicCardActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  topicLabel: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: 12.2,
    color: Colors.dark,
  },
  sectionTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16.5,
    color: Colors.dark,
    marginTop: 20,
    marginBottom: 10,
  },
  faqList: {
    gap: 10,
  },
  faqCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  faqQ: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: 13.8,
    color: Colors.dark,
  },
  faqA: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.bodyText,
    marginTop: 8,
  },
  supportRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  supportOutlineBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radii.pill,
    borderWidth: 1.2,
    borderColor: '#E5D8D2',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  supportOutlineText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.8,
    color: Colors.dark,
  },
  supportCoralBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radii.pill,
    backgroundColor: Colors.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  supportCoralText: {
    fontFamily: FontFamily.bold,
    fontSize: 12.8,
    color: Colors.white,
  },
});
