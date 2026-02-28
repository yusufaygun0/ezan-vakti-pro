import { PropsWithChildren, useMemo } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import '../i18n';

import { ThemeProvider } from '../theme/ThemeProvider';
import { createTheme } from '../theme/theme';
import { useSettingsStore } from '../../features/settings/store/useSettingsStore';

const getStatusBarStyle = (scheme: ColorSchemeName) => {
  if (scheme === 'dark') {
    return 'light';
  }

  return 'dark';
};

const AppProviders = ({ children }: PropsWithChildren) => {
  const systemColorScheme = useColorScheme();
  const themeMode = useSettingsStore((state) => state.themeMode);
  
  // Kullanıcının seçtiği tema moduna göre color scheme belirle
  const colorScheme: ColorSchemeName = useMemo(() => {
    if (themeMode === 'system') {
      return systemColorScheme ?? 'light';
    }
    return themeMode;
  }, [themeMode, systemColorScheme]);
  
  const theme = useMemo(
    () => createTheme(colorScheme ?? 'light'),
    [colorScheme],
  );

  const statusBarStyle = useMemo(
    () => getStatusBarStyle(colorScheme),
    [colorScheme],
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={theme}>
          <NavigationContainer theme={theme.navigation}>
            <StatusBar style={statusBarStyle} />
            {children}
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default AppProviders;

