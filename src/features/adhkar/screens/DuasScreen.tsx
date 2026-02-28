import { memo, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, TYPOGRAPHY, SPACING } from '../../../core/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { DUAS, getDailyDuas, getPrayerDuas, type Dua, type DuaCategory } from '../data/duas';

const DuasScreen = memo(() => {
  const styles = useMemo(() => createStyles(), []);
  const { t } = useTranslation();

  const [selectedCategory, setSelectedCategory] = useState<DuaCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDua, setSelectedDua] = useState<Dua | null>(null);

  const dailyDuas = getDailyDuas();
  const prayerDuas = getPrayerDuas();

  const filteredDuas = useMemo(() => {
    let filtered: Dua[] = [];

    if (selectedCategory === 'all') {
      filtered = DUAS;
    } else if (selectedCategory === 'daily') {
      filtered = dailyDuas;
    } else if (selectedCategory === 'prayer') {
      filtered = prayerDuas;
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (dua) =>
          dua.name.toLowerCase().includes(query) ||
          dua.arabic.includes(query) ||
          dua.turkishTranslation.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery, dailyDuas, prayerDuas]);

  const handleDuaPress = (dua: Dua) => {
    setSelectedDua(dua);
  };

  return (
    <LinearGradient
      colors={COLORS.gradients.primary as any}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('adhkar.duas')}</Text>
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedCategory === 'all' && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedCategory('all')}
            >
              <Ionicons
                name="grid"
                size={18}
                color={selectedCategory === 'all' ? '#FFFFFF' : COLORS.text.secondary}
              />
              <Text
                style={[
                  styles.filterButtonText,
                  selectedCategory === 'all' && styles.filterButtonTextActive,
                ]}
              >
                {t('duas.all', { defaultValue: 'Tümü' })}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedCategory === 'prayer' && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedCategory('prayer')}
            >
              <Ionicons
                name="book"
                size={18}
                color={selectedCategory === 'prayer' ? '#FFFFFF' : COLORS.text.secondary}
              />
              <Text
                style={[
                  styles.filterButtonText,
                  selectedCategory === 'prayer' && styles.filterButtonTextActive,
                ]}
              >
                {t('duas.prayerSurahs', { defaultValue: 'Namaz Sureleri' })}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedCategory === 'daily' && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedCategory('daily')}
            >
              <Ionicons
                name="sunny"
                size={18}
                color={selectedCategory === 'daily' ? '#FFFFFF' : COLORS.text.secondary}
              />
              <Text
                style={[
                  styles.filterButtonText,
                  selectedCategory === 'daily' && styles.filterButtonTextActive,
                ]}
              >
                {t('duas.morning', { defaultValue: 'Sabah' })}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={COLORS.text.secondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={t('duas.searchPlaceholder', { defaultValue: 'Dua ara...' })}
              placeholderTextColor={COLORS.text.secondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <Text style={styles.resultCount}>
            {t('duas.found', { count: filteredDuas.length, defaultValue: '{{count}} dua bulundu' })}
          </Text>

          <View style={styles.listContainer}>
            {filteredDuas.map((dua) => (
              <TouchableOpacity
                key={dua.id}
                style={styles.duaCard}
                onPress={() => handleDuaPress(dua)}
              >
                <View style={styles.duaContent}>
                  <Text style={styles.duaName}>{dua.name}</Text>
                  <View style={styles.duaCategoryTag}>
                    <Ionicons name="book" size={12} color={COLORS.secondary} />
                    <Text style={styles.duaCategoryText}>
                      {dua.category === 'prayer'
                        ? t('duas.prayerSurahs', { defaultValue: 'Namaz Sureleri' })
                        : t('duas.daily', { defaultValue: 'Günlük Dualar' })}
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <Modal
          visible={selectedDua !== null}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedDua(null)}
        >
          <Pressable style={styles.modalOverlay} onPress={() => setSelectedDua(null)}>
            <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
              {selectedDua && (
                <>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{selectedDua.name}</Text>
                    <TouchableOpacity onPress={() => setSelectedDua(null)}>
                      <Ionicons name="close" size={24} color={COLORS.text.primary} />
                    </TouchableOpacity>
                  </View>

                  <ScrollView style={styles.modalBody}>
                    <View style={styles.arabicContainer}>
                      <Text style={styles.arabicText}>{selectedDua.arabic}</Text>
                    </View>

                    <View style={styles.translationSection}>
                      <Text style={styles.translationLabel}>
                        {t('adhkar.turkishPronunciation')}
                      </Text>
                      <Text style={styles.translationText}>
                        {selectedDua.turkishPronunciation}
                      </Text>
                    </View>

                    <View style={styles.translationSection}>
                      <Text style={styles.translationLabel}>
                        {t('adhkar.turkishTranslation')}
                      </Text>
                      <Text style={styles.translationText}>
                        {selectedDua.turkishTranslation}
                      </Text>
                    </View>
                  </ScrollView>
                </>
              )}
            </Pressable>
          </Pressable>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
});

const createStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    header: {
      paddingVertical: SPACING.m,
      paddingHorizontal: SPACING.l,
      alignItems: 'center',
    },
    headerTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.primary,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: SPACING.l,
      gap: SPACING.m,
    },
    filterContainer: {
      flexDirection: 'row',
      gap: SPACING.s,
    },
    filterButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: SPACING.xs,
      paddingVertical: SPACING.s,
      paddingHorizontal: SPACING.m,
      borderRadius: SPACING.xl,
      backgroundColor: COLORS.surface,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
    },
    filterButtonActive: {
      backgroundColor: COLORS.secondary,
      borderColor: COLORS.secondary,
    },
    filterButtonText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
    },
    filterButtonTextActive: {
      color: '#FFFFFF',
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.surface,
      borderRadius: SPACING.m,
      paddingHorizontal: SPACING.m,
      paddingVertical: SPACING.s,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
    },
    searchIcon: {
      marginRight: SPACING.s,
      opacity: 0.5,
    },
    searchInput: {
      flex: 1,
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.primary,
    },
    resultCount: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
      opacity: 0.7,
    },
    listContainer: {
      gap: SPACING.s,
    },
    duaCard: {
      backgroundColor: COLORS.surface,
      borderRadius: SPACING.l,
      padding: SPACING.l,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: SPACING.s,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    duaContent: {
      flex: 1,
      gap: SPACING.xs,
    },
    duaName: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.primary,
    },
    duaCategoryTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.xs / 2,
      alignSelf: 'flex-start',
      backgroundColor: `${COLORS.secondary}15`,
      paddingHorizontal: SPACING.s,
      paddingVertical: 2,
      borderRadius: SPACING.xl,
    },
    duaCategoryText: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.xs,
      color: COLORS.secondary,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: COLORS.surface,
      borderTopLeftRadius: SPACING.l,
      borderTopRightRadius: SPACING.l,
      maxHeight: '85%',
      paddingBottom: SPACING.xl,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: SPACING.l,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    modalTitle: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.primary,
    },
    modalBody: {
      padding: SPACING.l,
    },
    arabicContainer: {
      backgroundColor: `${COLORS.secondary}08`,
      borderRadius: SPACING.m,
      padding: SPACING.l,
      marginBottom: SPACING.l,
    },
    arabicText: {
      fontFamily: TYPOGRAPHY.fontFamily.semiBold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.text.primary,
      textAlign: 'right',
      lineHeight: TYPOGRAPHY.sizes.xxl * 1.8,
    },
    translationSection: {
      marginBottom: SPACING.l,
      gap: SPACING.s,
    },
    translationLabel: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.s,
      color: COLORS.text.secondary,
      opacity: 0.8,
      textTransform: 'uppercase',
    },
    translationText: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.primary,
      lineHeight: TYPOGRAPHY.sizes.m * 1.5,
    },
  });

DuasScreen.displayName = 'DuasScreen';

export default DuasScreen;
