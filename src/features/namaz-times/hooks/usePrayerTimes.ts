import { useMemo } from 'react';
import {
  PrayerTimes,
  Coordinates as AdhanCoordinates,
} from 'adhan';
import { format, intervalToDuration } from 'date-fns';
import type { Duration } from 'date-fns';

import { useSettingsStore } from '../../settings/store/useSettingsStore';

export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type FormattedPrayerTime = {
  key: PrayerKey;
  time: string;
};

export type PrayerTimesHookResult = {
  times: PrayerTimes | null;
  formattedTimes: FormattedPrayerTime[];
  nextPrayer: PrayerKey | 'none';
  nextPrayerDate: Date | null;
  timeUntilNextPrayer: Duration | null;
};

const PRAYER_SEQUENCE: PrayerKey[] = [
  'fajr',
  'sunrise',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

const formatTime = (date: Date) => format(date, 'HH:mm');

export const usePrayerTimes = (date: Date = new Date()): PrayerTimesHookResult => {
  const location = useSettingsStore((state) => state.location);
  const getCalculationParameters = useSettingsStore(
    (state) => state.calculationParameters,
  );

  return useMemo(() => {
    try {
      const parameters = getCalculationParameters();
      const coordinates = new AdhanCoordinates(
        location.latitude,
        location.longitude,
      );

      const times = new PrayerTimes(coordinates, date, parameters);

      const formattedTimes: FormattedPrayerTime[] = PRAYER_SEQUENCE.map(
        (key) => ({
          key,
          time: formatTime(times[key]),
        }),
      );

      const now = new Date();
      const nextPrayer = times.nextPrayer(now);
      const nextPrayerDate =
        nextPrayer !== 'none' ? (times as Record<PrayerKey, Date>)[nextPrayer] : null;

      const timeUntilNextPrayer =
        nextPrayerDate && nextPrayerDate > now
          ? intervalToDuration({ start: now, end: nextPrayerDate })
          : null;

      return {
        times,
        formattedTimes,
        nextPrayer,
        nextPrayerDate,
        timeUntilNextPrayer,
      };
    } catch (error) {
      console.warn('[usePrayerTimes] Failed to compute prayer times', error);

      return {
        times: null,
        formattedTimes: [],
        nextPrayer: 'none',
        nextPrayerDate: null,
        timeUntilNextPrayer: null,
      };
    }
  }, [
    date,
    getCalculationParameters,
    location.latitude,
    location.longitude,
  ]);
};

