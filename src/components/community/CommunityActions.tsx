import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Bookmark, Heart, Share2, Sparkles } from 'lucide-react-native';
import { formatCompactCount } from '../../data/mockCatalog';
import { Colors, FontFamily, Radii } from '../../theme';

interface CommunityActionsProps {
  likesCount: number;
  sharesCount: number;
  isLiked: boolean;
  isSaved: boolean;
  earnPoints: number;
  pointsStatus?: 'Approved' | 'Pending';
  onToggleLike: () => void;
  onShare: () => void;
  onToggleSave: () => void;
}

export const CommunityActions: React.FC<CommunityActionsProps> = ({
  likesCount,
  sharesCount,
  isLiked,
  isSaved,
  earnPoints,
  pointsStatus = 'Approved',
  onToggleLike,
  onShare,
  onToggleSave,
}) => {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Pressable onPress={onToggleLike} style={styles.btn} hitSlop={6}>
          <Heart
            size={19}
            color={isLiked ? Colors.coral : Colors.dark}
            fill={isLiked ? Colors.coral : 'transparent'}
            strokeWidth={2}
          />
          <Text style={[styles.count, isLiked && { color: Colors.coral }]}>
            {formatCompactCount(likesCount)}
          </Text>
        </Pressable>

        <Pressable onPress={onShare} style={styles.btn} hitSlop={6}>
          <Share2 size={18} color={Colors.dark} strokeWidth={2} />
          <Text style={styles.count}>{formatCompactCount(sharesCount)}</Text>
        </Pressable>

        <Pressable onPress={onToggleSave} style={styles.btn} hitSlop={6}>
          <Bookmark
            size={18}
            color={isSaved ? Colors.coral : Colors.dark}
            fill={isSaved ? Colors.coral : 'transparent'}
            strokeWidth={2}
          />
          <Text style={[styles.count, isSaved && { color: Colors.coral }]}>
            {isSaved ? 'Saved' : 'Save'}
          </Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.pointsPill,
          pointsStatus === 'Pending' && styles.pointsPillPending,
        ]}
      >
        <Sparkles size={12} color="#F5A623" fill="#F5A623" />
        <Text style={styles.pointsText}>
          {pointsStatus === 'Pending'
            ? `Est. ${earnPoints} pts`
            : `Earn ${earnPoints} pts`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 11,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#F2E7E2',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  count: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    color: Colors.dark,
  },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF4E0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  pointsPillPending: {
    backgroundColor: '#F3EEFE',
  },
  pointsText: {
    fontFamily: FontFamily.bold,
    fontSize: 11.2,
    color: '#A16207',
  },
});
