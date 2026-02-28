import type { PrayerKey } from '../hooks/usePrayerTimes';

export type RakatType = 'sunnah' | 'fard' | 'witr' | 'nafl';

export type RakatInfo = {
  type: RakatType;
  count: number;
  order: number;
};

export type PrayerRakats = {
  [K in PrayerKey]: RakatInfo[];
};

const PRAYER_RAKATS: PrayerRakats = {
  fajr: [
    { type: 'sunnah', count: 2, order: 1 },
    { type: 'fard', count: 2, order: 2 },
  ],
  sunrise: [],
  dhuhr: [
    { type: 'sunnah', count: 4, order: 1 },
    { type: 'fard', count: 4, order: 2 },
    { type: 'sunnah', count: 2, order: 3 },
  ],
  asr: [
    { type: 'sunnah', count: 4, order: 1 },
    { type: 'fard', count: 4, order: 2 },
  ],
  maghrib: [
    { type: 'fard', count: 3, order: 1 },
    { type: 'sunnah', count: 2, order: 2 },
  ],
  isha: [
    { type: 'sunnah', count: 4, order: 1 },
    { type: 'fard', count: 4, order: 2 },
    { type: 'sunnah', count: 2, order: 3 },
    { type: 'witr', count: 3, order: 4 },
  ],
};

export const getPrayerRakats = (prayer: PrayerKey): RakatInfo[] => {
  return PRAYER_RAKATS[prayer] || [];
};

export const getTotalRakats = (prayer: PrayerKey): number => {
  const rakats = getPrayerRakats(prayer);
  return rakats.reduce((total, rakat) => total + rakat.count, 0);
};

