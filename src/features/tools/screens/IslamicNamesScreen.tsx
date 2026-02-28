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

import { useAppTheme } from '../../../app/theme/useAppTheme';
import type { AppTheme } from '../../../app/theme/theme';

type IslamicName = {
  name: string;
  meaning: string;
  gender: 'male' | 'female' | 'both';
};

const ISLAMIC_NAMES: IslamicName[] = [
  { name: 'Muhammed', meaning: 'Övülen, methedilen', gender: 'male' },
  { name: 'Ahmed', meaning: 'Çok övülen', gender: 'male' },
  { name: 'Ali', meaning: 'Yüce, yüksek', gender: 'male' },
  { name: 'Hasan', meaning: 'Güzel, iyi', gender: 'male' },
  { name: 'Hüseyin', meaning: 'Küçük güzel', gender: 'male' },
  { name: 'Ömer', meaning: 'Uzun ömürlü', gender: 'male' },
  { name: 'Osman', meaning: 'Yılan yavrusu', gender: 'male' },
  { name: 'Fatma', meaning: 'Sütten kesilen', gender: 'female' },
  { name: 'Ayşe', meaning: 'Yaşayan, hayat dolu', gender: 'female' },
  { name: 'Hatice', meaning: 'Erken doğan', gender: 'female' },
  { name: 'Zeynep', meaning: 'Güzel ağaç', gender: 'female' },
  { name: 'Meryem', meaning: 'Hizmetçi', gender: 'female' },
  { name: 'Yusuf', meaning: 'Allah artırır', gender: 'male' },
  { name: 'İbrahim', meaning: 'Baba', gender: 'male' },
  { name: 'İsmail', meaning: 'Allah işitir', gender: 'male' },
  { name: 'İsa', meaning: 'Kurtarıcı', gender: 'male' },
  { name: 'Musa', meaning: 'Sudan çıkarılan', gender: 'male' },
  { name: 'Davud', meaning: 'Sevilen', gender: 'male' },
  { name: 'Süleyman', meaning: 'Barış', gender: 'male' },
  { name: 'Nuh', meaning: 'Huzur', gender: 'male' },
  { name: 'Adem', meaning: 'Toprak', gender: 'male' },
  { name: 'Havva', meaning: 'Hayat', gender: 'female' },
  { name: 'Nisa', meaning: 'Kadın', gender: 'female' },
  { name: 'Rahime', meaning: 'Merhametli', gender: 'female' },
  { name: 'Rahman', meaning: 'Çok merhametli', gender: 'male' },
  { name: 'Rahim', meaning: 'Merhametli', gender: 'male' },
  { name: 'Abdullah', meaning: 'Allah\'ın kulu', gender: 'male' },
  { name: 'Abdurrahman', meaning: 'Rahman\'ın kulu', gender: 'male' },
  { name: 'Abdurrahim', meaning: 'Rahim\'in kulu', gender: 'male' },
  { name: 'Halil', meaning: 'Dost', gender: 'male' },
  { name: 'Halilullah', meaning: 'Allah\'ın dostu', gender: 'male' },
];

const IslamicNamesScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<'all' | 'male' | 'female'>('all');

  const filteredNames = useMemo(() => {
    return ISLAMIC_NAMES.filter((name) => {
      const matchesSearch = name.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           name.meaning.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGender = selectedGender === 'all' || 
                           name.gender === selectedGender || 
                           name.gender === 'both';
      return matchesSearch && matchesGender;
    });
  }, [searchQuery, selectedGender]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchCard}>
          <Ionicons name="search" size={20} color={theme.colors.primary} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t('tools.islamicNames.searchPlaceholder', { defaultValue: 'İsim veya anlam ara...' })}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, selectedGender === 'all' && styles.filterButtonActive]}
            onPress={() => setSelectedGender('all')}
          >
            <Text style={[styles.filterText, selectedGender === 'all' && styles.filterTextActive]}>
              {t('tools.islamicNames.all', { defaultValue: 'Tümü' })}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedGender === 'male' && styles.filterButtonActive]}
            onPress={() => setSelectedGender('male')}
          >
            <Text style={[styles.filterText, selectedGender === 'male' && styles.filterTextActive]}>
              {t('tools.islamicNames.male', { defaultValue: 'Erkek' })}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedGender === 'female' && styles.filterButtonActive]}
            onPress={() => setSelectedGender('female')}
          >
            <Text style={[styles.filterText, selectedGender === 'female' && styles.filterTextActive]}>
              {t('tools.islamicNames.female', { defaultValue: 'Kız' })}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.resultCount}>
          {filteredNames.length} {t('tools.islamicNames.found', { defaultValue: 'isim bulundu' })}
        </Text>

        {filteredNames.map((name, index) => (
          <View key={index} style={styles.nameCard}>
            <View style={styles.nameHeader}>
              <Text style={styles.nameText}>{name.name}</Text>
              <View style={[styles.genderBadge, name.gender === 'male' ? styles.maleBadge : styles.femaleBadge]}>
                <Ionicons
                  name={name.gender === 'male' ? 'male' : name.gender === 'female' ? 'female' : 'people'}
                  size={16}
                  color="#FFFFFF"
                />
              </View>
            </View>
            <Text style={styles.meaningText}>{name.meaning}</Text>
          </View>
        ))}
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
    searchCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      ...theme.shadows,
    },
    searchInput: {
      flex: 1,
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.md,
      color: '#111827',
    },
    filterContainer: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    filterButton: {
      flex: 1,
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.md,
      padding: theme.spacing.sm,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#E5E7EB',
    },
    filterButtonActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    filterText: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: '#6B7280',
    },
    filterTextActive: {
      color: '#FFFFFF',
    },
    resultCount: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.sm,
      color: '#6B7280',
    },
    nameCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
      ...theme.shadows,
    },
    nameHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    nameText: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#111827',
    },
    genderBadge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    maleBadge: {
      backgroundColor: '#3B82F6',
    },
    femaleBadge: {
      backgroundColor: '#EC4899',
    },
    meaningText: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: '#374151',
      marginTop: theme.spacing.xs / 2,
    },
  });

IslamicNamesScreen.displayName = 'IslamicNamesScreen';

export default IslamicNamesScreen;

