import * as Location from 'expo-location';

export type LocationPermissionResponse = Location.PermissionStatus;

export const requestLocationPermission = async (): Promise<LocationPermissionResponse> => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status;
};

export const getCurrentCoordinates = async () => {
  const { coords } = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
  };
};

