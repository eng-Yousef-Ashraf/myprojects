import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ar from './locales/ar.json';
import { readSetting, saveSetting } from '../utils/storage';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: readSetting('startech-lang') === 'ar' ? 'ar' : 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'ar'],
  interpolation: { escapeValue: false }, // React already escapes
});

i18n.on('languageChanged', (lang) => saveSetting('startech-lang', lang));

export default i18n;
