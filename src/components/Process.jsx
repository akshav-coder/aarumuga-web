import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Process = () => {
  const { language } = useLanguage();
  const t = translations[language].process;

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${language === 'ta' ? 'tamil' : ''}`}>
            {t.title}
          </h2>
          <p className={`text-base sm:text-lg text-gray-600 max-w-2xl mx-auto ${language === 'ta' ? 'tamil' : ''}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  {step.number}
                </div>
                <div className="mt-8">
                  <h3 className={`text-lg sm:text-xl font-semibold text-gray-900 mb-3 ${language === 'ta' ? 'tamil' : ''}`}>
                    {step.title}
                  </h3>
                  <p className={`text-gray-600 text-sm ${language === 'ta' ? 'tamil' : ''}`}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

