import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera } from 'lucide-react-native';
import { Colors } from '../../theme';

interface ProfileAvatarProps {
  source: ImageSourcePropType;
  size?: number;
  onPressChangePhoto: () => void;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  source,
  size = 94,
  onPressChangePhoto,
}) => {
  const innerSize = size - 7;
  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <LinearGradient
        colors={['#F2337E', '#FF5138', '#F5A623']}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.9, y: 0.9 }}
        style={[styles.ring, { width: size, height: size, borderRadius: size / 2 }]}
      >
        <View
          style={[
            styles.borderGap,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
            },
          ]}
        >
          <Image
            source={source}
            style={{
              width: innerSize - 5,
              height: innerSize - 5,
              borderRadius: (innerSize - 5) / 2,
            }}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>

      <Pressable
        onPress={onPressChangePhoto}
        style={({ pressed }) => [styles.cameraBtn, pressed && { opacity: 0.8 }]}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Change profile photo"
      >
        <Camera size={14} color={Colors.white} strokeWidth={2.4} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  borderGap: {
    backgroundColor: Colors.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraBtn: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.coral,
    borderWidth: 2.2,
    borderColor: Colors.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
