import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  TextInputProps,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
}

export default function Input({ 
  label, 
  error, 
  isPassword = false,
  style,
  onFocus,
  onBlur,
  ...props 
}: InputProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = React.useRef(new Animated.Value(0)).current;
  
  const handleFocus = (e: any) => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus && onFocus(e);
  };
  
  const handleBlur = (e: any) => {
    setIsFocused(false);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onBlur && onBlur(e);
  };
  
  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [
      error ? theme.colors.status.error : theme.colors.border, 
      error ? theme.colors.status.error : theme.colors.ups.brown
    ],
  });
  
  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
          {label}
        </Text>
      )}
      
      <View style={styles.inputContainer}>
        <Animated.View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: theme.colors.surface,
              borderColor: borderColor,
              borderWidth: error ? 2 : 2,
            }
          ]}
        >
          <TextInput
            style={[
              styles.input,
              {
                color: theme.colors.text,
              }
            ]}
            placeholderTextColor={theme.colors.textSecondary}
            secureTextEntry={isPassword && !showPassword}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          
          {isPassword && (
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff color={theme.colors.textSecondary} size={20} />
              ) : (
                <Eye color={theme.colors.textSecondary} size={20} />
              )}
            </TouchableOpacity>
          )}
        </Animated.View>
      </View>
      
      {error && (
        <Text style={[styles.error, { color: theme.colors.status.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputContainer: {
    position: 'relative',
  },
  inputWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  input: {
    padding: 16,
    fontSize: 16,
    minHeight: 52,
    textAlignVertical: 'top',
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 4,
  },
  error: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
});