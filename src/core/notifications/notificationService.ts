import * as Notifications from 'expo-notifications';

export const configureNotificationHandler = () => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldSetBadge: false,
      shouldPlaySound: true,
    }),
  });
};

export const requestNotificationPermissions = async () => {
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return settings;
  }

  return Notifications.requestPermissionsAsync({
    ios: {
      allowAlert: true,
      allowSound: true,
    },
  });
};

export const schedulePrayerReminder = async (date: Date, body: string, data: Record<string, unknown> = {}) => {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Namaz Vakti',
      body,
      data: { type: 'prayer-reminder', ...data },
      sound: 'default',
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date,
    },
  });
};

