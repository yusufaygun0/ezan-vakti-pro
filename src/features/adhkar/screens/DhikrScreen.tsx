import { memo, useMemo, useState, useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Vibration,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, TYPOGRAPHY, SPACING } from '../../../core/theme';
import { DHIKR_TYPES, type DhikrType } from '../data/dhikrTypes';

const DhikrScreen = memo(() => {
  const styles = useMemo(() => createStyles(), []);
  const { t } = useTranslation();

  const [selectedDhikr, setSelectedDhikr] = useState<DhikrType | null>(null);
  const [dhikrCount, setDhikrCount] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [roundSize, setRoundSize] = useState<33 | 99>(33);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  const targetCount = selectedDhikr?.recommendedCount || roundSize;

  useEffect(() => {
    if (dhikrCount > 0 && dhikrCount % targetCount === 0) {
      setRoundCount((prev) => prev + 1);
      if (vibrationEnabled && Platform.OS !== 'web') {
        Vibration.vibrate(200);
      }
    }
  }, [dhikrCount, targetCount, vibrationEnabled]);

  const handleIncrement = () => {
    setDhikrCount((prev) => prev + 1);
    if (vibrationEnabled && Platform.OS !== 'web') {
      Vibration.vibrate(50);
    }
  };

  const handleReset = () => {
    setDhikrCount(0);
    setRoundCount(0);
    if (vibrationEnabled && Platform.OS !== 'web') {
      Vibration.vibrate(100);
    }
  };

  const handleDecrement = () => {
    setDhikrCount((prev) => Math.max(0, prev - 1));
  };

  const handleQuickAdd = (amount: number) => {
    setDhikrCount((prev) => prev + amount);
    if (vibrationEnabled && Platform.OS !== 'web') {
      Vibration.vibrate(100);
    }
  };

  const handleDhikrSelect = (dhikr: DhikrType) => {
    setSelectedDhikr(dhikr);
    setRoundSize(dhikr.recommendedCount === 100 ? 99 : 33);
    setDhikrCount(0);
    setRoundCount(0);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {!selectedDhikr ? (
          <>
            <View style={styles.header}>
              <Text style={styles.heading}>{t('adhkar.dhikrCounter')}</Text>
              <Text style={styles.description}>
                {t('adhkar.selectDhikr', { defaultValue: 'Bir zikir seçin' })}
              </Text>
            </View>

            <View style={styles.dhikrTypesContainer}>
              {DHIKR_TYPES.map((dhikr) => (
                <TouchableOpacity
                  key={dhikr.id}
                  style={styles.dhikrTypeCard}
                  onPress={() => handleDhikrSelect(dhikr)}
                >
                  <View style={styles.dhikrTypeContent}>
                    <Text style={styles.dhikrTypeName}>{dhikr.name}</Text>
                    <Text style={styles.dhikrTypeArabic}>{dhikr.arabic}</Text>
                    <Text style={styles.dhikrTypeTranslation}>
                      {dhikr.turkishTranslation}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          <>
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                  setSelectedDhikr(null);
                  setDhikrCount(0);
                  setRoundCount(0);
                }}
              >
                <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
              </TouchableOpacity>
              <View style={styles.dhikrInfo}>
                <Text style={styles.dhikrName}>{selectedDhikr.name}</Text>
                <Text style={styles.dhikrArabic}>{selectedDhikr.arabic}</Text>
              </View>
            </View>

            <View style={styles.countdownContainer}>
              <LinearGradient
                colors={COLORS.gradients.primary as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.countdownCard}
              >
                <Text style={styles.countdownLabel}>
                  {t('adhkar.count', { defaultValue: 'Adet' })}
                </Text>
                <Text style={styles.countdownTime}>{dhikrCount}</Text>

                <View style={styles.roundSizeContainer}>
                  <Text style={styles.roundSizeLabel}>
                    {t('adhkar.roundSize', { defaultValue: 'Tur Boyutu' })}
                  </Text>
                  <View style={styles.roundSizeButtons}>
                    <TouchableOpacity
                      style={[
                        styles.roundSizeButton,
                        roundSize === 33 && styles.roundSizeButtonActive,
                      ]}
                      onPress={() => setRoundSize(33)}
                    >
                      <Text
                        style={[
                          styles.roundSizeButtonText,
                          roundSize === 33 && styles.roundSizeButtonTextActive,
                        ]}
                      >
                        33
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.roundSizeButton,
                        roundSize === 99 && styles.roundSizeButtonActive,
                      ]}
                      onPress={() => setRoundSize(99)}
                    >
                      <Text
                        style={[
                          styles.roundSizeButtonText,
                          roundSize === 99 && styles.roundSizeButtonTextActive,
                        ]}
                      >
                        99
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.roundContainer}>
                  <Text style={styles.roundLabel}>
                    {t('adhkar.round', { defaultValue: 'Tur' })}
                  </Text>
                  <Text style={styles.roundCount}>{roundCount}</Text>
                </View>

                <TouchableOpacity
                  style={styles.vibrationButton}
                  onPress={() => setVibrationEnabled(!vibrationEnabled)}
                >
                  <Ionicons
                    name={vibrationEnabled ? 'notifications' : 'notifications-off'}
                    size={18}
                    color={vibrationEnabled ? COLORS.secondary : COLORS.text.secondary}
                  />
                  <Text
                    style={[
                      styles.vibrationButtonText,
                      { color: vibrationEnabled ? COLORS.secondary : COLORS.text.secondary },
                    ]}
                  >
                    {vibrationEnabled
                      ? t('adhkar.vibrationOn', { defaultValue: 'Titreşim Açık' })
                      : t('adhkar.vibrationOff', { defaultValue: 'Titreşim Kapalı' })}
                  </Text>
                </TouchableOpacity>

                <View style={styles.countdownActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleDecrement}
                    disabled={dhikrCount === 0}
                  >
                    <Ionicons
                      name="remove"
                      size={24}
                      color={dhikrCount === 0 ? 'rgba(255,255,255,0.3)' : COLORS.background}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.incrementButton]}
                    onPress={handleIncrement}
                  >
                    <Ionicons name="add" size={28} color={COLORS.background} />
                  </TouchableOpacity>
                </View>

                {dhikrCount > 0 && (
                  <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                    <Ionicons name="refresh" size={18} color={COLORS.secondary} />
                    <Text style={styles.resetButtonText}>
                      {t('adhkar.reset')}
                    </Text>
                  </TouchableOpacity>
                )}

                <View style={styles.quickAddContainer}>
                  <TouchableOpacity
                    style={styles.quickAddButton}
                    onPress={() => handleQuickAdd(33)}
                  >
                    <Text style={styles.quickAddText}>+33</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.quickAddButton}
                    onPress={() => handleQuickAdd(34)}
                  >
                    <Text style={styles.quickAddText}>+34</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.quickAddButton}
                    onPress={() => handleQuickAdd(100)}
                  >
                    <Text style={styles.quickAddText}>+100</Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          </>
        )}
      </ScrollView>
    </View >
  );
});

const createStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: SPACING.l,
      gap: SPACING.l,
      paddingBottom: SPACING.xxl,
    },
    header: {
      gap: SPACING.xs,
    },
    backButton: {
      alignSelf: 'flex-start',
      padding: SPACING.s,
    },
    dhikrInfo: {
      gap: SPACING.xs / 2,
    },
    dhikrName: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.text.primary,
    },
    dhikrArabic: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.secondary,
    },
    heading: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.text.primary,
    },
    description: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.secondary,
      opacity: 0.9,
      lineHeight: TYPOGRAPHY.sizes.l * 1.4,
    },
    dhikrTypesContainer: {
      gap: SPACING.m,
    },
    dhikrTypeCard: {
      backgroundColor: COLORS.surface,
      borderRadius: SPACING.l,
      padding: SPACING.l,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    dhikrTypeContent: {
      flex: 1,
      gap: SPACING.xs / 2,
    },
    dhikrTypeName: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    dhikrTypeArabic: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.secondary,
    },
    dhikrTypeTranslation: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
      opacity: 0.7,
    },
    countdownContainer: {
      borderRadius: SPACING.l,
      shadowColor: COLORS.secondary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    countdownCard: {
      borderRadius: SPACING.l,
      padding: SPACING.xl * 1.5,
      alignItems: 'center',
      gap: SPACING.l,
    },
    countdownLabel: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: '#FFFFFF',
      textTransform: 'uppercase',
      letterSpacing: 1.5,
    },
    countdownTime: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: 72,
      color: '#FFFFFF',
      letterSpacing: 2,
    },
    roundSizeContainer: {
      width: '100%',
      gap: SPACING.s,
    },
    roundSizeLabel: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: 'rgba(255, 255, 255, 0.9)',
      textAlign: 'center',
    },
    roundSizeButtons: {
      flexDirection: 'row',
      gap: SPACING.m,
      justifyContent: 'center',
    },
    roundSizeButton: {
      paddingHorizontal: SPACING.xl,
      paddingVertical: SPACING.m,
      borderRadius: SPACING.xl,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      minWidth: 80,
      alignItems: 'center',
    },
    roundSizeButtonActive: {
      backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    roundSizeButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: 'rgba(255, 255, 255, 0.7)',
    },
    roundSizeButtonTextActive: {
      color: '#FFFFFF',
    },
    roundContainer: {
      alignItems: 'center',
      gap: SPACING.xs,
    },
    roundLabel: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: 'rgba(255, 255, 255, 0.9)',
    },
    roundCount: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.accent,
    },
    vibrationButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.s,
      paddingHorizontal: SPACING.m,
      paddingVertical: SPACING.s,
      borderRadius: SPACING.xl,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    vibrationButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.s,
    },
    countdownActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.l,
      marginTop: SPACING.s,
    },
    actionButton: {
      width: 56,
      height: 56,
      borderRadius: SPACING.xl,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    incrementButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    resetButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.xs,
      marginTop: SPACING.m,
      paddingHorizontal: SPACING.m,
      paddingVertical: SPACING.s,
      borderRadius: SPACING.m,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    resetButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.s,
      color: '#FFFFFF',
    },
    quickAddContainer: {
      flexDirection: 'row',
      gap: SPACING.m,
      marginTop: SPACING.m,
    },
    quickAddButton: {
      flex: 1,
      paddingVertical: SPACING.m,
      paddingHorizontal: SPACING.l,
      borderRadius: SPACING.m,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      alignItems: 'center',
    },
    quickAddText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: '#FFFFFF',
    },
  });
};

DhikrScreen.displayName = 'DhikrScreen';

export default DhikrScreen;
