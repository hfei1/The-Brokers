import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';

interface UPSLogoProps {
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export default function UPSLogo({ size = 'medium', style }: UPSLogoProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);

  const getLogoStyle = () => {
    switch (size) {
      case 'small':
        return {
          width: 40,
          height: 40,
        };
      case 'large':
        return {
          width: 140,
          height: 140,
        };
      default:
        return {
          width: 60,
          height: 60,
        };
    }
  };

  const logoStyle = getLogoStyle();

  return (
    <View style={[styles.container, { width: logoStyle.width, height: logoStyle.height }, style]}>
      <Image
        source={require('../assets/images/ups-logo.png')}
        style={{ width: logoStyle.width, height: logoStyle.height, resizeMode: 'contain' }}
        accessibilityLabel="UPS Logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
});