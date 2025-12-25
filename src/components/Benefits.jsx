import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Benefits = () => {
  const { language } = useLanguage();
  const t = translations[language].benefits;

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.items.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className={`text-lg sm:text-xl font-semibold text-gray-900 mb-2 ${language === 'ta' ? 'tamil' : ''}`}>
                {benefit.title}
              </h3>
              <p className={`text-gray-600 text-sm ${language === 'ta' ? 'tamil' : ''}`}>
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

