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

const ZAKAT_RATE = 0.025; // %2.5
const NISAB_GOLD = 85; // gram altın (yaklaşık)
const NISAB_SILVER = 595; // gram gümüş (yaklaşık)

const ZakatCalculatorScreen = memo(() => {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const [totalWealth, setTotalWealth] = useState('');
  const [goldPrice, setGoldPrice] = useState('');

  const nisabAmount = useMemo(() => {
    if (!goldPrice) return null;
    const price = parseFloat(goldPrice);
    if (isNaN(price) || price <= 0) return null;
    return NISAB_GOLD * price;
  }, [goldPrice]);

  const zakatAmount = useMemo(() => {
    const wealth = parseFloat(totalWealth);
    if (isNaN(wealth) || wealth <= 0) return null;
    
    if (nisabAmount && wealth < nisabAmount) {
      return { amount: 0, eligible: false };
    }
    
    return {
      amount: wealth * ZAKAT_RATE,
      eligible: true,
    };
  }, [totalWealth, nisabAmount]);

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
            {t('tools.zakatCalculator.info', {
              defaultValue: 'Zekat, nisab miktarını aşan malın %2.5\'idir. Nisab miktarı yaklaşık 85 gram altın değeridir.',
            })}
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.label}>
            {t('tools.zakatCalculator.goldPrice', { defaultValue: 'Altın Fiyatı (TL/gram)' })}
          </Text>
          <TextInput
            style={styles.input}
            value={goldPrice}
            onChangeText={setGoldPrice}
            placeholder="2000"
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
          {nisabAmount && (
            <Text style={styles.hint}>
              {t('tools.zakatCalculator.nisab', { defaultValue: 'Nisab Miktarı' })}: {nisabAmount.toFixed(2)} TL
            </Text>
          )}
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.label}>
            {t('tools.zakatCalculator.totalWealth', { defaultValue: 'Toplam Mal Varlığı (TL)' })}
          </Text>
          <TextInput
            style={styles.input}
            value={totalWealth}
            onChangeText={setTotalWealth}
            placeholder="100000"
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {zakatAmount && (
          <View style={styles.resultCard}>
            {!zakatAmount.eligible ? (
              <>
                <Ionicons name="alert-circle" size={32} color="#F59E0B" />
                <Text style={styles.resultTitle}>
                  {t('tools.zakatCalculator.notEligible', { defaultValue: 'Zekat Vermeniz Gerekmiyor' })}
                </Text>
                <Text style={styles.resultDescription}>
                  {t('tools.zakatCalculator.notEligibleReason', {
                    defaultValue: 'Mal varlığınız nisab miktarının altında.',
                  })}
                </Text>
              </>
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={32} color={theme.colors.primary} />
                <Text style={styles.resultTitle}>
                  {t('tools.zakatCalculator.amount', { defaultValue: 'Zekat Miktarı' })}
                </Text>
                <Text style={styles.resultAmount}>
                  {zakatAmount.amount.toFixed(2)} TL
                </Text>
                <Text style={styles.resultDescription}>
                  {t('tools.zakatCalculator.description', {
                    defaultValue: 'Toplam mal varlığınızın %2.5\'i kadar zekat vermeniz gerekir.',
                  })}
                </Text>
              </>
            )}
          </View>
        )}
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
    inputCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
      ...theme.shadows,
    },
    label: {
      fontFamily: theme.typography.fontFamilySemiBold,
      fontSize: theme.typography.sizes.md,
      color: '#111827',
    },
    input: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.lg,
      color: '#111827',
      borderWidth: 1,
      borderColor: '#E5E7EB',
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      marginTop: theme.spacing.xs,
    },
    hint: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.primary,
      marginTop: theme.spacing.xs,
    },
    resultCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: theme.radii.lg,
      padding: theme.spacing.xl,
      alignItems: 'center',
      gap: theme.spacing.md,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      ...theme.shadows,
    },
    resultTitle: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.lg,
      color: '#111827',
    },
    resultAmount: {
      fontFamily: theme.typography.fontFamilyBold,
      fontSize: theme.typography.sizes.xxl,
      color: theme.colors.primary,
    },
    resultDescription: {
      fontFamily: theme.typography.fontFamilyMedium,
      fontSize: theme.typography.sizes.sm,
      color: '#374151',
      textAlign: 'center',
      lineHeight: theme.typography.sizes.sm * 1.5,
    },
  });

ZakatCalculatorScreen.displayName = 'ZakatCalculatorScreen';

export default ZakatCalculatorScreen;

