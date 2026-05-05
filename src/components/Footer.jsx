import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { MessageCircle, Leaf } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
  </svg>
);

const Footer = () => {
  const { t, language } = useContext(LanguageContext);

  return (
    <footer className="bg-forest-dark text-beige pt-16 pb-8 border-t-[8px] border-forest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-beige" />
              <span className="font-bold text-2xl tracking-tight leading-tight">
                Jardinage Pro
                <span className="block text-sm font-normal opacity-80">
                  {t('La lbostan', 'البستان')}
                </span>
              </span>
            </div>
            <p className="opacity-80 max-w-sm mt-4">
              {t(
                'Experts en aménagement paysager et entretien de jardins à Rabat. Nous transformons vos espaces verts en véritables havres de paix.',
                'خبراء في تصميم المناظر الطبيعية والعناية بالحدائق في الرباط. نحول مساحاتكم الخضراء إلى واحات من الهدوء.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">{t('Liens Rapides', 'روابط سريعة')}</h3>
            <ul className="space-y-3 opacity-80">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  {t('Accueil', 'الرئيسية')}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {t('Nos Services', 'خدماتنا')}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {t('Demander un devis', 'طلب عرض سعر')}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-6">{t('Suivez-nous', 'تابعنا على')}</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/share/1Cb2DwHgJZ/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-forest p-3 rounded-full hover:bg-white hover:text-forest transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a 
                href="https://www.instagram.com/lbostan_10?igsh=M3ZkeTdhcGZ4ZHZ6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-forest p-3 rounded-full hover:bg-white hover:text-forest transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a 
                href="https://whatsapp.com/channel/0029VbCnOsbGZNCqrn4wMo2y" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-forest p-3 rounded-full hover:bg-white hover:text-forest transition-all"
                aria-label="WhatsApp Channel"
              >
                <MessageCircle className="h-6 w-6" />
              </a>
            </div>
            <p className="mt-6 opacity-80 flex items-center gap-2">
              <span className="font-semibold">{t('Tél:', 'الهاتف:')}</span>
              <span dir="ltr">+212 671 418 373</span>
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-beige/20 text-center opacity-60 text-sm">
          <p>&copy; {new Date().getFullYear()} Jardinage Pro - La lbostan. {t('Tous droits réservés.', 'جميع الحقوق محفوظة.')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
