import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import nl from './nl.json';
import en from './en.json';

const deviceLanguage = getLocales()[0]?.languageCode === 'en' ? 'en' : 'nl';

i18n.use(initReactI18next).init({
  resources: { nl: { translation: nl }, en: { translation: en } },
  lng: deviceLanguage,
  fallbackLng: 'nl',
  interpolation: { escapeValue: false },
});

export default i18n;
