import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const ProductPacks = () => {
  const { language } = useLanguage();
  const t = translations[language].products;
  const cta = translations[language].cta;

  const packs = [
    {
      size: '200g',
      regularPrice: '₹70',
      offerPrice: '₹55',
      popular: false,
      image: 'https://via.placeholder.com/200x250/f97316/ffffff?text=200g',
    },
    {
      size: '500g',
      regularPrice: '₹125',
      offerPrice: '₹100',
      popular: true,
      image: 'https://via.placeholder.com/200x250/f97316/ffffff?text=500g',
    },
    {
      size: '1kg',
      regularPrice: '₹250',
      offerPrice: '₹200',
      popular: false,
      image: 'https://via.placeholder.com/200x250/f97316/ffffff?text=1kg',
    },
    {
      size: 'Bulk',
      price: 'Contact',
      popular: false,
      image: 'https://via.placeholder.com/200x250/f97316/ffffff?text=Bulk',
      isBulk: true,
    },
  ];

  const handleOrder = (size) => {
    const message = encodeURIComponent(
      size === 'Bulk'
        ? `Hello! I'm interested in bulk order for Aarumuga Tamarind Paste.`
        : `Hello! I would like to order Aarumuga Tamarind Paste - ${size}.`
    );
    window.open(`https://wa.me/919443495165?text=${message}`, '_blank');
  };

  return (
    <section id="product-packs" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${language === 'ta' ? 'tamil' : ''}`}>
            {t.title}
          </h2>
          <p className={`text-base sm:text-lg text-gray-600 max-w-2xl mx-auto ${language === 'ta' ? 'tamil' : ''}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {packs.map((pack, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-2 ${
                pack.popular
                  ? 'border-primary-600 ring-4 ring-primary-100'
                  : 'border-gray-200'
              }`}
            >
              {pack.popular && (
                <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap ${language === 'ta' ? 'tamil' : ''}`}>
                  {t.popular}
                </div>
              )}

              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pack.size}</h3>
                  {pack.isBulk ? (
                    <p className="text-3xl font-bold text-primary-600 mb-1">{pack.price}</p>
                  ) : (
                    <>
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <p className="text-lg font-medium text-gray-400 line-through">{pack.regularPrice}</p>
                        <p className="text-3xl font-bold text-primary-600">{pack.offerPrice}</p>
                      </div>
                      <p className="text-xs font-semibold text-green-600 mb-1">Offer Price</p>
                      <p className={`text-xs sm:text-sm text-gray-500 ${language === 'ta' ? 'tamil' : ''}`}>
                        {t.perJar}
                      </p>
                    </>
                  )}
                </div>

                <button
                  onClick={() => handleOrder(pack.size)}
                  className="w-full py-3 px-4 sm:px-6 rounded-lg font-semibold transition-colors bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>{pack.isBulk ? t.contactUs : cta.whatsapp}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductPacks;

