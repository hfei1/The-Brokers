import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { VoiceStatus as VoiceStatusType } from '../types/shipment';

interface VoiceStatusProps {
  status: VoiceStatusType;
}

export default function VoiceStatusIndicator({ status }: VoiceStatusProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const getStatusText = () => {
    switch (status) {
      case VoiceStatusType.LISTENING:
        return 'Listening...';
      case VoiceStatusType.TRANSCRIBING:
        return 'Processing...';
      case VoiceStatusType.CONFIRMING:
        return 'Confirming...';
      case VoiceStatusType.ERROR:
        return 'Error - Try again';
      default:
        return 'Tap and hold to speak';
    }
  };
  
  const getStatusColor = () => {
    switch (status) {
      case VoiceStatusType.LISTENING:
        return theme.colors.status.info;
      case VoiceStatusType.TRANSCRIBING:
        return theme.colors.ups.yellow;
      case VoiceStatusType.CONFIRMING:
        return theme.colors.status.success;
      case VoiceStatusType.ERROR:
        return theme.colors.status.error;
      default:
        return theme.colors.textSecondary;
    }
  };
  
  const showIndicator = status !== VoiceStatusType.IDLE && status !== VoiceStatusType.ERROR;
  
  return (
    <View style={[
      styles.container, 
      { 
        backgroundColor: theme.colors.surface,
      },
      theme.shadows.small
    ]}>
      {showIndicator && (
        <ActivityIndicator color={getStatusColor()} size="small" style={styles.indicator} />
      )}
      <Text style={[styles.text, { color: getStatusColor() }]}>
        {getStatusText()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 24,
    minWidth: 200,
  },
  indicator: {
    marginRight: 12,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
});