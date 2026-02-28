import { memo, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { format, differenceInDays } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import { formatHijriDateShort, convertToHijri } from '../../../core/calendar/hijriConverter';
import { getUpcomingSpecialDays, type SpecialDay } from '../data/specialDays';
import { getTodayEvents } from '../data/historicalEvents';

const CalendarScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t, i18n } = useTranslation();

  const [selectedDay, setSelectedDay] = useState<SpecialDay | null>(null);

  const dateLocale = i18n.language.startsWith('tr') ? tr : enUS;
  const today = new Date();
  const todayFormatted = format(today, 'dd MMMM', { locale: dateLocale }); // "14 Kasım" formatı
  const gregorianDate = format(today, 'dd MMMM yyyy', { locale: dateLocale });
  
  // Hicri tarih hesaplama - kısa format
  const hijriDate = formatHijriDateShort(today);
  
  const upcomingDays = getUpcomingSpecialDays(5);
  const todayEvents = getTodayEvents(today);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('calendar.heading')}</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {todayEvents.length > 0 && todayEvents[0] && (
          <View style={styles.todayCard}>
            <View style={styles.todayHeader}>
              <Text style={styles.todayLabel}>{t('calendar.today', { defaultValue: 'Bugün' })}</Text>
              <Text style={styles.todayDate}>{todayFormatted}</Text>
            </View>
            
            <View style={styles.dateRow}>
              <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>{t('calendar.gregorian', { defaultValue: 'Miladi' })}</Text>
                <Text style={styles.dateValue}>{gregorianDate}</Text>
              </View>
              <View style={styles.dateDivider} />
              <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>{t('calendar.hijri', { defaultValue: 'Hicri' })}</Text>
                <Text style={[styles.dateValue, styles.hijriDate]}>{hijriDate}</Text>
              </View>
            </View>

            {todayEvents.map((event, index) => (
              <View key={index} style={styles.eventContent}>
                <View style={styles.eventHeader}>
                  <Ionicons name="time" size={20} color={theme.colors.primary} />
                  <View style={styles.eventTitleContainer}>
                    <Text style={styles.eventTitle}>
                      {event.title}
                      {event.year && ` (${event.year})`}
                    </Text>
                  </View>
                </View>
                {event.description && (
                  <Text style={styles.eventDescription}>{event.description}</Text>
                )}
                {event.quote && (
                  <View style={styles.quoteContainer}>
                    <Ionicons name="chatbubble-ellipses" size={24} color={theme.colors.primary} style={styles.quoteIcon} />
                    <Text style={styles.quoteText}>"{event.quote}"</Text>
                    {event.quoteAuthor && (
                      <Text style={styles.quoteAuthor}>— {event.quoteAuthor}</Text>
                    )}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={styles.specialDaysSection}>
          <Text style={styles.sectionTitle}>
            {t('calendar.upcomingSpecialDays', { defaultValue: 'Yaklaşan Özel Günler' })}
          </Text>
          
          {upcomingDays.map((day) => {
            const daysUntil = differenceInDays(day.gregorianDate, today);
            const gregorianFormatted = format(day.gregorianDate, 'dd MMMM yyyy', { locale: dateLocale });
            
            return (
              <TouchableOpacity
                key={day.id}
                style={styles.specialDayCard}
                onPress={() => setSelectedDay(day)}
              >
                <Ionicons name="moon" size={24} color={theme.colors.primary} />
                <View style={styles.specialDayContent}>
                  <Text style={styles.specialDayName}>{day.name}</Text>
                  <Text style={styles.specialDayDate}>
                    {gregorianFormatted} • {daysUntil} {t('calendar.daysLater', { defaultValue: 'gün sonra' })}
                  </Text>
                  <Text style={styles.specialDayHijri}>
                    {day.hijriDay} {day.hijriMonthName}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
              </TouchableOpacity>
            );
          })}
        </View>

        <Modal
          visible={selectedDay !== null}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedDay(null)}
        >
          <Pressable style={styles.modalOverlay} onPress={() => setSelectedDay(null)}>
            <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
              {selectedDay && (
                <>
                  <View style={styles.modalHeader}>
                    <View style={styles.modalIconContainer}>
                      <Ionicons name="moon" size={32} color={theme.colors.primary} />
                    </View>
                    <View style={styles.modalTitleContainer}>
                      <Text style={styles.modalTitle}>{selectedDay.name}</Text>
                      <Text style={styles.modalTitleArabic}>{selectedDay.nameArabic}</Text>
                    </View>
                    <TouchableOpacity onPress={() => setSelectedDay(null)}>
                      <Ionicons name="close" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                  </View>

                  <ScrollView style={styles.modalBody}>
                    <View style={styles.modalDateSection}>
                      <Text style={styles.modalDateLabel}>
                        {format(selectedDay.gregorianDate, 'dd MMMM yyyy EEEE', { locale: dateLocale })}
                      </Text>
                      <Text style={styles.modalHijriDate}>
                        {formatHijriDateShort(selectedDay.gregorianDate)} {convertToHijri(selectedDay.gregorianDate).year}
                      </Text>
                    </View>

                    <View style={styles.modalSection}>
                      <View style={styles.modalSectionHeader}>
                        <Ionicons name="information-circle" size={20} color={theme.colors.primary} />
                        <Text style={styles.modalSectionTitle}>
                          {t('calendar.description', { defaultValue: 'Açıklama' })}
                        </Text>
                      </View>
                      <Text style={styles.modalSectionText}>{selectedDay.description}</Text>
                    </View>

                    <View style={styles.modalSection}>
                      <View style={styles.modalSectionHeader}>
                        <Ionicons name="star" size={20} color={theme.colors.primary} />
                        <Text style={styles.modalSectionTitle}>
                          {t('calendar.importance', { defaultValue: 'Önemi' })}
                        </Text>
                      </View>
                      <Text style={styles.modalSectionText}>{selectedDay.importance}</Text>
                    </View>
                  </ScrollView>
                </>
              )}
            </Pressable>
          </Pressable>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
});

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      alignItems: 'center',
    },
    headerTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#FFFFFF',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
    },
    todayCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
      ...theme.shadows,
    },
    todayHeader: {
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    todayLabel: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
      opacity: 0.6,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    todayDate: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xxl,
      color: theme.colors.text,
    },
    eventContent: {
      gap: theme.spacing.sm,
      marginTop: theme.spacing.md,
      paddingTop: theme.spacing.md,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    eventHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    eventTitleContainer: {
      flex: 1,
    },
    eventTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: theme.colors.text,
    },
    eventDescription: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
      opacity: 0.7,
      lineHeight: theme.typography.sizes.sm * 1.5,
    },
    quoteContainer: {
      backgroundColor: `${theme.colors.primary}15`,
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      marginTop: theme.spacing.sm,
      gap: theme.spacing.xs,
    },
    quoteIcon: {
      alignSelf: 'flex-start',
      marginBottom: theme.spacing.xs / 2,
    },
    quoteText: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      fontStyle: 'italic',
      lineHeight: theme.typography.sizes.md * 1.6,
    },
    quoteAuthor: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.primary,
      textAlign: 'right',
      marginTop: theme.spacing.xs / 2,
    },
    dateCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      ...theme.shadows,
    },
    dateRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
    },
    dateItem: {
      flex: 1,
      alignItems: 'center',
      gap: theme.spacing.xs / 2,
    },
    dateDivider: {
      width: 1,
      height: 40,
      backgroundColor: theme.colors.border,
      marginHorizontal: theme.spacing.md,
    },
    dateLabel: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.text,
      opacity: 0.6,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    dateValue: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
    },
    hijriDate: {
      color: theme.colors.primary,
    },
    specialDaysSection: {
      gap: theme.spacing.md,
    },
    sectionTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: '#111827',
    },
    specialDayCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.md,
      ...theme.shadows,
    },
    specialDayContent: {
      flex: 1,
      gap: theme.spacing.xs / 2,
    },
    specialDayName: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: theme.colors.text,
    },
    specialDayDate: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      opacity: 0.7,
    },
    specialDayHijri: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.primary,
    },
    historicalSection: {
      gap: theme.spacing.md,
    },
    historicalCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.sm,
      ...theme.shadows,
    },
    historicalContent: {
      flex: 1,
      gap: theme.spacing.xs / 2,
    },
    historicalTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
    },
    historicalDescription: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text,
      opacity: 0.7,
      lineHeight: theme.typography.sizes.sm * 1.5,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: theme.colors.card,
      borderTopLeftRadius: theme.radii.lg,
      borderTopRightRadius: theme.radii.lg,
      maxHeight: '80%',
      paddingBottom: theme.spacing.xl,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      padding: theme.spacing.lg,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    modalIconContainer: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: `${theme.colors.primary}20`,
      alignItems: 'center',
      justifyContent: 'center',
    },
    modalTitleContainer: {
      flex: 1,
      gap: theme.spacing.xs / 2,
    },
    modalTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.text,
    },
    modalTitleArabic: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.primary,
    },
    modalBody: {
      padding: theme.spacing.lg,
    },
    modalDateSection: {
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.xs,
    },
    modalDateLabel: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: theme.colors.text,
    },
    modalHijriDate: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.primary,
    },
    modalSection: {
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.sm,
    },
    modalSectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    modalSectionTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
    },
    modalSectionText: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      opacity: 0.8,
      lineHeight: theme.typography.sizes.md * 1.6,
    },
  });

CalendarScreen.displayName = 'CalendarScreen';

export default CalendarScreen;

