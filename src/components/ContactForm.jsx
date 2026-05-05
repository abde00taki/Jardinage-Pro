import React, { useContext, useState } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Send, MapPin, Phone, User } from 'lucide-react';

const ContactForm = () => {
  const { t, language } = useContext(LanguageContext);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    service: ''
  });

  const servicesList = [
    t('Design de Jardin Moderne', 'تصميم عصري للحدائق'),
    t('Harmonie Paysagère & Architecture', 'التناغم والمناظر الطبيعية'),
    t('Entretien des Plantes & Taille des Haies', 'العناية بالنباتات وتقليم الأشجار'),
    t('Autre demande', 'طلب آخر')
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `🌿 *Nouvelle demande / طلب جديد* 🌿
👤 Nom: ${formData.firstName} ${formData.lastName}
📞 Téléphone: ${formData.phone}
📍 Adresse: ${formData.address}
🛠️ Service demandé: ${formData.service}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/212671418373?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-beige-light relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-forest mb-4">
            {t('Demandez votre devis gratuit', 'اطلب عرض سعر مجاني')}
          </h2>
          <p className="text-lg text-forest/70 max-w-2xl mx-auto">
            {t('Remplissez le formulaire ci-dessous et notre équipe vous contactera dans les plus brefs délais.', 'املأ النموذج أسفله وسيتصل بك فريقنا في أقرب وقت ممكن.')}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-forest/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-forest">
                  {t('Prénom', 'الاسم الشخصي')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pr-3 rtl:pl-0">
                    <User className="h-5 w-5 text-forest/40" />
                  </div>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 rtl:pr-10 rtl:pl-3 border border-forest/20 rounded-xl focus:ring-forest focus:border-forest bg-beige/30 transition-colors"
                    placeholder={t('Votre prénom', 'اسمك')}
                  />
                </div>
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-forest">
                  {t('Nom', 'الاسم العائلي')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pr-3 rtl:pl-0">
                    <User className="h-5 w-5 text-forest/40" />
                  </div>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 rtl:pr-10 rtl:pl-3 border border-forest/20 rounded-xl focus:ring-forest focus:border-forest bg-beige/30 transition-colors"
                    placeholder={t('Votre nom', 'نسبك')}
                  />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-forest">
                {t('Téléphone', 'رقم الهاتف')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pr-3 rtl:pl-0">
                  <Phone className="h-5 w-5 text-forest/40" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 rtl:pr-10 rtl:pl-3 border border-forest/20 rounded-xl focus:ring-forest focus:border-forest bg-beige/30 transition-colors"
                  placeholder={t('Votre numéro (ex: 06...)', 'رقم هاتفك')}
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-forest">
                {t('Adresse (Rabat & environs)', 'العنوان (الرباط والنواحي)')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pr-3 rtl:pl-0">
                  <MapPin className="h-5 w-5 text-forest/40" />
                </div>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 rtl:pr-10 rtl:pl-3 border border-forest/20 rounded-xl focus:ring-forest focus:border-forest bg-beige/30 transition-colors"
                  placeholder={t('Votre adresse complète', 'عنوانك الكامل')}
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-forest">
                {t('Service demandé', 'الخدمة المطلوبة')}
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="block w-full px-3 py-3 border border-forest/20 rounded-xl focus:ring-forest focus:border-forest bg-beige/30 transition-colors cursor-pointer"
              >
                <option value="" disabled>{t('Sélectionnez un service...', 'اختر خدمة...')}</option>
                {servicesList.map((srv, idx) => (
                  <option key={idx} value={srv}>{srv}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-forest text-beige py-4 rounded-xl font-bold text-lg hover:bg-forest-dark transition-all transform hover:-translate-y-1 shadow-xl mt-8"
            >
              <Send className={`h-6 w-6 ${language === 'ar' ? 'rotate-180' : ''}`} />
              {t('Envoyer via WhatsApp', 'إرسال عبر واتساب')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
