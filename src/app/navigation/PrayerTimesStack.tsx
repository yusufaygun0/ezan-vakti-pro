import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NamazTimesScreen from '../../features/namaz-times/screens/NamazTimesScreen';
import PrayerDetailScreen from '../../features/namaz-times/screens/PrayerDetailScreen';
import type { PrayerKey } from '../../features/namaz-times/hooks/usePrayerTimes';

export type PrayerTimesStackParamList = {
  PrayerTimesList: undefined;
  PrayerDetail: { prayer: PrayerKey };
};

const Stack = createNativeStackNavigator<PrayerTimesStackParamList>();

const PrayerTimesStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PrayerTimesList" component={NamazTimesScreen} />
      <Stack.Screen name="PrayerDetail" component={PrayerDetailScreen} />
    </Stack.Navigator>
  );
};

export default PrayerTimesStack;

