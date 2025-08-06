import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  TouchableOpacityProps,
  Platform,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function Button({ 
  title, 
  variant = 'primary', 
  loading = false,
  disabled = false,
  size = 'medium',
  onPress,
  style,
  ...props 
}: ButtonProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  const scaleValue = React.useRef(new Animated.Value(1)).current;
  
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };
  
  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };
  
  const handlePress = (event: any) => {
    if (disabled || loading) return;
    
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    onPress && onPress(event);
  };
  
  const getButtonStyle = () => {
    const baseStyle = {
      backgroundColor: 'transparent',
      borderWidth: 0,
    };
    
    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: theme.colors.ups.brown,
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: theme.colors.ups.yellow,
        };
      case 'outline':
        return {
          ...baseStyle,
          borderWidth: 2,
          borderColor: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown,
          backgroundColor: 'transparent',
        };
      default:
        return baseStyle;
    }
  };
  
  const getTextStyle = () => {
    switch (variant) {
      case 'primary':
        return { color: theme.colors.ups.white };
      case 'secondary':
        return { color: theme.colors.ups.brown };
      case 'outline':
        return { color: isDark ? theme.colors.ups.white : theme.colors.ups.brown };
      default:
        return { color: theme.colors.text };
    }
  };
  
  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: 12,
          paddingHorizontal: 20,
          minHeight: 44,
        };
      case 'large':
        return {
          paddingVertical: 18,
          paddingHorizontal: 32,
          minHeight: 56,
        };
      default:
        return {
          paddingVertical: 16,
          paddingHorizontal: 24,
          minHeight: 48,
        };
    }
  };
  
  const buttonStyle = getButtonStyle();
  const textStyle = getTextStyle();
  const sizeStyle = getSizeStyle();
  const disabledStyle = disabled ? { opacity: 0.6 } : {};
  
  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
      <TouchableOpacity
        style={[
          styles.button,
          buttonStyle,
          sizeStyle,
          disabledStyle,
          theme.shadows.small,
          style
        ]}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <ActivityIndicator 
            color={textStyle.color} 
            size="small" 
          />
        ) : (
          <Text style={[styles.text, textStyle, theme.typography.button]}>
            {title}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
});