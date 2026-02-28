import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CalculationMethod,
  CalculationParameters,
  Madhab,
} from 'adhan';
import * as Location from 'expo-location';

export type CalculationMethodKey = keyof typeof CalculationMethod;
export type MadhabKey = keyof typeof Madhab;
export type PreferredMadhab = 'Shafi' | 'Hanafi' | 'Maliki' | 'Hanbali';

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type ThemeMode = 'light' | 'dark' | 'system';

type SettingsState = {
  location: Coordinates;
  locationName: string | null;
  locationPermission: Location.PermissionStatus;
  calculationMethod: CalculationMethodKey;
  madhab: MadhabKey;
  preferredMadhab: PreferredMadhab;
  playAdhan: boolean;
  themeMode: ThemeMode;
  calculationParameters: () => CalculationParameters;
  setLocation: (coords: Coordinates) => void;
  setLocationName: (name: string | null) => void;
  setLocationPermission: (status: Location.PermissionStatus) => void;
  setCalculationMethod: (method: CalculationMethodKey) => void;
  selectMadhab: (madhab: PreferredMadhab) => void;
  setPlayAdhan: (enabled: boolean) => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const DEFAULT_LOCATION: Coordinates = {
  latitude: 41.0082,
  longitude: 28.9784,
};

const DEFAULT_LOCATION_NAME = 'İstanbul, Türkiye';

const DEFAULT_METHOD: CalculationMethodKey = 'MuslimWorldLeague';
const DEFAULT_MADHAB: MadhabKey = 'Shafi';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      location: DEFAULT_LOCATION,
      locationName: DEFAULT_LOCATION_NAME,
      locationPermission: Location.PermissionStatus.UNDETERMINED,
      playAdhan: false,
      calculationMethod: DEFAULT_METHOD,
      madhab: DEFAULT_MADHAB,
      preferredMadhab: 'Shafi',
      themeMode: 'system',
      calculationParameters: () => {
        const { calculationMethod, madhab } = get();
        const parameters = CalculationMethod[calculationMethod]();

        parameters.madhab = Madhab[madhab];

        return parameters;
      },
      setLocation: (coords) => set({ location: coords }),
      setLocationName: (name) => set({ locationName: name }),
      setLocationPermission: (status) => set({ locationPermission: status }),
      setCalculationMethod: (method) => set({ calculationMethod: method }),
      selectMadhab: (preferred) =>
        set(({ }: SettingsState) => ({
          preferredMadhab: preferred,
          madhab: preferred === 'Hanafi' ? 'Hanafi' : 'Shafi',
        })),
      setPlayAdhan: (enabled) => set({ playAdhan: enabled }),
      setThemeMode: (mode) => set({ themeMode: mode }),
    }),
    {
      name: 'settings-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        location: state.location,
        locationName: state.locationName,
        playAdhan: state.playAdhan,
        calculationMethod: state.calculationMethod,
        madhab: state.madhab,
        preferredMadhab: state.preferredMadhab,
        locationPermission: state.locationPermission,
        themeMode: state.themeMode,
      }),
    },
  ),
);

