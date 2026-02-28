import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import { format, intervalToDuration, addDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import type { Duration } from 'date-fns';
import { enUS, tr } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import * as Location from 'expo-location';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useSettingsStore } from '../../settings/store/useSettingsStore';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../core/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { schedulePrayerReminder, requestNotificationPermissions } from '../../../core/notifications/notificationService';
import { ensureAdhanLoaded, playAdhanAsync } from '../../../core/audio/adhanPlayer';
import type { PrayerKey } from '../hooks/usePrayerTimes';
import type { PrayerTimesStackParamList } from '../../../app/navigation/PrayerTimesStack';
import WeeklyView from '../components/WeeklyView';
import MonthlyView from '../components/MonthlyView';

// Yerel ses dosyası - önce MP3, sonra WAV dene
const getLocalAdhanFile = (): number | null => {
  try {
    return require('../../../assets/audio/adhan.mp3');
  } catch {
    try {
      return require('../../../assets/audio/adhan.wav');
    } catch {
      return null;
    }
  }
};

const LOCAL_ADHAN_FILE = getLocalAdhanFile();

type PeriodType = 'daily' | 'weekly' | 'monthly';

const PRAYER_ICONS: Record<PrayerKey, string> = {
  fajr: 'moon',
  sunrise: 'sunny',
  dhuhr: 'sunny',
  asr: 'partly-sunny',
  maghrib: 'sunset',
  isha: 'moon',
};

const PRAYER_ICON_COLORS: Record<PrayerKey, string> = {
  fajr: '#3B82F6',
  sunrise: '#FBBF24',
  dhuhr: '#FBBF24',
  asr: '#F97316',
  maghrib: '#EF4444',
  isha: '#3B82F6',
};

const ARABIC_NAMES: Record<PrayerKey, string> = {
  fajr: 'الفجر',
  sunrise: 'الشروق',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

type NavigationProp = NativeStackNavigationProp<PrayerTimesStackParamList>;

const NamazTimesScreen = memo(() => {
  const styles = useMemo(() => createStyles(), []);
  const navigation = useNavigation<NavigationProp>();

  const { t, i18n } = useTranslation();

  const scheduledNotificationIds = useRef<string[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>('daily');

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const {
    times,
    formattedTimes,
    nextPrayer,
    nextPrayerDate,
    timeUntilNextPrayer,
  } = usePrayerTimes(today);

  const location = useSettingsStore((state) => state.location);
  const locationName = useSettingsStore((state) => state.locationName);
  const locationPermission = useSettingsStore((state) => state.locationPermission);
  const playAdhan = useSettingsStore((state) => state.playAdhan);

  const dateLocale = i18n.language.startsWith('tr') ? tr : enUS;

  const locationBadgeText =
    locationName ??
    t('prayerTimes.locationBadge', {
      latitude: location.latitude.toFixed(2),
      longitude: location.longitude.toFixed(2),
    });

  const [countdownDisplay, setCountdownDisplay] = useState('--:--');

  useEffect(() => {
    const updateCountdown = () => {
      if (nextPrayer === 'none' || !nextPrayerDate) {
        setCountdownDisplay('--:--');
        return;
      }

      const now = new Date();
      const targetDate = new Date(nextPrayerDate);

      let finalTargetDate = targetDate;
      if (targetDate <= now) {
        finalTargetDate = new Date(targetDate);
        finalTargetDate.setDate(finalTargetDate.getDate() + 1);
      }

      const duration = intervalToDuration({ start: now, end: finalTargetDate });
      const hours = duration.hours ?? 0;
      const minutes = duration.minutes ?? 0;
      const seconds = duration.seconds ?? 0;

      let display: string;
      if (hours > 0) {
        display = `${hours}sa ${minutes}dk`;
      } else {
        display = `${minutes}dk`;
      }

      setCountdownDisplay(display);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [nextPrayer, nextPrayerDate]);

  const scheduleSignature = useMemo(() => {
    if (!times) {
      return '';
    }
    const safeTimes = times;
    return formattedTimes
      .map((item) => {
        const target = safeTimes[item.key];
        return `${item.key}-${target ? target.toISOString() : ''}`;
      })
      .join('|');
  }, [formattedTimes, times]);

  useEffect(() => {
    let isMounted = true;

    const rescheduleNotifications = async () => {
      const previous = scheduledNotificationIds.current;
      if (previous.length) {
        await Promise.all(
          previous.map((id) =>
            Notifications.cancelScheduledNotificationAsync(id).catch(() => undefined),
          ),
        );
        if (!isMounted) {
          return;
        }
        scheduledNotificationIds.current = [];
      }

      if (!playAdhan || !times) {
        return;
      }

      const safeTimes = times;

      try {
        const permissions = await requestNotificationPermissions();
        const granted =
          permissions.granted ||
          permissions.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
        if (!granted) {
          return;
        }
      } catch (error) {
        console.warn('[NamazTimes] notification permission check failed', error);
        return;
      }

      const now = new Date();
      const ids: string[] = [];

      for (const item of formattedTimes) {
        const target = safeTimes[item.key];
        if (!target || target <= now) {
          continue;
        }

        try {
          const id = await schedulePrayerReminder(
            target,
            `${t('prayerTimes.heading')} · ${t(`prayers.${item.key}`)}`,
            { prayer: item.key, timestamp: target.toISOString() },
          );
          ids.push(id);
        } catch (error) {
          console.warn('[NamazTimes] failed to schedule prayer reminder', error);
        }
      }

      if (isMounted) {
        scheduledNotificationIds.current = ids;
      }
    };

    rescheduleNotifications();

    return () => {
      isMounted = false;
      const previous = scheduledNotificationIds.current;
      if (previous.length) {
        previous.forEach((id) =>
          Notifications.cancelScheduledNotificationAsync(id).catch(() => undefined),
        );
        scheduledNotificationIds.current = [];
      }
    };
  }, [playAdhan, scheduleSignature, formattedTimes, times, t]);

  const handlePlayAdhan = useCallback(async () => {
    try {
      if (LOCAL_ADHAN_FILE === null) {
        Alert.alert('Hata', 'Ezan dosyası bulunamadı');
        return;
      }

      await ensureAdhanLoaded(LOCAL_ADHAN_FILE);
      await playAdhanAsync();
    } catch (error) {
      Alert.alert('Hata', error instanceof Error ? error.message : 'Ezan çalınamadı');
    }
  }, []);

  const getTimeRemaining = (prayerKey: PrayerKey): string => {
    if (!times) return '';
    const prayerTime = times[prayerKey];
    const now = new Date();

    if (prayerTime <= now) {
      return t('prayerTimes.passed', { defaultValue: 'Geçti' });
    }

    const duration = intervalToDuration({ start: now, end: prayerTime });
    const hours = duration.hours ?? 0;
    const minutes = duration.minutes ?? 0;

    if (hours > 0) {
      return `${hours}sa ${minutes}dk`;
    }
    return `${minutes}dk`;
  };

  const handlePrayerPress = (prayer: PrayerKey) => {
    navigation.navigate('PrayerDetail', { prayer });
  };

  // Haftalık ve aylık görünümler için tarih aralıkları
  const weeklyDates = useMemo(() => {
    const start = startOfWeek(today, { weekStartsOn: 1 });
    const end = endOfWeek(today, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [today]);

  const monthlyDates = useMemo(() => {
    const start = startOfMonth(today);
    const end = endOfMonth(today);
    return eachDayOfInterval({ start, end });
  }, [today]);

  return (
    <LinearGradient
      colors={COLORS.gradients.primary as any}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('prayerTimes.heading')}</Text>
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.titleRow}>
            <Text style={styles.mainTitle}>{t('prayerTimes.mainTitle', { defaultValue: 'Ezan Vakti' })}</Text>
            <TouchableOpacity style={styles.locationButton}>
              <Ionicons name="location" size={16} color={COLORS.secondary} />
              <Text style={styles.locationButtonText}>{locationBadgeText}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[styles.tab, selectedPeriod === 'daily' && styles.tabActive]}
              onPress={() => setSelectedPeriod('daily')}
            >
              <Text style={[styles.tabText, selectedPeriod === 'daily' && styles.tabTextActive]}>
                {t('prayerTimes.daily', { defaultValue: 'Günlük' })}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, selectedPeriod === 'weekly' && styles.tabActive]}
              onPress={() => setSelectedPeriod('weekly')}
            >
              <Text style={[styles.tabText, selectedPeriod === 'weekly' && styles.tabTextActive]}>
                {t('prayerTimes.weekly', { defaultValue: 'Haftalık' })}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, selectedPeriod === 'monthly' && styles.tabActive]}
              onPress={() => setSelectedPeriod('monthly')}
            >
              <Text style={[styles.tabText, selectedPeriod === 'monthly' && styles.tabTextActive]}>
                {t('prayerTimes.monthly', { defaultValue: 'Aylık' })}
              </Text>
            </TouchableOpacity>
          </View>

          {nextPrayer !== 'none' && nextPrayerDate && times && (
            <TouchableOpacity style={styles.nextPrayerCard}>
              <View style={styles.nextPrayerHeader}>
                <Text style={styles.nextPrayerLabel}>
                  {t('prayerTimes.nextTime', { defaultValue: 'Sonraki Vakit' })}
                </Text>
              </View>
              <View style={styles.nextPrayerContent}>
                <Ionicons
                  name={PRAYER_ICONS[nextPrayer]}
                  size={32}
                  color={PRAYER_ICON_COLORS[nextPrayer]}
                />
                <View style={styles.nextPrayerInfo}>
                  <Text style={styles.nextPrayerName}>
                    {t(`prayers.${nextPrayer}`)}
                  </Text>
                  <Text style={styles.nextPrayerArabic}>
                    {ARABIC_NAMES[nextPrayer]}
                  </Text>
                  <Text style={styles.nextPrayerTime}>
                    {format(nextPrayerDate, 'HH:mm')}
                  </Text>
                  <Text style={styles.nextPrayerRemaining}>
                    {t('prayerTimes.remaining', { defaultValue: 'Kalan' })}: {countdownDisplay}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
              </View>
            </TouchableOpacity>
          )}

          {selectedPeriod === 'daily' && (
            <View style={styles.prayerListContainer}>
              {formattedTimes.map((item) => {
                const isNext = nextPrayer === item.key;
                const prayerTime = times?.[item.key];
                const timeRemaining = getTimeRemaining(item.key);

                return (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.prayerCard, isNext && styles.prayerCardNext]}
                    onPress={() => handlePrayerPress(item.key)}
                  >
                    <Ionicons
                      name={PRAYER_ICONS[item.key]}
                      size={24}
                      color={PRAYER_ICON_COLORS[item.key]}
                    />
                    <View style={styles.prayerInfo}>
                      <Text style={styles.prayerName}>{t(`prayers.${item.key}`)}</Text>
                      <Text style={styles.prayerArabic}>{ARABIC_NAMES[item.key]}</Text>
                    </View>
                    <View style={styles.prayerTimeContainer}>
                      <Text style={styles.prayerTime}>{item.time}</Text>
                      {timeRemaining && (
                        <Text style={styles.prayerRemaining}>{timeRemaining}</Text>
                      )}
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {selectedPeriod === 'weekly' && <WeeklyView dates={weeklyDates} />}

          {selectedPeriod === 'monthly' && <MonthlyView dates={monthlyDates} />}
          {selectedPeriod === 'monthly' && <MonthlyView dates={monthlyDates} />}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
});

const createStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    header: {
      paddingVertical: SPACING.m,
      paddingHorizontal: SPACING.l,
      alignItems: 'center',
    },
    headerTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: SPACING.l,
      gap: SPACING.m,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: SPACING.s,
    },
    mainTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.text.primary,
    },
    locationButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.xs,
      backgroundColor: 'rgba(212, 175, 55, 0.15)', // Gold with opacity
      paddingHorizontal: SPACING.m,
      paddingVertical: SPACING.s,
      borderRadius: SPACING.xl,
      borderWidth: 1,
      borderColor: 'rgba(212, 175, 55, 0.3)',
    },
    locationButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.secondary,
    },
    tabsContainer: {
      flexDirection: 'row',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderRadius: SPACING.m,
      padding: 4,
      gap: 4,
    },
    tab: {
      flex: 1,
      paddingVertical: SPACING.s,
      paddingHorizontal: SPACING.m,
      borderRadius: SPACING.s,
      alignItems: 'center',
    },
    tabActive: {
      backgroundColor: COLORS.surface,
    },
    tabText: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
    },
    tabTextActive: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.primary,
    },
    nextPrayerCard: {
      backgroundColor: COLORS.surface,
      borderRadius: SPACING.l,
      padding: SPACING.l,
      borderWidth: 1,
      borderColor: COLORS.secondary,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    nextPrayerHeader: {
      marginBottom: SPACING.m,
    },
    nextPrayerLabel: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.accent,
    },
    nextPrayerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.m,
    },
    nextPrayerInfo: {
      flex: 1,
      gap: 2,
    },
    nextPrayerName: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.primary,
    },
    nextPrayerArabic: {
      fontFamily: TYPOGRAPHY.fontFamily.regular,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
    },
    nextPrayerTime: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.accent,
    },
    nextPrayerRemaining: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
    },
    prayerCard: {
      backgroundColor: 'rgba(35, 41, 70, 0.6)', // Semi-transparent surface
      borderRadius: SPACING.l,
      padding: SPACING.l,
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.l,
      marginBottom: SPACING.s,
    },
    prayerCardNext: {
      borderWidth: 1,
      borderColor: COLORS.secondary,
      backgroundColor: COLORS.surface,
    },
    prayerInfo: {
      flex: 1,
      gap: 2,
    },
    prayerName: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    prayerArabic: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
    },
    prayerTimeContainer: {
      alignItems: 'flex-end',
      gap: 2,
    },
    prayerTime: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    prayerRemaining: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.accent,
    },
    prayerListContainer: {
      gap: 0,
    },
  });
};

NamazTimesScreen.displayName = 'NamazTimesScreen';

export default NamazTimesScreen;
