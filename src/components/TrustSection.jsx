import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const TrustSection = () => {
  const { language } = useLanguage();
  const t = translations[language].trust;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${language === 'ta' ? 'tamil' : ''}`}>
            {t.title}
          </h2>
          <p className={`text-base sm:text-lg text-gray-600 max-w-2xl mx-auto ${language === 'ta' ? 'tamil' : ''}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {t.items.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              <h3 className={`text-base sm:text-lg font-semibold text-gray-900 mb-2 ${language === 'ta' ? 'tamil' : ''}`}>
                {cert.title}
              </h3>
              <p className={`text-sm text-gray-600 ${language === 'ta' ? 'tamil' : ''}`}>
                {cert.desc}
              </p>
            </div>
          ))}
        </div>

        {/* FSSAI Badge */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-primary-50 rounded-xl p-6 border-2 border-primary-200">
            <div className="text-2xl font-bold text-primary-700 mb-2">FSSAI</div>
            <p className={`text-sm text-gray-600 ${language === 'ta' ? 'tamil' : ''}`}>
              {t.fssai.desc}
            </p>
            <p className={`text-xs text-gray-500 mt-2 ${language === 'ta' ? 'tamil' : ''}`}>
              {t.fssai.license}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

