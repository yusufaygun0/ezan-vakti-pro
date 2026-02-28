import { ComponentProps } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../core/theme';

import PrayerTimesStack from './PrayerTimesStack';
import DuasScreen from '../../features/adhkar/screens/DuasScreen';
import CalendarScreen from '../../features/calendar/screens/CalendarScreen';
import ToolsScreen from '../../features/tools/screens/ToolsScreen';
import SettingsScreen from '../../features/settings/screens/SettingsScreen';

export type AppTabsParamList = {
  NamazTimes: undefined;
  Duas: undefined;
  Calendar: undefined;
  Tools: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<AppTabsParamList>();

const RootNavigator = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const tabBarStyle = useMemo(
    () => ({
      backgroundColor: COLORS.primary,
      borderTopColor: COLORS.surface,
      borderTopWidth: 1,
      height: 80,
      paddingBottom: 20,
      paddingTop: 12,
      elevation: 0,
      shadowOpacity: 0,
    }),
    [],
  );

  return (
    <Tab.Navigator
      initialRouteName="NamazTimes"
      screenOptions={({ route }) => {
        const iconName = tabIconMap[route.name as keyof AppTabsParamList];

        return {
          headerShown: false,
          tabBarActiveTintColor: COLORS.secondary,
          tabBarInactiveTintColor: COLORS.text.secondary,
          tabBarStyle,
          tabBarLabelStyle: {
            fontSize: TYPOGRAPHY.sizes.xs,
            fontFamily: TYPOGRAPHY.fontFamily.medium,
            marginTop: 4,
          },
          tabBarIcon: ({ color, focused }) => {
            if (focused) {
              return (
                <View style={styles.activeIconContainer}>
                  <Ionicons name={iconName.replace('-outline', '') as any} size={24} color={COLORS.primary} />
                </View>
              );
            }
            return <Ionicons name={iconName} size={24} color={color} />;
          },
        };
      }}
    >
      <Tab.Screen
        name="NamazTimes"
        component={PrayerTimesStack}
        options={{ title: t('navigation.prayerTimes') }}
      />
      <Tab.Screen
        name="Duas"
        component={DuasScreen}
        options={{ title: t('navigation.duas') }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{ title: t('navigation.calendar') }}
      />
      <Tab.Screen
        name="Tools"
        component={ToolsScreen}
        options={{ title: t('navigation.tools') }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t('navigation.settings') }}
      />
    </Tab.Navigator>
  );
};
type IoniconName = ComponentProps<typeof Ionicons>['name'];

const tabIconMap: Record<keyof AppTabsParamList, IoniconName> = {
  NamazTimes: 'time-outline',
  Duas: 'book-outline',
  Calendar: 'calendar-outline',
  Tools: 'grid-outline',
  Settings: 'settings-outline',
};

const styles = StyleSheet.create({
  activeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});

export default RootNavigator;

