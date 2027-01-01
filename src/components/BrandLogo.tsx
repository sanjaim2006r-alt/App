import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DroplineWordmark } from './DroplineWordmark';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  scale?: number;
  showTagline?: boolean;
  showUnderline?: boolean;
  align?: 'center' | 'left';
}

/**
 * Unified DROPLINE brand wordmark component used across Sign-In, Home, and Reels headers.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  scale = 0.85,
  showTagline = true,
  showUnderline = false,
  align = 'center',
}) => {
  return (
    <View style={[styles.wrap, align === 'left' && styles.left]}>
      <DroplineWordmark
        variant={variant}
        scale={scale}
        showTagline={showTagline}
        showUnderline={showUnderline}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  left: {
    alignItems: 'flex-start',
  },
});
