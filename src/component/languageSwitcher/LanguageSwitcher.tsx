'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    // This code only runs on the client, after hydration.
    setHasMounted(true);
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  // Render a placeholder or the default language on the server.
  // The correct state will be applied on the client after useEffect.
  if (!hasMounted) {
    return (
      <div className="inline-flex items-center bg-gray-100 p-1 rounded-full border border-gray-200/70">
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-gray-800 shadow-sm">
          VI
        </span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-gray-500">
          EN
        </span>
      </div>
    );
  }

  // Once mounted on the client, render based on the actual language.
  return (
    <div className="inline-flex items-center bg-gray-100 p-1 rounded-full border border-gray-200/70">
      <button
        type="button"
        onClick={() => changeLanguage('vi')}
        className={`text-xs font-semibold px-2.5 py-1 flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 cursor-pointer ${
          i18n.language === 'vi'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <Image src="/LOGO/viet-nam.png" alt="vi" width={14} height={14} className="rounded-full object-cover" />
        VI
      </button>
      <button
        type="button"
        onClick={() => changeLanguage('en')}
        className={`text-xs font-semibold px-2.5 py-1 flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 cursor-pointer ${
          i18n.language === 'en'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        <Image src="/LOGO/united-states-of-america.png" alt="en" width={14} height={14} className="rounded-full object-cover" />
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;