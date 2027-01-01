import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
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
import { Check, CheckCircle2, Sparkles } from 'lucide-react-native';
import { PrimaryButton } from '../components';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingsSearch } from '../components/settings/SettingsSearch';
import { useAppState } from '../context/AppStateContext';
import { formatINR, MOCK_PRODUCTS } from '../data/mockCatalog';
import { PHOTO_LIBRARY_CHOICES } from '../data/mockSocial';
import { Colors, FontFamily, Radii } from '../theme';
import type { CreatePostScreenProps } from '../types/navigation';

const HASHTAG_SUGGESTIONS = [
  '#SareeLooks',
  '#FestiveStyle',
  '#DailyWear',
  '#WeddingEdit',
  '#OfficeWear',
];

export const CreatePostScreen: React.FC<CreatePostScreenProps> = ({
  navigation,
  route,
}) => {
  const {
    profile,
    orders,
    createCommunityPost,
    incrementOrderReelCount,
  } = useAppState();

  const deliveredOrders = useMemo(
    () => orders.filter((o) => o.status === 'Delivered'),
    [orders],
  );

  const [selectedImages, setSelectedImages] = useState<ImageSourcePropType[]>([
    PHOTO_LIBRARY_CHOICES[0],
    PHOTO_LIBRARY_CHOICES[1],
  ]);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('#SareeLooks #FestiveStyle');
  const [productQuery, setProductQuery] = useState('');
  const [linkedProductId, setLinkedProductId] = useState<string>(
    route.params?.preselectedProductId ??
      deliveredOrders[0]?.productId ??
      MOCK_PRODUCTS[0].id,
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>(
    route.params?.preselectedOrderId ?? deliveredOrders[0]?.id,
  );

  const linkedProduct =
    MOCK_PRODUCTS.find((p) => p.id === linkedProductId) ?? MOCK_PRODUCTS[0];
  const isVerifiedPurchase = deliveredOrders.some(
    (o) => o.productId === linkedProductId,
  );

  const matchingProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return MOCK_PRODUCTS.slice(0, 4);
    return MOCK_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [productQuery]);

  const togglePhoto = (img: ImageSourcePropType) => {
    setSelectedImages((prev) => {
      if (prev.includes(img)) {
        return prev.length > 1 ? prev.filter((item) => item !== img) : prev;
      }
      if (prev.length >= 3) return [...prev.slice(1), img];
      return [...prev, img];
    });
  };

  const handlePublish = () => {
    if (caption.trim().length < 4) {
      Alert.alert('Add Caption', 'Please write a short caption for your post.');
      return;
    }

    const lines = [caption.trim(), hashtags.trim()].filter(Boolean);
    const estPoints = isVerifiedPurchase ? 50 : 20;

    createCommunityPost({
      authorId: profile.id,
      username: profile.username,
      creatorType: profile.creatorType,
      isVerified: profile.isVerified,
      avatar: profile.avatar,
      captionLines: lines,
      images: selectedImages,
      categoryTag: 'Saree Looks',
      isVerifiedPurchase,
      linkedProductId: linkedProduct.id,
      linkedProductName: linkedProduct.name,
      linkedProductPrice: linkedProduct.price,
      linkedProductOriginalPrice: linkedProduct.originalPrice,
      linkedProductDiscount: linkedProduct.discountLabel,
      linkedProductImage: linkedProduct.image,
      earnPoints: estPoints,
      pointsStatus: 'Pending',
    });

    if (selectedOrderId && route.params?.preselectedOrderId) {
      incrementOrderReelCount(selectedOrderId);
    }

    Alert.alert(
      'Post Published (Demo)',
      `Your post is now live in Community → My Posts.\nEstimated Shopping Points: ${estPoints} pts (marked Pending eligibility — not awarded immediately).`,
      [
        {
          text: 'View in Community',
          onPress: () =>
            navigation.navigate('MainTabs', { initialTab: 'Community' }),
        },
      ],
    );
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
            <SettingsHeader title="Create Post" onBack={() => navigation.goBack()} />

            {/* Multi-photo previews */}
            <Text style={styles.sectionTitle}>
              Selected Photos ({selectedImages.length}/3)
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.previewRow}
            >
              {selectedImages.map((img, i) => (
                <Image
                  key={i}
                  source={img}
                  style={styles.previewImg}
                  resizeMode="cover"
                />
              ))}
            </ScrollView>

            <Text style={styles.subLabel}>Tap demo photos to add or remove:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.libraryRow}
            >
              {PHOTO_LIBRARY_CHOICES.map((img, i) => {
                const chosen = selectedImages.includes(img);
                return (
                  <Pressable
                    key={i}
                    onPress={() => togglePhoto(img)}
                    style={[styles.libTile, chosen && styles.libTileActive]}
                  >
                    <Image source={img} style={styles.fillImg} resizeMode="cover" />
                    {chosen ? (
                      <View style={styles.libCheck}>
                        <Check size={12} color={Colors.white} strokeWidth={3} />
                      </View>
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Caption */}
            <Text style={styles.sectionTitle}>Caption &amp; Hashtags</Text>
            <TextInput
              value={caption}
              onChangeText={setCaption}
              placeholder="Share how you styled this look, fabric feel, or occasion..."
              placeholderTextColor={Colors.placeholder}
              multiline
              style={styles.captionInput}
            />
            <TextInput
              value={hashtags}
              onChangeText={setHashtags}
              placeholder="#SareeLooks #Festive"
              placeholderTextColor={Colors.placeholder}
              style={styles.hashInput}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.hashChips}
            >
              {HASHTAG_SUGGESTIONS.map((tag) => (
                <Pressable
                  key={tag}
                  onPress={() =>
                    setHashtags((prev) =>
                      prev.includes(tag) ? prev : `${prev} ${tag}`.trim(),
                    )
                  }
                  style={styles.hashChip}
                >
                  <Text style={styles.hashChipText}>{tag}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Delivered orders selector */}
            <Text style={styles.sectionTitle}>Link Purchased Product</Text>
            {deliveredOrders.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.ordersRow}
              >
                {deliveredOrders.map((ord) => {
                  const active = linkedProductId === ord.productId;
                  return (
                    <Pressable
                      key={ord.id}
                      onPress={() => {
                        setLinkedProductId(ord.productId);
                        setSelectedOrderId(ord.id);
                      }}
                      style={[styles.orderChip, active && styles.orderChipActive]}
                    >
                      <Image source={ord.productImage} style={styles.orderThumb} />
                      <View style={{ maxWidth: 140 }}>
                        <Text style={styles.orderChipName} numberOfLines={1}>
                          {ord.productName}
                        </Text>
                        <View style={styles.vpRow}>
                          <CheckCircle2 size={11} color="#168B47" />
                          <Text style={styles.vpText}>Verified Purchase</Text>
                        </View>
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            ) : null}

            <View style={{ marginTop: 10 }}>
              <SettingsSearch
                value={productQuery}
                onChangeText={setProductQuery}
                placeholder="Or search catalog products..."
              />
            </View>
            {productQuery.trim().length > 0 ? (
              <View style={styles.searchList}>
                {matchingProducts.map((p) => (
                  <Pressable
                    key={p.id}
                    onPress={() => {
                      setLinkedProductId(p.id);
                      setSelectedOrderId(undefined);
                      setProductQuery('');
                    }}
                    style={styles.searchRow}
                  >
                    <Image source={p.image} style={styles.searchThumb} />
                    <Text style={styles.searchName}>{p.name}</Text>
                    <Text style={styles.searchPrice}>{formatINR(p.price)}</Text>
                  </Pressable>
                ))}
              </View>
            ) : null}

            {/* Selected Product Preview + Reward Eligibility */}
            <View style={styles.previewCard}>
              <Image source={linkedProduct.image} style={styles.linkedImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.linkedName}>{linkedProduct.name}</Text>
                <Text style={styles.linkedPrice}>
                  {formatINR(linkedProduct.price)}
                </Text>
                <Text style={styles.linkedBadge}>
                  {isVerifiedPurchase
                    ? '✓ Verified Purchase linked'
                    : 'Catalog product linked'}
                </Text>
              </View>
            </View>

            <View style={styles.eligibilityCard}>
              <Sparkles size={16} color="#F5A623" fill="#F5A623" />
              <Text style={styles.eligibilityText}>
                Est. Shopping Points:{' '}
                <Text style={{ fontFamily: FontFamily.extraBold }}>
                  {isVerifiedPurchase ? 50 : 20} pts (Pending Eligibility)
                </Text>
                . Points are simulated as pending until review and are not awarded
                immediately on tap.
              </Text>
            </View>

            <PrimaryButton
              label="Publish Post"
              onPress={handlePublish}
              showArrow={false}
              style={{ marginTop: 18 }}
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
  content: { paddingHorizontal: 16, paddingBottom: 34 },
  sectionTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 14.5,
    color: Colors.dark,
    marginTop: 14,
    marginBottom: 8,
  },
  subLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 11.8,
    color: Colors.secondaryText,
    marginTop: 8,
    marginBottom: 6,
  },
  previewRow: { gap: 8 },
  previewImg: { width: 112, height: 132, borderRadius: 14, backgroundColor: Colors.peachSoft },
  libraryRow: { gap: 8 },
  libTile: {
    width: 60,
    height: 60,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  libTileActive: { borderColor: Colors.coral },
  fillImg: { width: '100%', height: '100%' },
  libCheck: {
    position: 'absolute',
    right: 4,
    top: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captionInput: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: '#EBDED8',
    padding: 12,
    minHeight: 86,
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.dark,
    textAlignVertical: 'top',
  },
  hashInput: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EBDED8',
    paddingHorizontal: 12,
    height: 42,
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Colors.coral,
    marginTop: 8,
  },
  hashChips: { gap: 6, marginTop: 8 },
  hashChip: {
    backgroundColor: Colors.peachSoft,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  hashChipText: { fontFamily: FontFamily.bold, fontSize: 11.5, color: Colors.coral },
  ordersRow: { gap: 8 },
  orderChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 8,
    borderWidth: 1.2,
    borderColor: '#EBDED8',
  },
  orderChipActive: { borderColor: Colors.coral, backgroundColor: Colors.peachSoft },
  orderThumb: { width: 42, height: 42, borderRadius: 10 },
  orderChipName: { fontFamily: FontFamily.bold, fontSize: 12.2, color: Colors.dark },
  vpRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  vpText: { fontFamily: FontFamily.bold, fontSize: 10, color: '#168B47' },
  searchList: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    marginTop: 6,
    padding: 8,
    borderWidth: 1,
    borderColor: '#EFE4DF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  searchThumb: { width: 34, height: 34, borderRadius: 8 },
  searchName: { flex: 1, fontFamily: FontFamily.semiBold, fontSize: 13, color: Colors.dark },
  searchPrice: { fontFamily: FontFamily.bold, fontSize: 13, color: Colors.dark },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#F2E7E2',
  },
  linkedImg: { width: 52, height: 52, borderRadius: 12 },
  linkedName: { fontFamily: FontFamily.bold, fontSize: 14, color: Colors.dark },
  linkedPrice: { fontFamily: FontFamily.extraBold, fontSize: 15, color: Colors.dark, marginTop: 2 },
  linkedBadge: { fontFamily: FontFamily.semiBold, fontSize: 11.2, color: '#168B47', marginTop: 2 },
  eligibilityCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FFF4E0',
    borderRadius: 14,
    padding: 12,
    marginTop: 10,
  },
  eligibilityText: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 17,
    color: '#7A4E00',
  },
});
