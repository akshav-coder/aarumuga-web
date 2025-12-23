import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language].hero;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I would like to order Aarumuga Tamarind Paste."
    );
    window.open(`https://wa.me/919443495165?text=${message}`, "_blank");
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
              <span className="text-green-600 font-bold">✓</span>
              <span className="text-sm font-semibold text-gray-700">
                FSSAI Certified
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 ${
                  language === "ta" ? "tamil" : "leading-tight"
                }`}
                style={language === "ta" ? { lineHeight: "2.2" } : {}}
              >
                <span
                  className="block"
                  style={language === "ta" ? { marginBottom: "0.75rem" } : {}}
                >
                  {t.title}
                </span>
                <span
                  className="block bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent"
                  style={language === "ta" ? { marginTop: "0.5rem" } : {}}
                >
                  {t.subtitle}
                </span>
              </h1>
              <p
                className={`text-xl md:text-2xl text-gray-700 max-w-xl mx-auto lg:mx-0 ${
                  language === "ta" ? "tamil" : "leading-relaxed"
                }`}
                style={
                  language === "ta"
                    ? { lineHeight: "2.3", marginTop: "1.5rem" }
                    : {}
                }
              >
                {t.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={handleWhatsApp}
                className="group bg-green-600 hover:bg-green-700 text-white font-bold py-5 px-10 rounded-xl shadow-2xl transition-all transform hover:scale-105 text-lg flex items-center justify-center gap-3 relative overflow-hidden"
              >
                <svg
                  className="w-6 h-6 relative z-10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="relative z-10">{t.whatsapp}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-800 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="flex justify-center lg:justify-end relative">
            <div className="relative w-full">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-orange-400 rounded-full blur-3xl opacity-30 -z-10 transform scale-110"></div>

              <div className="relative transform hover:scale-105 transition-transform duration-500">
                <img
                  src="/images/final111.png"
                  alt="Aarumuga Seedless Tamarind Paste"
                  className="w-full h-auto drop-shadow-2xl scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
