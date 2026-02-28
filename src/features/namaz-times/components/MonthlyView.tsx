import { memo, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { format, startOfMonth, getDay, addDays, subDays } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import { usePrayerTimes } from '../hooks/usePrayerTimes';

type MonthlyViewProps = {
  dates: Date[];
};

const MonthlyView = memo(({ dates }: MonthlyViewProps) => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t, i18n } = useTranslation();

  const dateLocale = i18n.language.startsWith('tr') ? tr : enUS;
  const monthStart = startOfMonth(dates[0]);
  const startDay = getDay(monthStart) === 0 ? 6 : getDay(monthStart) - 1; // Pazartesi = 0

  // Takvim grid'i için başlangıç tarihini ayarla
  const calendarStart = subDays(monthStart, startDay);

  const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  if (i18n.language.startsWith('en')) {
    weekDays[0] = 'Mon';
    weekDays[1] = 'Tue';
    weekDays[2] = 'Wed';
    weekDays[3] = 'Thu';
    weekDays[4] = 'Fri';
    weekDays[5] = 'Sat';
    weekDays[6] = 'Sun';
  }

  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];
  
  for (let i = 0; i < 42; i++) {
    const date = addDays(calendarStart, i);
    currentWeek.push(date);
    
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.weekDaysHeader}>
        {weekDays.map((day, index) => (
          <View key={index} style={styles.weekDayCell}>
            <Text style={styles.weekDayText}>{day}</Text>
          </View>
        ))}
      </View>

      {weeks.map((week, weekIndex) => (
        <View key={weekIndex} style={styles.weekRow}>
          {week.map((date, dayIndex) => {
            const isCurrentMonth = format(date, 'M') === format(monthStart, 'M');
            const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            const { formattedTimes } = usePrayerTimes(date);
            const fajrTime = formattedTimes.find((t) => t.key === 'fajr')?.time || '--:--';
            const maghribTime = formattedTimes.find((t) => t.key === 'maghrib')?.time || '--:--';

            return (
              <TouchableOpacity
                key={dayIndex}
                style={[
                  styles.dayCell,
                  !isCurrentMonth && styles.dayCellOtherMonth,
                  isToday && styles.dayCellToday,
                ]}
              >
                <Text
                  style={[
                    styles.dayNumber,
                    !isCurrentMonth && styles.dayNumberOtherMonth,
                    isToday && styles.dayNumberToday,
                  ]}
                >
                  {format(date, 'd')}
                </Text>
                <View style={styles.timesContainer}>
                  <Text style={styles.timeText}>{fajrTime}</Text>
                  <Text style={styles.timeText}>{maghribTime}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
});

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    weekDaysHeader: {
      flexDirection: 'row',
      marginBottom: theme.spacing.sm,
    },
    weekDayCell: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
    },
    weekDayText: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
      opacity: 0.6,
    },
    weekRow: {
      flexDirection: 'row',
      marginBottom: theme.spacing.xs,
    },
    dayCell: {
      flex: 1,
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.md,
      padding: theme.spacing.xs,
      margin: 2,
      minHeight: 80,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.shadows,
    },
    dayCellOtherMonth: {
      backgroundColor: theme.colors.background,
      opacity: 0.5,
    },
    dayCellToday: {
      borderWidth: 2,
      borderColor: theme.colors.primary,
    },
    dayNumber: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs / 2,
    },
    dayNumberOtherMonth: {
      opacity: 0.4,
    },
    dayNumberToday: {
      color: theme.colors.primary,
    },
    timesContainer: {
      alignItems: 'center',
      gap: 2,
    },
    timeText: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.text,
      opacity: 0.6,
    },
  });

MonthlyView.displayName = 'MonthlyView';

export default MonthlyView;

