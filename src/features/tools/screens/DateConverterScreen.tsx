import { memo, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import { convertToHijri, convertToGregorian } from '../../../core/calendar/hijriConverter';

const DateConverterScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t, i18n } = useTranslation();

  const dateLocale = i18n.language.startsWith('tr') ? tr : enUS;
  const today = new Date();

  const [gregorianDate, setGregorianDate] = useState(format(today, 'yyyy-MM-dd'));
  const [hijriYear, setHijriYear] = useState('');
  const [hijriMonth, setHijriMonth] = useState('');
  const [hijriDay, setHijriDay] = useState('');

  const hijriResult = useMemo(() => {
    try {
      const date = new Date(gregorianDate);
      if (isNaN(date.getTime())) return null;
      return convertToHijri(date);
    } catch {
      return null;
    }
  }, [gregorianDate]);

  const gregorianResult = useMemo(() => {
    try {
      const year = parseInt(hijriYear, 10);
      const month = parseInt(hijriMonth, 10);
      const day = parseInt(hijriDay, 10);
      
      if (!year || !month || !day || month < 1 || month > 12 || day < 1 || day > 30) {
        return null;
      }
      
      return convertToGregorian(year, month, day);
    } catch {
      return null;
    }
  }, [hijriYear, hijriMonth, hijriDay]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="calendar" size={24} color={theme.colors.primary} />
            <Text style={styles.sectionTitle}>
              {t('tools.dateConverter.gregorianToHijri', { defaultValue: 'Miladi → Hicri' })}
            </Text>
          </View>
          
          <View style={styles.inputCard}>
            <Text style={styles.label}>
              {t('tools.dateConverter.gregorianDate', { defaultValue: 'Miladi Tarih' })}
            </Text>
            <TextInput
              style={styles.input}
              value={gregorianDate}
              onChangeText={setGregorianDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {hijriResult && (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>
                {t('tools.dateConverter.hijriDate', { defaultValue: 'Hicri Tarih' })}
              </Text>
              <Text style={styles.resultValue}>
                {hijriResult.day} {hijriResult.monthName} {hijriResult.year}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="calendar-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.sectionTitle}>
              {t('tools.dateConverter.hijriToGregorian', { defaultValue: 'Hicri → Miladi' })}
            </Text>
          </View>
          
          <View style={styles.inputRow}>
            <View style={styles.inputCard}>
              <Text style={styles.label}>
                {t('tools.dateConverter.year', { defaultValue: 'Yıl' })}
              </Text>
              <TextInput
                style={styles.input}
                value={hijriYear}
                onChangeText={setHijriYear}
                placeholder="1445"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            
            <View style={styles.inputCard}>
              <Text style={styles.label}>
                {t('tools.dateConverter.month', { defaultValue: 'Ay' })}
              </Text>
              <TextInput
                style={styles.input}
                value={hijriMonth}
                onChangeText={setHijriMonth}
                placeholder="1-12"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            
            <View style={styles.inputCard}>
              <Text style={styles.label}>
                {t('tools.dateConverter.day', { defaultValue: 'Gün' })}
              </Text>
              <TextInput
                style={styles.input}
                value={hijriDay}
                onChangeText={setHijriDay}
                placeholder="1-30"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {gregorianResult && (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>
                {t('tools.dateConverter.gregorianDate', { defaultValue: 'Miladi Tarih' })}
              </Text>
              <Text style={styles.resultValue}>
                {format(gregorianResult, 'dd MMMM yyyy EEEE', { locale: dateLocale })}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
});

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F3F4F6',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: theme.spacing.lg,
      gap: theme.spacing.xl,
    },
    section: {
      gap: theme.spacing.md,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    sectionTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#111827',
    },
    inputCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
      ...theme.shadows,
    },
    inputRow: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    label: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: '#374151',
    },
    input: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.md,
      color: '#111827',
      borderWidth: 1,
      borderColor: '#E5E7EB',
      borderRadius: theme.radii.md,
      padding: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    resultCard: {
      backgroundColor: '#F0FDF4',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      gap: theme.spacing.xs,
      borderWidth: 2,
      borderColor: theme.colors.primary,
    },
    resultLabel: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: '#374151',
    },
    resultValue: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.primary,
    },
  });

DateConverterScreen.displayName = 'DateConverterScreen';

export default DateConverterScreen;

