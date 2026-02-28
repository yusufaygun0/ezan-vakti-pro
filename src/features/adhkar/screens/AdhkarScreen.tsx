import { memo, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';
import DhikrScreen from './DhikrScreen';
import DuasScreen from './DuasScreen';

type ScreenType = 'main' | 'dhikr' | 'duas';

const AdhkarScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const [currentScreen, setCurrentScreen] = useState<ScreenType>('main');

  if (currentScreen === 'dhikr') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentScreen('main')}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('adhkar.dhikrCounter')}</Text>
          <View style={styles.placeholder} />
        </View>
        <DhikrScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'duas') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentScreen('main')}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('adhkar.duas')}</Text>
          <View style={styles.placeholder} />
        </View>
        <DuasScreen />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>{t('adhkar.heading')}</Text>
          <Text style={styles.description}>
            {t('adhkar.mainDescription', {
              defaultValue: 'Zikir sayacınızı kullanın ve duaları okuyun.',
            })}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => setCurrentScreen('dhikr')}
        >
          <LinearGradient
            colors={theme.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.menuGradient}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="finger-print" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{t('adhkar.dhikrCounter')}</Text>
              <Text style={styles.menuSubtitle}>
                {t('adhkar.dhikrSubtitle', {
                  defaultValue: 'Günlük zikirlerinizi takip edin',
                })}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => setCurrentScreen('duas')}
        >
          <LinearGradient
            colors={theme.gradients.highlight}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.menuGradient}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="book" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{t('adhkar.duas')}</Text>
              <Text style={styles.menuSubtitle}>
                {t('adhkar.duasSubtitle', {
                  defaultValue: 'Günlük ve namaz duaları',
                })}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
          </LinearGradient>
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
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: theme.spacing.lg,
      gap: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
    },
    headerBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme.spacing.lg,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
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
      color: theme.colors.text,
    },
    placeholder: {
      width: 40,
    },
    header: {
      gap: theme.spacing.xs,
    },
    heading: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xxl,
      color: theme.colors.text,
    },
    description: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      opacity: 0.75,
      lineHeight: theme.typography.sizes.md * 1.4,
    },
    menuCard: {
      borderRadius: theme.radii.lg,
      overflow: 'hidden',
      ...theme.shadows,
    },
    menuGradient: {
      padding: theme.spacing.xl,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.lg,
    },
    menuIconContainer: {
      width: 64,
      height: 64,
      borderRadius: theme.radii.lg,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    menuContent: {
      flex: 1,
      gap: theme.spacing.xs / 2,
    },
    menuTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xl,
      color: '#FFFFFF',
    },
    menuSubtitle: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: 'rgba(255, 255, 255, 0.9)',
    },
  });

AdhkarScreen.displayName = 'AdhkarScreen';

export default AdhkarScreen;
