import React, { useContext, useState } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Leaf, Menu, X, Globe } from 'lucide-react';

const Navbar = () => {
  const { language, toggleLanguage, t } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: t('Accueil', 'الرئيسية'), href: '#home' },
    { name: t('Services', 'خدماتنا'), href: '#services' },
    { name: t('Contact', 'اتصل بنا'), href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 glassmorphism transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-forest" />
            <span className="font-bold text-xl md:text-2xl text-forest tracking-tight leading-tight">
              Jardinage Pro
              <span className="block text-sm font-normal text-forest/80">
                {t('La lbostan', 'البستان')}
              </span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-forest hover:text-forest-dark font-medium transition-colors">
                {link.name}
              </a>
            ))}
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-forest hover:text-forest-dark font-medium transition-colors"
            >
              <Globe className="h-5 w-5" />
              {language === 'fr' ? 'العربية' : 'Français'}
            </button>
            <a href="#contact" className="bg-forest text-beige px-6 py-2.5 rounded-full font-medium hover:bg-forest-dark transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
              {t('Demander un devis', 'طلب عرض سعر')}
            </a>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={toggleLanguage}
              className="flex items-center text-forest"
            >
              <Globe className="h-6 w-6" />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-forest">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glassmorphism border-t border-white/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block px-3 py-2 text-forest font-medium hover:bg-white/20 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="block w-full text-center mt-4 bg-forest text-beige px-6 py-3 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              {t('Demander un devis', 'طلب عرض سعر')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
