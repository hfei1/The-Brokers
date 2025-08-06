import React, { useEffect, useRef } from 'react';
import { 
  View, 
  TouchableOpacity, 
  StyleSheet, 
  Animated, 
  Platform,
} from 'react-native';
import { Mic } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { VoiceStatus } from '../types/shipment';

interface VoiceButtonProps {
  status: VoiceStatus;
  onPress: () => void;
  onRelease: () => void;
  size?: number;
}

export default function VoiceButton({ 
  status, 
  onPress, 
  onRelease,
  size = 80,
}: VoiceButtonProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const isListening = status === VoiceStatus.LISTENING || status === VoiceStatus.TRANSCRIBING;
  
  useEffect(() => {
    let pulseAnimation: Animated.CompositeAnimation;
    
    if (isListening) {
      pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 1000,
            useNativeDriver: Platform.OS !== 'web',
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: Platform.OS !== 'web',
          }),
        ])
      );
      
      pulseAnimation.start();
    } else {
      pulseAnim.setValue(1);
    }
    
    return () => {
      if (pulseAnimation) {
        pulseAnimation.stop();
      }
    };
  }, [isListening, pulseAnim]);
  
  const handlePressIn = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
    
    onPress();
  };
  
  const handlePressOut = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
    
    onRelease();
  };
  
  const getButtonColor = () => {
    switch (status) {
      case VoiceStatus.LISTENING:
      case VoiceStatus.TRANSCRIBING:
        return theme.colors.ups.yellow;
      case VoiceStatus.ERROR:
        return theme.colors.status.error;
      default:
        return theme.colors.ups.yellow;
    }
  };
  
  const buttonColor = getButtonColor();
  const buttonSize = { width: size, height: size, borderRadius: size / 2 };
  
  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.pulseContainer,
          buttonSize,
          { 
            transform: [{ scale: pulseAnim }],
            backgroundColor: isListening ? `${buttonColor}30` : 'transparent',
          },
        ]}
      />
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={[
            styles.button, 
            buttonSize, 
            { backgroundColor: buttonColor },
            theme.shadows.large
          ]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
        >
          <Mic color={theme.colors.ups.brown} size={size / 2.2} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});