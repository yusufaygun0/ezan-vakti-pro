import { memo, useMemo, useState, useCallback, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useSettingsStore, type PreferredMadhab } from '../store/useSettingsStore';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../core/theme';
import { ensureAdhanLoaded, playAdhanAsync, stopAdhanAsync } from '../../../core/audio/adhanPlayer';

type MadhabOption = {
  id: PreferredMadhab;
  labelKey: string;
  descriptionKey?: string;
};

const AVAILABLE_MADHABS: MadhabOption[] = [
  { id: 'Shafi', labelKey: 'madhabs.Shafi' },
  { id: 'Hanafi', labelKey: 'madhabs.Hanafi' },
  { id: 'Maliki', labelKey: 'madhabs.Maliki', descriptionKey: 'madhabsDescriptions.Maliki' },
  { id: 'Hanbali', labelKey: 'madhabs.Hanbali', descriptionKey: 'madhabsDescriptions.Hanbali' },
];

const SettingsScreen = memo(() => {
  const styles = useMemo(() => createStyles(), []);
  const { t } = useTranslation();

  const calculationMethod = useSettingsStore((state) => state.calculationMethod);
  const preferredMadhab = useSettingsStore((state) => state.preferredMadhab);
  const selectMadhab = useSettingsStore((state) => state.selectMadhab);
  const playAdhan = useSettingsStore((state) => state.playAdhan);
  const setPlayAdhan = useSettingsStore((state) => state.setPlayAdhan);
  const location = useSettingsStore((state) => state.location);
  const locationName = useSettingsStore((state) => state.locationName);
  const themeMode = useSettingsStore((state) => state.themeMode);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);

  const [madhabModalVisible, setMadhabModalVisible] = useState(false);
  const [isPlayingAdhan, setIsPlayingAdhan] = useState(false);
  const [isAdhanPlaying, setIsAdhanPlaying] = useState(false);
  const [localAdhanFile, setLocalAdhanFile] = useState<number | null>(null);

  // Yerel ses dosyasını yükle
  useEffect(() => {
    try {
      const mp3 = require('../../../assets/audio/adhan.mp3');
      setLocalAdhanFile(mp3);
    } catch {
      try {
        const wav = require('../../../assets/audio/adhan.wav');
        setLocalAdhanFile(wav);
      } catch {
        setLocalAdhanFile(null);
      }
    }
  }, []);

  const handlePlayAdhan = useCallback(async () => {
    if (isPlayingAdhan || isAdhanPlaying) return;

    setIsPlayingAdhan(true);

    try {
      if (localAdhanFile === null) {
        // Dosya yüklenmemişse tekrar dene
        let file: number | null = null;
        try {
          file = require('../../../assets/audio/adhan.mp3');
        } catch {
          try {
            file = require('../../../assets/audio/adhan.wav');
          } catch {
            throw new Error('Ezan dosyası bulunamadı. Lütfen assets/audio/adhan.mp3 veya adhan.wav dosyasının mevcut olduğundan emin olun.');
          }
        }

        if (file) {
          setLocalAdhanFile(file);
          await ensureAdhanLoaded(file);
        } else {
          throw new Error('Ezan dosyası yüklenemedi');
        }
      } else {
        await ensureAdhanLoaded(localAdhanFile);
      }

      await playAdhanAsync();

      setIsAdhanPlaying(true);
      setIsPlayingAdhan(false);

      // 60 saniye sonra otomatik dur
      setTimeout(() => {
        setIsAdhanPlaying(false);
      }, 60000);
    } catch (error) {
      console.error('[Settings] Play error:', error);
      Alert.alert(
        'Hata',
        error instanceof Error ? error.message : 'Ezan çalınamadı'
      );
      setIsPlayingAdhan(false);
    }
  }, [isPlayingAdhan, isAdhanPlaying, localAdhanFile]);

  const calculationMethodLabel = t(`calculationMethods.${calculationMethod}`);
  const madhabLabel = t(`madhabs.${preferredMadhab}`);
  const locationLabel =
    locationName ??
    `${location.latitude.toFixed(2)}°, ${location.longitude.toFixed(2)}°`;

  const handleMadhabSelect = (selectedMadhab: PreferredMadhab) => {
    selectMadhab(selectedMadhab);
    setMadhabModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('settings.heading')}</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          {t('settings.subtitle', { defaultValue: 'Uygulama ayarlarınızı yönetin' })}
        </Text>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: `${COLORS.primary}20` }]}>
              <Ionicons name="notifications" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.sectionHeaderText}>
              <Text style={styles.sectionTitle}>
                {t('settings.sections.notifications')}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {t('settings.notifications.subtitle', {
                  defaultValue: 'Ezan vakitleri için bildirimleri yönetin',
                })}
              </Text>
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingCardHeader}>
              <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
              <Text style={styles.settingCardTitle}>
                {t('settings.notifications.adhanNotifications', { defaultValue: 'Ezan Bildirimleri' })}
              </Text>
            </View>
            <Text style={styles.settingCardSubtitle}>
              {playAdhan
                ? t('settings.notifications.active', { defaultValue: 'Ezan vakitlerinde otomatik ezan okunacak' })
                : t('settings.notifications.inactive', { defaultValue: 'Ezan vakitlerinde ezan okunmayacak' })}
            </Text>
            <Switch
              value={playAdhan}
              onValueChange={setPlayAdhan}
              trackColor={{ false: '#E5E7EB', true: COLORS.primary }}
              thumbColor="#FFFFFF"
              style={styles.switch}
            />
            {playAdhan && (
              <View style={styles.activeBanner}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                <Text style={styles.activeBannerText}>
                  {t('settings.notifications.activeMessage', {
                    defaultValue: 'Ezan vakitlerinde otomatik olarak ezan okunacak ve bildirim gönderilecek.',
                  })}
                </Text>
              </View>
            )}

            {!isAdhanPlaying ? (
              <TouchableOpacity
                style={styles.playButton}
                onPress={handlePlayAdhan}
                disabled={isPlayingAdhan}
              >
                <Ionicons
                  name={isPlayingAdhan ? "hourglass" : "play-circle"}
                  size={24}
                  color={isPlayingAdhan ? "#9CA3AF" : COLORS.primary}
                />
                <Text style={[styles.playButtonText, isPlayingAdhan && styles.playButtonTextDisabled]}>
                  {isPlayingAdhan
                    ? t('settings.notifications.playing', { defaultValue: 'Çalıyor...' })
                    : t('settings.notifications.listenAdhan', { defaultValue: 'Ezanı Dinle' })
                  }
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.stopButton}
                onPress={async () => {
                  try {
                    await stopAdhanAsync();
                    setIsAdhanPlaying(false);
                    setIsPlayingAdhan(false);
                  } catch (error) {
                    console.warn('[Settings] failed to stop adhan', error);
                    setIsAdhanPlaying(false);
                    setIsPlayingAdhan(false);
                  }
                }}
              >
                <Ionicons
                  name="stop-circle"
                  size={24}
                  color="#DC2626"
                />
                <Text style={styles.stopButtonText}>
                  {t('settings.notifications.stopAdhan', { defaultValue: 'Durdur' })}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: '#3B82F620' }]}>
              <Ionicons name="location" size={20} color="#3B82F6" />
            </View>
            <View style={styles.sectionHeaderText}>
              <Text style={styles.sectionTitle}>
                {t('settings.sections.location', { defaultValue: 'Konum' })}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {t('settings.location.subtitle', {
                  defaultValue: 'Namaz vakitleri için konum ayarlarını yönetin',
                })}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.settingCard}>
            <View style={styles.settingCardHeader}>
              <Ionicons name="location-outline" size={20} color={COLORS.primary} />
              <Text style={styles.settingCardTitle}>
                {t('settings.location.gpsLocation', { defaultValue: 'GPS Konumu Kullanılıyor' })}
              </Text>
            </View>
            <Text style={styles.settingCardSubtitle}>{locationLabel}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} style={styles.chevron} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard}>
            <View style={styles.settingCardHeader}>
              <Ionicons name="map-outline" size={20} color="#3B82F6" />
              <Text style={styles.settingCardTitle}>
                {t('settings.location.selectCity', { defaultValue: 'Şehir Seç' })}
              </Text>
            </View>
            <Text style={styles.settingCardSubtitle}>
              {t('settings.location.selectCityDescription', {
                defaultValue: 'Manuel olarak şehir seçin',
              })}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} style={styles.chevron} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: '#A855F720' }]}>
              <Ionicons name="time" size={20} color="#A855F7" />
            </View>
            <View style={styles.sectionHeaderText}>
              <Text style={styles.sectionTitle}>
                {t('settings.sections.timeSettings', { defaultValue: 'Vakit Ayarları' })}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {t('settings.timeSettings.subtitle', {
                  defaultValue: 'Namaz vakitleri hesaplama yöntemini seçin',
                })}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.settingCard}
            onPress={() => setMadhabModalVisible(true)}
          >
            <View style={styles.settingCardHeader}>
              <Ionicons name="calculator-outline" size={20} color={COLORS.primary} />
              <Text style={styles.settingCardTitle}>
                {t('settings.fields.calculationMethod')}
              </Text>
            </View>
            <Text style={styles.settingCardSubtitle}>{calculationMethodLabel}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} style={styles.chevron} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingCard}
            onPress={() => setMadhabModalVisible(true)}
          >
            <View style={styles.settingCardHeader}>
              <Ionicons name="book-outline" size={20} color={COLORS.primary} />
              <Text style={styles.settingCardTitle}>
                {t('settings.fields.madhab')}
              </Text>
            </View>
            <Text style={styles.settingCardSubtitle}>{madhabLabel}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} style={styles.chevron} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: `${COLORS.primary}20` }]}>
              <Ionicons name="color-palette-outline" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.sectionHeaderText}>
              <Text style={styles.sectionTitle}>
                {t('settings.sections.appearance')}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {t('settings.theme.subtitle')}
              </Text>
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingCardHeader}>
              <Ionicons name="moon-outline" size={20} color={COLORS.primary} />
              <Text style={styles.settingCardTitle}>
                {t('settings.theme.title')}
              </Text>
            </View>

            <View style={styles.themeOptions}>
              <TouchableOpacity
                style={[
                  styles.themeOption,
                  themeMode === 'light' && styles.themeOptionSelected,
                ]}
                onPress={() => setThemeMode('light')}
              >
                <View style={styles.themeOptionContent}>
                  <Ionicons
                    name={themeMode === 'light' ? 'sunny' : 'sunny-outline'}
                    size={24}
                    color={themeMode === 'light' ? COLORS.primary : COLORS.text.secondary}
                  />
                  <View style={styles.themeOptionText}>
                    <Text style={[
                      styles.themeOptionTitle,
                      themeMode === 'light' && styles.themeOptionTitleSelected,
                    ]}>
                      {t('settings.theme.light')}
                    </Text>
                    <Text style={styles.themeOptionDescription}>
                      {t('settings.theme.lightDescription')}
                    </Text>
                  </View>
                </View>
                {themeMode === 'light' && (
                  <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.themeOption,
                  themeMode === 'dark' && styles.themeOptionSelected,
                ]}
                onPress={() => setThemeMode('dark')}
              >
                <View style={styles.themeOptionContent}>
                  <Ionicons
                    name={themeMode === 'dark' ? 'moon' : 'moon-outline'}
                    size={24}
                    color={themeMode === 'dark' ? COLORS.primary : COLORS.text.secondary}
                  />
                  <View style={styles.themeOptionText}>
                    <Text style={[
                      styles.themeOptionTitle,
                      themeMode === 'dark' && styles.themeOptionTitleSelected,
                    ]}>
                      {t('settings.theme.dark')}
                    </Text>
                    <Text style={styles.themeOptionDescription}>
                      {t('settings.theme.darkDescription')}
                    </Text>
                  </View>
                </View>
                {themeMode === 'dark' && (
                  <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.themeOption,
                  themeMode === 'system' && styles.themeOptionSelected,
                ]}
                onPress={() => setThemeMode('system')}
              >
                <View style={styles.themeOptionContent}>
                  <Ionicons
                    name={themeMode === 'system' ? 'phone-portrait' : 'phone-portrait-outline'}
                    size={24}
                    color={themeMode === 'system' ? COLORS.primary : COLORS.text.secondary}
                  />
                  <View style={styles.themeOptionText}>
                    <Text style={[
                      styles.themeOptionTitle,
                      themeMode === 'system' && styles.themeOptionTitleSelected,
                    ]}>
                      {t('settings.theme.system')}
                    </Text>
                    <Text style={styles.themeOptionDescription}>
                      {t('settings.theme.systemDescription')}
                    </Text>
                  </View>
                </View>
                {themeMode === 'system' && (
                  <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={madhabModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMadhabModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setMadhabModalVisible(false)}
        >
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('settings.fields.madhab')}</Text>
              <TouchableOpacity onPress={() => setMadhabModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.text.primary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {AVAILABLE_MADHABS.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.modalOption,
                    preferredMadhab === option.id && styles.modalOptionSelected,
                  ]}
                  onPress={() => handleMadhabSelect(option.id)}
                >
                  <View style={styles.modalOptionTextContainer}>
                    <Text
                      style={[
                        styles.modalOptionText,
                        preferredMadhab === option.id && styles.modalOptionTextSelected,
                      ]}
                    >
                      {t(option.labelKey)}
                    </Text>
                    {option.descriptionKey ? (
                      <Text style={styles.modalOptionDescription}>
                        {t(option.descriptionKey)}
                      </Text>
                    ) : null}
                  </View>
                  {preferredMadhab === option.id && (
                    <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
});

const createStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    header: {
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.m,
      paddingHorizontal: SPACING.l,
      alignItems: 'center',
    },
    headerTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: '#FFFFFF',
    },
    scrollView: {
      flex: 1,
    },
    content: {
      padding: SPACING.l,
      gap: SPACING.l,
    },
    subtitle: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
      opacity: 0.7,
      marginBottom: SPACING.s,
    },
    section: {
      gap: SPACING.m,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.m,
      marginBottom: SPACING.xs,
    },
    sectionIcon: {
      width: 40,
      height: 40,
      borderRadius: SPACING.m,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sectionHeaderText: {
      flex: 1,
      gap: 2,
    },
    sectionTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    sectionSubtitle: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
      opacity: 0.7,
    },
    settingCard: {
      backgroundColor: COLORS.surface,
      borderRadius: SPACING.l,
      padding: SPACING.l,
      gap: SPACING.s,
      marginBottom: SPACING.m,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    settingCardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.s,
    },
    settingCardTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    settingCardSubtitle: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
      opacity: 0.7,
    },
    switch: {
      alignSelf: 'flex-end',
      marginTop: SPACING.xs,
    },
    chevron: {
      position: 'absolute',
      right: SPACING.m,
      top: SPACING.m + 2,
    },
    activeBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.s,
      backgroundColor: '#D1FAE5',
      padding: SPACING.m,
      borderRadius: SPACING.m,
      marginTop: SPACING.s,
    },
    activeBannerText: {
      flex: 1,
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: '#1F2937',
    },
    playButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: SPACING.s,
      backgroundColor: '#F0FDF4',
      padding: SPACING.m,
      borderRadius: SPACING.m,
      marginTop: SPACING.m,
      borderWidth: 2,
      borderColor: COLORS.primary,
    },
    playButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.primary,
    },
    playButtonTextDisabled: {
      color: '#9CA3AF',
    },
    stopButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: SPACING.s,
      backgroundColor: '#FEF2F2',
      padding: SPACING.m,
      borderRadius: SPACING.m,
      marginTop: SPACING.m,
      borderWidth: 2,
      borderColor: '#DC2626',
    },
    stopButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: '#DC2626',
    },
    themeOptions: {
      gap: SPACING.m,
      marginTop: SPACING.m,
    },
    themeOption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: SPACING.m,
      borderRadius: SPACING.m,
      backgroundColor: COLORS.background,
      borderWidth: 2,
      borderColor: COLORS.surface,
    },
    themeOptionSelected: {
      borderColor: COLORS.primary,
      backgroundColor: `${COLORS.primary}10`,
    },
    themeOptionContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.m,
      flex: 1,
    },
    themeOptionText: {
      flex: 1,
      gap: 2,
    },
    themeOptionTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.primary,
      opacity: 0.7,
    },
    themeOptionTitleSelected: {
      color: COLORS.primary,
      opacity: 1,
    },
    themeOptionDescription: {
      fontFamily: TYPOGRAPHY.fontFamily.regular,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
      opacity: 0.6,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: COLORS.surface,
      borderTopLeftRadius: SPACING.l,
      borderTopRightRadius: SPACING.l,
      maxHeight: '50%',
      paddingBottom: SPACING.xl,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: SPACING.l,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: COLORS.text.secondary,
    },
    modalTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.primary,
    },
    modalBody: {
      padding: SPACING.m,
    },
    modalOption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: SPACING.l,
      borderRadius: SPACING.m,
      marginBottom: SPACING.xs,
      gap: SPACING.m,
    },
    modalOptionSelected: {
      backgroundColor: `${COLORS.primary}15`,
    },
    modalOptionTextContainer: {
      flex: 1,
      gap: 2,
    },
    modalOptionText: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.primary,
    },
    modalOptionDescription: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
      opacity: 0.7,
      lineHeight: TYPOGRAPHY.sizes.s * 1.4,
    },
    modalOptionTextSelected: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      color: COLORS.primary,
    },
  });

SettingsScreen.displayName = 'SettingsScreen';

export default SettingsScreen;

