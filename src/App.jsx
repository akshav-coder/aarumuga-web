import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { translations } from './data/translations';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Process from './components/Process';
import ProductPacks from './components/ProductPacks';
import DeliveryInfo from './components/DeliveryInfo';
import TrustSection from './components/TrustSection';
import FinalCTA from './components/FinalCTA';
import StickyCTA from './components/StickyCTA';
import LanguageToggle from './components/LanguageToggle';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <p className={`mb-2 ${language === 'ta' ? 'tamil' : ''}`}>
          {t.copyright}
        </p>
        <p className={`text-sm text-gray-500 ${language === 'ta' ? 'tamil' : ''}`}>
          {t.tagline}
        </p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        {/* Language Toggle */}
        <LanguageToggle />

        {/* Hero Section */}
        <Hero />

        {/* Benefits Section */}
        <Benefits />

        {/* Process Section */}
        <Process />

        {/* Product Packs Section */}
        <ProductPacks />

        {/* Delivery, Storage & Returns Section */}
        <DeliveryInfo />

        {/* Trust & Certifications Section */}
        <TrustSection />

        {/* Final CTA Section */}
        <FinalCTA />

        {/* Sticky CTA for Mobile */}
        <StickyCTA />

        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;

