import { memo, useMemo, useState } from 'react';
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

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import QiblaScreen from '../../qibla/screens/QiblaScreen';
import DhikrScreen from '../../adhkar/screens/DhikrScreen';
import DateConverterScreen from './DateConverterScreen';
import ZakatCalculatorScreen from './ZakatCalculatorScreen';
import PrayerRakatsGuideScreen from './PrayerRakatsGuideScreen';
import IslamicNamesScreen from './IslamicNamesScreen';

type ToolType = 'main' | 'qibla' | 'dhikr' | 'dateConverter' | 'zakat' | 'rakats' | 'names';

const ToolsScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const [currentTool, setCurrentTool] = useState<ToolType>('main');

  if (currentTool === 'qibla') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('tools.qibla', { defaultValue: 'Kıble Yönü' })}</Text>
          <View style={styles.placeholder} />
        </View>
        <QiblaScreen />
      </SafeAreaView>
    );
  }

  if (currentTool === 'dhikr') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('tools.tasbih', { defaultValue: 'Tesbih' })}</Text>
          <View style={styles.placeholder} />
        </View>
        <DhikrScreen />
      </SafeAreaView>
    );
  }

  if (currentTool === 'dateConverter') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {t('tools.dateConverterTitle', { defaultValue: 'Tarih Dönüştürücü' })}
          </Text>
          <View style={styles.placeholder} />
        </View>
        <DateConverterScreen />
      </SafeAreaView>
    );
  }

  if (currentTool === 'zakat') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {t('tools.zakatTitle', { defaultValue: 'Zekat Hesaplayıcı' })}
          </Text>
          <View style={styles.placeholder} />
        </View>
        <ZakatCalculatorScreen />
      </SafeAreaView>
    );
  }

  if (currentTool === 'rakats') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {t('tools.rakatsTitle', { defaultValue: 'Namaz Rekatları' })}
          </Text>
          <View style={styles.placeholder} />
        </View>
        <PrayerRakatsGuideScreen />
      </SafeAreaView>
    );
  }

  if (currentTool === 'names') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentTool('main')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {t('tools.namesTitle', { defaultValue: 'İslami İsimler' })}
          </Text>
          <View style={styles.placeholder} />
        </View>
        <IslamicNamesScreen />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('tools.heading', { defaultValue: 'Araçlar' })}</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('qibla')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="compass" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>{t('tools.qibla', { defaultValue: 'Kıble Yönü' })}</Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.qiblaDescription', { defaultValue: 'Kıble yönünü bulun' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('dhikr')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="finger-print" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>{t('tools.tasbih', { defaultValue: 'Tesbih' })}</Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.tasbihDescription', { defaultValue: 'Zikir sayacı' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('dateConverter')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="calendar" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>
              {t('tools.dateConverterTitle', { defaultValue: 'Tarih Dönüştürücü' })}
            </Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.dateConverterDescription', { defaultValue: 'Hicri-Miladi tarih dönüştürme' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('zakat')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="calculator" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>
              {t('tools.zakatTitle', { defaultValue: 'Zekat Hesaplayıcı' })}
            </Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.zakatDescription', { defaultValue: 'Zekat miktarını hesaplayın' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('rakats')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="book" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>
              {t('tools.rakatsTitle', { defaultValue: 'Namaz Rekatları' })}
            </Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.rakatsDescription', { defaultValue: 'Namaz rekatları rehberi' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.toolCard}
          onPress={() => setCurrentTool('names')}
        >
          <View style={styles.toolIconContainer}>
            <Ionicons name="people" size={32} color={theme.colors.primary} />
          </View>
          <View style={styles.toolContent}>
            <Text style={styles.toolTitle}>
              {t('tools.namesTitle', { defaultValue: 'İslami İsimler' })}
            </Text>
            <Text style={styles.toolSubtitle}>
              {t('tools.namesDescription', { defaultValue: 'İslami isimler ve anlamları' })}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={theme.colors.text} />
        </TouchableOpacity>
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
    headerBar: {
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
      gap: theme.spacing.md,
    },
    toolCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.xl,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.md,
      ...theme.shadows,
    },
    toolIconContainer: {
      width: 56,
      height: 56,
      borderRadius: theme.radii.md,
      backgroundColor: `${theme.colors.primary}15`,
      alignItems: 'center',
      justifyContent: 'center',
    },
    toolContent: {
      flex: 1,
      gap: theme.spacing.xs / 2,
    },
    toolTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: theme.colors.text,
    },
    toolSubtitle: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      opacity: 0.7,
    },
  });

ToolsScreen.displayName = 'ToolsScreen';

export default ToolsScreen;

