import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import SplashScreenComponent from '../components/SplashScreen';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  return (
    <Stack 
      screenOptions={{ 
        headerStyle: { 
          backgroundColor: theme.colors.ups.brown,
        },
        headerTintColor: theme.colors.ups.white,
        headerTitleStyle: { 
          fontWeight: '600',
          fontSize: 18,
        },
        contentStyle: { 
          backgroundColor: theme.colors.background,
        },
        headerShadowVisible: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="(tabs)" 
        options={{ 
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="voice-chat" 
        options={{ 
          title: "Voice Assistant",
          presentation: "card",
          headerBackTitle: "Back",
        }} 
      />
      <Stack.Screen 
        name="review-shipment" 
        options={{ 
          title: "Review Shipment",
          presentation: "card",
          headerBackTitle: "Back",
        }} 
      />
      <Stack.Screen 
        name="shipping-method" 
        options={{ 
          title: "Shipping Method",
          presentation: "card",
          headerBackTitle: "Back",
        }} 
      />
      <Stack.Screen 
        name="payment" 
        options={{ 
          title: "Payment",
          presentation: "card",
          headerBackTitle: "Back",
        }} 
      />
      <Stack.Screen 
        name="confirmation" 
        options={{ 
          title: "Confirmation",
          presentation: "card",
          headerBackVisible: false,
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);
  
  const handleSplashFinish = () => {
    setShowSplash(false);
  };
  
  if (showSplash) {
    return (
      <SafeAreaProvider>
        <SplashScreenComponent onFinish={handleSplashFinish} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar style="light" />
          <RootLayoutNav />
        </GestureHandlerRootView>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}