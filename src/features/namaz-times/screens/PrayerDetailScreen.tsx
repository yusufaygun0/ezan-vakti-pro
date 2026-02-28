import { memo, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import type { PrayerKey } from '../hooks/usePrayerTimes';
import { getPrayerRakats, getTotalRakats, type RakatType } from '../data/prayerRakats';
import { usePrayerTimes } from '../hooks/usePrayerTimes';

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

const RAKAT_TYPE_COLORS: Record<RakatType, string> = {
  sunnah: '#10B981',
  fard: '#EF4444',
  witr: '#8B5CF6',
  nafl: '#3B82F6',
};

const PrayerDetailScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const prayer = (route.params as { prayer?: PrayerKey })?.prayer || 'fajr';
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const { times } = usePrayerTimes(today);
  const prayerTime = times?.[prayer];
  const rakats = getPrayerRakats(prayer);
  const totalRakats = getTotalRakats(prayer);

  const getRakatTypeLabel = (type: RakatType): string => {
    switch (type) {
      case 'sunnah':
        return t('prayerDetail.sunnah', { defaultValue: 'Sünnet' });
      case 'fard':
        return t('prayerDetail.fard', { defaultValue: 'Farz' });
      case 'witr':
        return t('prayerDetail.witr', { defaultValue: 'Vitir' });
      case 'nafl':
        return t('prayerDetail.nafl', { defaultValue: 'Nafile' });
      default:
        return '';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {t('prayerDetail.title', { defaultValue: 'Namaz Rekatları' })}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.prayerHeader}>
          <View style={[styles.iconContainer, { backgroundColor: `${PRAYER_ICON_COLORS[prayer]}20` }]}>
            <Ionicons
              name={PRAYER_ICONS[prayer]}
              size={48}
              color={PRAYER_ICON_COLORS[prayer]}
            />
          </View>
          <View style={styles.prayerInfo}>
            <Text style={styles.prayerName}>{t(`prayers.${prayer}`)}</Text>
            <Text style={styles.prayerArabic}>{ARABIC_NAMES[prayer]}</Text>
            {prayerTime && (
              <Text style={styles.prayerTime}>
                {format(prayerTime, 'HH:mm')}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            {t('prayerDetail.totalRakats', { defaultValue: 'Toplam Rekat' })}
          </Text>
          <Text style={styles.totalValue}>
            {totalRakats} {t('prayerDetail.rakats', { defaultValue: 'Rekat' })}
          </Text>
        </View>

        <View style={styles.rakatsContainer}>
          {rakats.map((rakat, index) => (
            <View key={index} style={styles.rakatCard}>
              <View style={styles.rakatInfo}>
                <Text style={styles.rakatCount}>
                  {rakat.count} {t('prayerDetail.rakats', { defaultValue: 'Rekat' })}
                </Text>
                <View style={[styles.rakatTypeBadge, { backgroundColor: `${RAKAT_TYPE_COLORS[rakat.type]}20` }]}>
                  <Text style={[styles.rakatTypeText, { color: RAKAT_TYPE_COLORS[rakat.type] }]}>
                    {getRakatTypeLabel(rakat.type)}
                  </Text>
                </View>
              </View>
              <View style={[styles.rakatNumberCircle, { backgroundColor: `${PRAYER_ICON_COLORS[prayer]}20` }]}>
                <Text style={[styles.rakatNumber, { color: PRAYER_ICON_COLORS[prayer] }]}>
                  {rakat.count}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.infoBanner}>
          <Ionicons name="information-circle" size={20} color={theme.colors.primary} />
          <Text style={styles.infoText}>
            {t('prayerDetail.info', {
              defaultValue: 'Namazların sünnet ve farzları hakkında bilgi için Diyanet İşleri Başkanlığı\'nın resmi kaynaklarına başvurabilirsiniz.',
            })}
          </Text>
        </View>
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
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
    },
    backButton: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#FFFFFF',
    },
    placeholder: {
      width: 40,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: theme.spacing.lg,
      gap: theme.spacing.lg,
    },
    prayerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.lg,
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.xl,
      ...theme.shadows,
    },
    iconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    prayerInfo: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    prayerName: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xxl,
      color: theme.colors.text,
    },
    prayerArabic: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.primary,
    },
    prayerTime: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.text,
    },
    totalCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.xl,
      alignItems: 'center',
      gap: theme.spacing.sm,
      ...theme.shadows,
    },
    totalLabel: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      opacity: 0.7,
    },
    totalValue: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: 48,
      color: theme.colors.notification,
    },
    rakatsContainer: {
      gap: theme.spacing.md,
    },
    rakatCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      ...theme.shadows,
    },
    rakatInfo: {
      flex: 1,
      gap: theme.spacing.sm,
    },
    rakatCount: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: theme.colors.text,
    },
    rakatTypeBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.radii.xl,
    },
    rakatTypeText: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.sm,
    },
    rakatNumberCircle: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rakatNumber: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
    },
    infoBanner: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
      backgroundColor: `${theme.colors.primary}20`,
      padding: theme.spacing.lg,
      borderRadius: theme.radii.md,
    },
    infoText: {
      flex: 1,
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      lineHeight: theme.typography.sizes.md * 1.5,
    },
  });

PrayerDetailScreen.displayName = 'PrayerDetailScreen';

export default PrayerDetailScreen;

