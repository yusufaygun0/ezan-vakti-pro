import { PropsWithChildren, useEffect, useState } from 'react';
import { AppState, AppStateStatus, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope';
import * as SplashScreen from 'expo-splash-screen';
import * as Location from 'expo-location';

import { configureNotificationHandler } from '../../core/notifications/notificationService';
import { ensureAdhanLoaded, playAdhanAsync } from '../../core/audio/adhanPlayer';
import { scheduleAllPrayerNotifications } from '../../core/notifications/prayerNotificationScheduler';

import { getCurrentCoordinates, requestLocationPermission } from '../../core/location/locationService';
import { useSettingsStore } from '../../features/settings/store/useSettingsStore';

// Yerel ses dosyası - önce MP3, sonra WAV dene
const getLocalAdhanFile = (): number | null => {
  try {
    return require('../../assets/audio/adhan.mp3');
  } catch {
    try {
      return require('../../assets/audio/adhan.wav');
    } catch {
      return null;
    }
  }
};

const LOCAL_ADHAN_FILE = getLocalAdhanFile();

SplashScreen.preventAutoHideAsync().catch(() => {
  // no-op: splash screen prevention can fail during hot reloads
});

const buildLocationLabel = (address: Location.LocationGeocodedAddress | undefined) => {
  if (!address) {
    return null;
  }

  const locality = address.city ?? address.subregion ?? address.region;
  const country = address.country ?? address.isoCountryCode;

  if (locality && country) {
    return `${locality}, ${country}`;
  }

  return locality ?? country ?? null;
};

const AppBootstrap = ({ children }: PropsWithChildren) => {
  const [isReady, setReady] = useState(false);
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  const setLocation = useSettingsStore((state) => state.setLocation);
  const setLocationName = useSettingsStore((state) => state.setLocationName);
  const setLocationPermission = useSettingsStore((state) => state.setLocationPermission);
  const playAdhan = useSettingsStore((state) => state.playAdhan);
  const location = useSettingsStore((state) => state.location);
  const getCalculationParameters = useSettingsStore((state) => state.calculationParameters);
  const calculationMethod = useSettingsStore((state) => state.calculationMethod);
  const madhab = useSettingsStore((state) => state.madhab);

  useEffect(() => {
    configureNotificationHandler();
  }, []);

  useEffect(() => {
    if (!playAdhan) {
      return;
    }

    const loadAudio = async () => {
      if (LOCAL_ADHAN_FILE === null) {
        return;
      }
      
      try {
        await ensureAdhanLoaded(LOCAL_ADHAN_FILE);
      } catch (error) {
        // Hata yoksay - preload başarısız olabilir
      }
    };

    loadAudio();
  }, [playAdhan]);

  // Ezan vakitleri bildirimlerini zamanla
  useEffect(() => {
    if (!playAdhan) {
      // Ezan kapalıysa bildirimleri iptal et
      scheduleAllPrayerNotifications(location, getCalculationParameters(), false).catch((error) => {
        console.warn('[AppBootstrap] failed to cancel notifications', error);
      });
      return;
    }

    // Ezan açıksa bildirimleri zamanla
    scheduleAllPrayerNotifications(location, getCalculationParameters(), true).catch((error) => {
      console.warn('[AppBootstrap] failed to schedule notifications', error);
    });
  }, [playAdhan, location.latitude, location.longitude, calculationMethod, madhab, getCalculationParameters]);

  // Bildirim geldiğinde ezan çal
  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(async (notification) => {
      if (!playAdhan) {
        return;
      }

      const data = notification.request.content.data as { type?: string } | undefined;
      if (data?.type === 'prayer-reminder' && LOCAL_ADHAN_FILE !== null) {
        try {
          await ensureAdhanLoaded(LOCAL_ADHAN_FILE);
          await playAdhanAsync();
        } catch (error) {
          // Hata yoksay
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [playAdhan]);

  useEffect(() => {
    let isMounted = true;

    const loadAsync = async () => {
      if (!fontsLoaded) {
        return;
      }

      try {
        const permission = await requestLocationPermission();
        if (!isMounted) {
          return;
        }
        setLocationPermission(permission);

        if (permission === Location.PermissionStatus.GRANTED) {
          const coords = await getCurrentCoordinates();
          if (!isMounted) {
            return;
          }
          setLocation(coords);

          try {
            const [address] = await Location.reverseGeocodeAsync(coords);
            if (!isMounted) {
              return;
            }
            const label = buildLocationLabel(address);
            if (label) {
              setLocationName(label);
            }
          } catch (geoError) {
            console.warn('[AppBootstrap] reverse geocode failed', geoError);
          }
        }
      } catch (error) {
        console.warn('[AppBootstrap] bootstrap failed', error);
      } finally {
        if (isMounted) {
          setReady(true);
        }
      }
    };

    loadAsync();

    return () => {
      isMounted = false;
    };
  }, [fontsLoaded, setLocation, setLocationName, setLocationPermission]);

  useEffect(() => {
    let currentState: AppStateStatus = AppState.currentState;

    const subscription = AppState.addEventListener('change', async (status) => {
      if (currentState.match(/inactive|background/) && status === 'active') {
        try {
          const permission = await Location.getForegroundPermissionsAsync();
          setLocationPermission(permission.status);
        } catch (error) {
          console.warn('[AppBootstrap] failed to refresh location permission', error);
        }
      }
      currentState = status;
    });

    return () => {
      subscription.remove();
    };
  }, [setLocationPermission]);

  useEffect(() => {
    const hideSplash = async () => {
      if (isReady && fontsLoaded) {
        await SplashScreen.hideAsync();
      }
    };

    hideSplash();
  }, [fontsLoaded, isReady]);

  if (!isReady || !fontsLoaded) {
    return <View style={{ flex: 1 }} />;
  }

  return children;
};

export default AppBootstrap;

