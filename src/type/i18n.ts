import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationVI from '../../public/locales/vi/translation.json';
import translationEN from '../../public/locales/en/translation.json';

const resources = {
  vi: {
    translation: translationVI,
  },
  en: {
    translation: translationEN,
  },
};

// Always initialize with 'vi' on both server and initial client render
// to avoid SSR/client hydration mismatches. Client-side Providers restores
// the user's saved language inside useEffect after hydration.
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'vi',
    fallbackLng: 'vi',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;