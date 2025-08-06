import { Tabs } from "expo-router";
import { Home, Package, History } from "lucide-react-native";
import React from "react";
import { View, StyleSheet } from "react-native";
import { useThemeStore } from '../../store/themeStore';
import { createTheme } from '../../constants/theme';
import UPSLogo from '../../components/UPSLogo';
import ThemeToggle from '../../components/ThemeToggle';

export default function TabLayout() {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.colors.ups.yellow,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.ups.brown,
          borderTopWidth: 0,
          height: 90,
          paddingBottom: 20,
          paddingTop: 10,
          ...theme.shadows.large,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: theme.colors.ups.brown,
          height: 100,
          ...theme.shadows.small,
        },
        headerTintColor: theme.colors.ups.white,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },
        headerLeft: () => (
          <View style={styles.headerLeft}>
            <UPSLogo size="small" />
          </View>
        ),
        headerLeftContainerStyle: {
          paddingLeft: 20,
        },
        headerRight: () => (
          <View style={styles.headerRight}>
            <ThemeToggle />
          </View>
        ),
        headerRightContainerStyle: {
          paddingRight: 20,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "Shipments",
          tabBarIcon: ({ color, size }) => <History color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12, // Add spacing between logo and Home text
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});