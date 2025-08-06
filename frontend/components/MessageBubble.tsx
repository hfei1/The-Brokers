import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { Message } from '../types/shipment';
import { formatTime } from '../utils/dateUtils';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  const { text, isUser, timestamp } = message;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  return (
    <Animated.View 
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.botContainer,
        {
          transform: [{ translateX: slideAnim }],
          opacity: opacityAnim,
        }
      ]}
    >
      <View style={[
        styles.bubble,
        isUser ? 
          { 
            backgroundColor: theme.colors.ups.brown,
            borderBottomRightRadius: 6,
          } : 
          { 
            backgroundColor: theme.colors.ups.yellow,
            borderBottomLeftRadius: 6,
          },
        theme.shadows.small
      ]}>
        <Text style={[
          styles.text,
          isUser ? 
            { color: theme.colors.ups.white } : 
            { color: theme.colors.ups.brown }
        ]}>
          {text}
        </Text>
      </View>
      <Text style={[styles.timestamp, { color: theme.colors.textSecondary }]}>
        {formatTime(timestamp)}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
    maxWidth: '85%',
  },
  userContainer: {
    alignSelf: 'flex-end',
  },
  botContainer: {
    alignSelf: 'flex-start',
  },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 6,
    alignSelf: 'flex-end',
    fontWeight: '500',
  },
});