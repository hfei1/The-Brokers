import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  padding?: 'none' | 'small' | 'medium' | 'large';
  elevation?: 'small' | 'medium' | 'large';
}

export default function Card({ 
  children, 
  padding = 'medium',
  elevation = 'small',
  style,
  ...props 
}: CardProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const getPaddingStyle = () => {
    switch (padding) {
      case 'none':
        return {};
      case 'small':
        return { padding: theme.spacing.sm };
      case 'large':
        return { padding: theme.spacing.lg };
      default:
        return { padding: theme.spacing.md };
    }
  };
  
  const getShadowStyle = () => {
    switch (elevation) {
      case 'medium':
        return theme.shadows.medium;
      case 'large':
        return theme.shadows.large;
      default:
        return theme.shadows.small;
    }
  };
  
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
        },
        getPaddingStyle(),
        getShadowStyle(),
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
});