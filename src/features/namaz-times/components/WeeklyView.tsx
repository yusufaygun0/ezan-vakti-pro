import { memo, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { format } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import type { PrayerKey } from '../hooks/usePrayerTimes';

const PRAYER_ICONS: Record<PrayerKey, string> = {
  fajr: 'moon',
  sunrise: 'sunny',
  dhuhr: 'sunny',
  asr: 'partly-sunny',
  maghrib: 'sunset',
  isha: 'moon',
};

type WeeklyViewProps = {
  dates: Date[];
};

const WeeklyView = memo(({ dates }: WeeklyViewProps) => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t, i18n } = useTranslation();

  const dateLocale = i18n.language.startsWith('tr') ? tr : enUS;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {dates.map((date, index) => {
        const { formattedTimes } = usePrayerTimes(date);
        const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
        const dayName = format(date, 'EEE', { locale: dateLocale });
        const dayNumber = format(date, 'd');

        return (
          <View key={index} style={[styles.dayCard, isToday && styles.dayCardToday]}>
            <View style={styles.dayHeader}>
              <Text style={[styles.dayName, isToday && styles.dayNameToday]}>
                {dayName}
              </Text>
              <Text style={[styles.dayNumber, isToday && styles.dayNumberToday]}>
                {dayNumber}
              </Text>
            </View>
            <View style={styles.prayersContainer}>
              {formattedTimes.map((item) => (
                <View key={item.key} style={styles.prayerItem}>
                  <Ionicons
                    name={PRAYER_ICONS[item.key]}
                    size={14}
                    color={theme.colors.primary}
                  />
                  <Text style={styles.prayerTime}>{item.time}</Text>
                </View>
              ))}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
});

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      marginVertical: theme.spacing.md,
    },
    dayCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      marginRight: theme.spacing.md,
      width: 100,
      ...theme.shadows,
    },
    dayCardToday: {
      borderWidth: 2,
      borderColor: theme.colors.primary,
    },
    dayHeader: {
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
      paddingBottom: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    dayName: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
      opacity: 0.6,
    },
    dayNameToday: {
      color: theme.colors.primary,
      opacity: 1,
    },
    dayNumber: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.text,
      marginTop: theme.spacing.xs / 2,
    },
    dayNumberToday: {
      color: theme.colors.primary,
    },
    prayersContainer: {
      gap: theme.spacing.xs,
    },
    prayerItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs / 2,
    },
    prayerTime: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.text,
      opacity: 0.7,
    },
  });

WeeklyView.displayName = 'WeeklyView';

export default WeeklyView;

