import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-3 sm:px-4 rounded-lg shadow-lg border border-gray-200 transition-colors flex items-center gap-1.5 sm:gap-2"
      aria-label="Toggle language"
    >
      <span className="text-xs sm:text-sm whitespace-nowrap">{language === 'en' ? 'தமிழ்' : 'English'}</span>
      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    </button>
  );
};

export default LanguageToggle;

