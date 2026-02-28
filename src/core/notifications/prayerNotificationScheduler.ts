import * as Notifications from 'expo-notifications';
import { PrayerTimes, Coordinates as AdhanCoordinates } from 'adhan';
import { addDays, startOfDay } from 'date-fns';

import type { CalculationParameters } from 'adhan';
import { schedulePrayerReminder, requestNotificationPermissions } from './notificationService';

const PRAYER_NAMES: Record<string, string> = {
  fajr: 'Sabah',
  dhuhr: 'Öğle',
  asr: 'İkindi',
  maghrib: 'Akşam',
  isha: 'Yatsı',
};

/**
 * Tüm ezan vakitleri için bildirimleri zamanlar
 */
export const scheduleAllPrayerNotifications = async (
  location: { latitude: number; longitude: number },
  calculationParameters: CalculationParameters,
  enabled: boolean,
) => {
  if (!enabled) {
    // Tüm bildirimleri iptal et
    await Notifications.cancelAllScheduledNotificationsAsync();
    return;
  }

  // Bildirim izni kontrolü
  const permissions = await requestNotificationPermissions();
  if (!permissions.granted && permissions.ios?.status !== Notifications.IosAuthorizationStatus.PROVISIONAL) {
    console.warn('[PrayerNotificationScheduler] Notification permissions not granted');
    return;
  }

  // Mevcut bildirimleri iptal et
  await Notifications.cancelAllScheduledNotificationsAsync();

  const coordinates = new AdhanCoordinates(location.latitude, location.longitude);
  const today = startOfDay(new Date());

  // Önümüzdeki 30 gün için bildirimleri zamanla
  for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
    const date = addDays(today, dayOffset);
    const times = new PrayerTimes(coordinates, date, calculationParameters);

    // Her namaz vakti için bildirim zamanla (sunrise hariç)
    const prayers: Array<keyof PrayerTimes> = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    
    for (const prayer of prayers) {
      const prayerTime = times[prayer] as Date;
      
      // Geçmiş vakitleri atla (bugün için)
      if (dayOffset === 0 && prayerTime < new Date()) {
        continue;
      }

      const prayerName = PRAYER_NAMES[prayer] || prayer;
      
      await schedulePrayerReminder(
        prayerTime,
        `${prayerName} namazı vakti geldi`,
        {
          prayer,
          prayerName,
        },
      );
    }
  }

  console.log('[PrayerNotificationScheduler] Scheduled prayer notifications for next 30 days');
};

