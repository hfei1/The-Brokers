import { StyleSheet } from 'react-native';
import Colors from './colors';

export const createTheme = (isDark: boolean) => {
  const colors = isDark ? Colors.dark : Colors.light;
  
  return {
    colors,
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
      xxl: 48,
    },
    borderRadius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 24,
      full: 9999,
    },
    typography: {
      h1: {
        fontSize: 32,
        fontWeight: 700,
        color: colors.text,
        lineHeight: 40,
      },
      h2: {
        fontSize: 28,
        fontWeight: 700,
        color: colors.text,
        lineHeight: 36,
      },
      h3: {
        fontSize: 24,
        fontWeight: 600,
        color: colors.text,
        lineHeight: 32,
      },
      h4: {
        fontSize: 20,
        fontWeight: 600,
        color: colors.text,
        lineHeight: 28,
      },
      body: {
        fontSize: 16,
        fontWeight: 400,
        color: colors.text,
        lineHeight: 24,
      },
      bodySmall: {
        fontSize: 14,
        fontWeight: 400,
        color: colors.textSecondary,
        lineHeight: 20,
      },
      button: {
        fontSize: 16,
        fontWeight: 600,
        lineHeight: 24,
      },
      caption: {
        fontSize: 12,
        fontWeight: 400,
        color: colors.textSecondary,
        lineHeight: 16,
      },
    },
    shadows: {
      small: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.3 : 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
      medium: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: isDark ? 0.4 : 0.15,
        shadowRadius: 8,
        elevation: 6,
      },
      large: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: isDark ? 0.5 : 0.2,
        shadowRadius: 16,
        elevation: 12,
      },
    },
  };
};

export const theme = createTheme(true); 