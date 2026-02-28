import { DarkTheme, DefaultTheme, Theme } from '@react-navigation/native';
import { ColorSchemeName } from 'react-native';

import { darkColors, lightColors } from './colors';

const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 999,
};

const typography = {
  fontFamilyRegular: 'Manrope_400Regular',
  fontFamilyMedium: 'Manrope_500Medium',
  fontFamilySemiBold: 'Manrope_600SemiBold',
  fontFamilyBold: 'Manrope_700Bold',
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 26,
    xxl: 36,
  },
};

const gradients = {
  primary: ['#0BA360', '#3CBA92'] as const,
  card: ['rgba(11, 122, 82, 0.12)', 'rgba(11, 106, 74, 0.38)'] as const,
  highlight: ['#0B6A4A', '#08936A'] as const,
};

const shadows = {
  light: {
    shadowColor: 'rgba(11, 106, 74, 0.35)',
    shadowOpacity: 1,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 16 },
    elevation: 10,
  },
  dark: {
    shadowColor: 'rgba(0, 0, 0, 0.45)',
    shadowOpacity: 1,
    shadowRadius: 32,
    shadowOffset: { width: 0, height: 18 },
    elevation: 16,
  },
};

export type AppTheme = {
  navigation: Theme;
  colors: typeof lightColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  gradients: typeof gradients;
  shadows: typeof shadows.light;
};

export const lightTheme: AppTheme = {
  navigation: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: lightColors.background,
      card: lightColors.card,
      text: lightColors.text,
      primary: lightColors.primary,
      border: lightColors.border,
      notification: lightColors.notification,
    },
  },
  colors: lightColors,
  spacing,
  radii,
  typography,
  gradients,
  shadows: shadows.light,
};

export const darkTheme: AppTheme = {
  navigation: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: darkColors.background,
      card: darkColors.card,
      text: darkColors.text,
      primary: darkColors.primary,
      border: darkColors.border,
      notification: darkColors.notification,
    },
  },
  colors: darkColors,
  spacing,
  radii,
  typography,
  gradients,
  shadows: shadows.dark,
};

export const createTheme = (scheme: ColorSchemeName): AppTheme => {
  if (scheme === 'dark') {
    return darkTheme;
  }

  return lightTheme;
};

