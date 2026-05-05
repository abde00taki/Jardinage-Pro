import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero.webp';

const Hero = () => {
  const { t, language } = useContext(LanguageContext);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium mb-6 border border-white/30">
          {t('Excellence en Aménagement Paysager', 'التميز في تصميم المناظر الطبيعية')}
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
          {t('Transformez votre espace extérieur en un sanctuaire', 'حوّل مساحتك الخارجية إلى واحة من الهدوء')}
        </h1>
        <p className="text-lg md:text-2xl text-beige-light mb-10 max-w-2xl mx-auto drop-shadow-md">
          {t(
            'Jardinage Pro - La lbostan vous offre des conceptions uniques et un entretien premium à Rabat et ses environs.',
            'جاردناج برو - البستان تقدم لكم تصاميم فريدة وعناية فاخرة في الرباط والنواحي.'
          )}
        </p>
        <a 
          href="#contact"
          className="inline-flex items-center gap-2 bg-beige text-forest px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl"
        >
          {t('Commencez votre projet', 'ابدأ مشروعك الآن')}
          <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
