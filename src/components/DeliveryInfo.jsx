import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const DeliveryInfo = () => {
  const { language } = useLanguage();
  const t = translations[language].delivery;

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${language === 'ta' ? 'tamil' : ''}`}>
              {t.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Delivery */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className={`text-lg sm:text-xl font-semibold text-gray-900 mb-3 ${language === 'ta' ? 'tamil' : ''}`}>
                {t.delivery.title}
              </h3>
              <ul className={`text-gray-600 space-y-2 text-sm ${language === 'ta' ? 'tamil' : ''}`}>
                {t.delivery.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Storage */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">❄️</div>
              <h3 className={`text-lg sm:text-xl font-semibold text-gray-900 mb-3 ${language === 'ta' ? 'tamil' : ''}`}>
                {t.storage.title}
              </h3>
              <ul className={`text-gray-600 space-y-2 text-sm ${language === 'ta' ? 'tamil' : ''}`}>
                {t.storage.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Returns */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">↩️</div>
              <h3 className={`text-lg sm:text-xl font-semibold text-gray-900 mb-3 ${language === 'ta' ? 'tamil' : ''}`}>
                {t.returns.title}
              </h3>
              <ul className={`text-gray-600 space-y-2 text-sm ${language === 'ta' ? 'tamil' : ''}`}>
                {t.returns.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryInfo;

