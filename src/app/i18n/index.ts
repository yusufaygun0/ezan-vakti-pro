import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import en from './locales/en';
import tr from './locales/tr';

const resources = {
  en: { translation: en },
  tr: { translation: tr },
};

const getInitialLanguage = () => {
  const [primaryLocale] = Localization.getLocales();
  const languageCode = primaryLocale?.languageCode?.toLowerCase() ?? 'tr';
  return languageCode.startsWith('tr') ? 'tr' : 'en';
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;

