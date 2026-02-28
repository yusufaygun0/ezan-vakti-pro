import { memo, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import { getPrayerRakats, getTotalRakats } from '../../namaz-times/data/prayerRakats';
import type { PrayerKey } from '../../namaz-times/hooks/usePrayerTimes';

const PrayerRakatsGuideScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
          <Text style={styles.infoText}>
            {t('tools.rakatsGuide.info', {
              defaultValue: 'Her namazın rekat sayıları ve detayları',
            })}
          </Text>
        </View>

        {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as PrayerKey[]).map((prayerKey) => {
          const rakats = getPrayerRakats(prayerKey);
          const total = getTotalRakats(prayerKey);
          
          const prayerNames: Record<PrayerKey, string> = {
            fajr: t('prayers.fajr', { defaultValue: 'Sabah' }),
            dhuhr: t('prayers.dhuhr', { defaultValue: 'Öğle' }),
            asr: t('prayers.asr', { defaultValue: 'İkindi' }),
            maghrib: t('prayers.maghrib', { defaultValue: 'Akşam' }),
            isha: t('prayers.isha', { defaultValue: 'Yatsı' }),
            sunrise: t('prayers.sunrise', { defaultValue: 'Güneş' }),
          };

          if (rakats.length === 0) return null;

          return (
            <View key={prayerKey} style={styles.prayerCard}>
              <View style={styles.prayerHeader}>
                <Ionicons name="time" size={24} color={theme.colors.primary} />
                <Text style={styles.prayerName}>{prayerNames[prayerKey]}</Text>
              </View>
              
              <View style={styles.rakatsContainer}>
                {rakats.map((rakat, index) => (
                  <View key={index} style={styles.rakatItem}>
                    <Text style={styles.rakatLabel}>
                      {t(`tools.rakatsGuide.${rakat.type}`, {
                        defaultValue: rakat.type === 'sunnah' ? 'Sünnet' :
                                     rakat.type === 'fard' ? 'Farz' :
                                     rakat.type === 'witr' ? 'Vitir' : 'Nafile',
                      })}
                    </Text>
                    <Text style={styles.rakatValue}>{rakat.count}</Text>
                  </View>
                ))}
              </View>
              
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>
                  {t('tools.rakatsGuide.total', { defaultValue: 'Toplam' })}
                </Text>
                <Text style={styles.totalValue}>{total}</Text>
              </View>
            </View>
          );
        })}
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
      gap: theme.spacing.md,
    },
    infoCard: {
      backgroundColor: '#D1FAE5',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
    },
    infoText: {
      flex: 1,
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: '#1F2937',
      lineHeight: theme.typography.sizes.sm * 1.5,
    },
    prayerCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
      ...theme.shadows,
    },
    prayerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.xs,
    },
    prayerName: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: '#111827',
    },
    rakatsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.md,
      marginTop: theme.spacing.sm,
    },
    rakatItem: {
      flex: 1,
      minWidth: '45%',
      backgroundColor: '#F9FAFB',
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    rakatLabel: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: '#6B7280',
    },
    rakatValue: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.primary,
    },
    totalContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: theme.spacing.sm,
      paddingTop: theme.spacing.md,
      borderTopWidth: 2,
      borderTopColor: theme.colors.primary,
    },
    totalLabel: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#111827',
    },
    totalValue: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xxl,
      color: theme.colors.primary,
    },
  });

PrayerRakatsGuideScreen.displayName = 'PrayerRakatsGuideScreen';

export default PrayerRakatsGuideScreen;

