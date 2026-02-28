import { memo, useEffect, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Magnetometer } from 'expo-sensors';
import { Coordinates as AdhanCoordinates } from 'adhan';

import { useSettingsStore } from '../../settings/store/useSettingsStore';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../core/theme';
import { LinearGradient } from 'expo-linear-gradient';

// Qibla calculation function
const calculateQibla = (coordinates: AdhanCoordinates): number => {
  const makkah = new AdhanCoordinates(21.4225241, 39.8261818);
  const term1 = Math.sin(
    ((makkah.longitude - coordinates.longitude) * Math.PI) / 180,
  );
  const term2 =
    Math.cos((coordinates.latitude * Math.PI) / 180) *
    Math.tan((makkah.latitude * Math.PI) / 180);
  const term3 =
    Math.sin((coordinates.latitude * Math.PI) / 180) *
    Math.cos(((makkah.longitude - coordinates.longitude) * Math.PI) / 180);
  const angle = Math.atan2(term1, term2 - term3);
  let degrees = (angle * 180) / Math.PI;
  if (degrees < 0) {
    degrees += 360;
  }
  return degrees;
};

const QiblaScreen = memo(() => {
  const styles = useMemo(() => createStyles(), []);
  const { t } = useTranslation();

  const location = useSettingsStore((state) => state.location);
  const [heading, setHeading] = useState<number | null>(null);
  const [qiblaDirection, setQiblaDirection] = useState<number | null>(null);
  const [isAvailable, setIsAvailable] = useState(false);

  const compassRotation = useMemo(() => {
    if (heading === null || qiblaDirection === null) {
      return new Animated.Value(0);
    }
    const rotation = new Animated.Value(heading - qiblaDirection);
    return rotation;
  }, [heading, qiblaDirection]);

  useEffect(() => {
    const coordinates = new AdhanCoordinates(location.latitude, location.longitude);
    const qiblaAngle = calculateQibla(coordinates);
    setQiblaDirection(qiblaAngle);
  }, [location.latitude, location.longitude]);

  useEffect(() => {
    let subscription: { remove: () => void } | null = null;

    const startMagnetometer = async () => {
      const available = await Magnetometer.isAvailableAsync();
      setIsAvailable(available);

      if (available) {
        subscription = Magnetometer.addListener((data) => {
          if (data.x !== null && data.y !== null) {
            const angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
            const normalizedAngle = angle < 0 ? angle + 360 : angle;
            setHeading(normalizedAngle);
          }
        });

        Magnetometer.setUpdateInterval(100);
      }
    };

    startMagnetometer();

    return () => {
      if (subscription) {
        subscription.remove();
      }
      Magnetometer.removeAllListeners();
    };
  }, []);

  const arrowRotation = useMemo(() => {
    if (heading === null || qiblaDirection === null) {
      return '0deg';
    }
    const angle = heading - qiblaDirection;
    return `${angle}deg`;
  }, [heading, qiblaDirection]);

  const distanceToQibla = useMemo(() => {
    if (heading === null || qiblaDirection === null) {
      return null;
    }
    let diff = Math.abs(heading - qiblaDirection);
    if (diff > 180) {
      diff = 360 - diff;
    }
    return Math.round(diff);
  }, [heading, qiblaDirection]);

  return (
    <LinearGradient
      colors={COLORS.gradients.primary as any}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.card}>
          <Text style={styles.heading}>{t('qibla.heading')}</Text>

          {!isAvailable ? (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>
                {t('qibla.sensorUnavailable')}
              </Text>
            </View>
          ) : heading === null || qiblaDirection === null ? (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>
                {t('qibla.calibrating')}
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.compassContainer}>
                <View style={styles.compassCircle}>
                  <View style={[styles.compassNeedle, { transform: [{ rotate: arrowRotation }] }]}>
                    <View style={styles.needlePoint} />
                    <View style={styles.needleTail} />
                  </View>
                  <View style={styles.compassCenter} />
                  <Text style={styles.compassLabel}>N</Text>
                </View>
              </View>

              {distanceToQibla !== null && (
                <View style={styles.infoContainer}>
                  <Text style={styles.infoText}>
                    {t('qibla.distance', { degrees: distanceToQibla })}
                  </Text>
                  <Text style={styles.infoSubtext}>
                    {t('qibla.angle', { angle: Math.round(qiblaDirection) })}
                  </Text>
                </View>
              )}
            </>
          )}
        </View>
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
      padding: SPACING.l,
    },
    card: {
      flex: 1,
      borderRadius: SPACING.l,
      padding: SPACING.xl,
      backgroundColor: COLORS.surface,
      justifyContent: 'center',
      alignItems: 'center',
      gap: SPACING.xl,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    heading: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xxl,
      color: COLORS.text.primary,
      textAlign: 'center',
    },
    placeholderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    placeholderText: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.l,
      color: COLORS.text.secondary,
      opacity: 0.7,
      textAlign: 'center',
    },
    compassContainer: {
      width: 280,
      height: 280,
      justifyContent: 'center',
      alignItems: 'center',
    },
    compassCircle: {
      width: 280,
      height: 280,
      borderRadius: 140,
      borderWidth: 4,
      borderColor: COLORS.secondary,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(212, 175, 55, 0.05)',
    },
    compassNeedle: {
      position: 'absolute',
      width: 4,
      height: 120,
      justifyContent: 'center',
      alignItems: 'center',
    },
    needlePoint: {
      width: 0,
      height: 0,
      borderLeftWidth: 8,
      borderRightWidth: 8,
      borderBottomWidth: 100,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: COLORS.secondary,
      position: 'absolute',
      top: -50,
      shadowColor: COLORS.secondary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
    },
    needleTail: {
      width: 0,
      height: 0,
      borderLeftWidth: 8,
      borderRightWidth: 8,
      borderTopWidth: 100,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderTopColor: COLORS.text.secondary,
      position: 'absolute',
      bottom: -50,
    },
    compassCenter: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: COLORS.secondary,
      position: 'absolute',
      borderWidth: 2,
      borderColor: COLORS.surface,
    },
    compassLabel: {
      position: 'absolute',
      top: 20,
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.secondary,
    },
    infoContainer: {
      alignItems: 'center',
      gap: SPACING.xs,
    },
    infoText: {
      fontFamily: TYPOGRAPHY.fontFamily.bold,
      fontSize: TYPOGRAPHY.sizes.xl,
      color: COLORS.text.primary,
    },
    infoSubtext: {
      fontFamily: TYPOGRAPHY.fontFamily.medium,
      fontSize: TYPOGRAPHY.sizes.m,
      color: COLORS.text.secondary,
      opacity: 0.7,
    },
  });

QiblaScreen.displayName = 'QiblaScreen';

export default QiblaScreen;
