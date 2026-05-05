import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { CheckCircle2 } from 'lucide-react';
import tazwi91 from '../assets/tazwi91.jfif'
import tazwi92 from '../assets/zwa9 2.jpeg'
import tazwi93 from '../assets/zwa9 3.jpeg'
import jerda1 from '../assets/jerda 1.jpeg'
import jerda2 from '../assets/jerda 2.jpeg'
import jerda3 from '../assets/jerda 3.jpeg'
import a3chab1 from '../assets/a3chab 1.jpeg'
import a3chab2 from '../assets/a3chab 2.jpeg'
import a3chab3 from '../assets/a3chab 3.jpeg'

const Services = () => {
  const { t, language } = useContext(LanguageContext);

  const services = [
    {
      id: 'design',
      title: t('Design de Jardin Moderne', 'تصميم عصري للحدائق'),
      description: t(
        "Vous cherchez un design moderne et élégant pour votre espace vert ? Ces modèles représentent la créativité et la précision que nous offrons pour faire de votre jardin un espace de détente. Nous combinons gravier blanc, pierres naturelles et designs géométriques avec des plantes soigneusement sélectionnées. Que ce soit pour un petit espace ou une grande villa à Rabat, notre équipe crée un design qui reflète votre goût.",
        "واش كتقلب على تصميم عصري وأنيق للمساحة الخضراء ديالك؟ هاد النماذج كتمثل الإبداع والدقة اللي كنقدمو باش نردّو الجردة ديالك فضاء مريح وجذاب. كنعتامدو في تصاميمنا على تنسيق دقيق كيجمع بين الحصى الأبيض والأحجار الطبيعية، تصاميم هندسية ومموجة، ونباتات مختارة بعناية. سواء مساحة صغيرة أو فيلا كبيرة، فريقنا في الرباط مستعد يبتكر ليك تصميم كيعكس الذوق ديالك."
      ),
      images: [
        tazwi91,
        tazwi92,
        tazwi93
      ]
    },
    {
      id: 'harmony',
      title: t('Harmonie Paysagère & Architecture', 'التناغم والمناظر الطبيعية'),
      description: t(
        "Découvrez l'harmonie parfaite entre la nature et le design géométrique moderne. Nous proposons des solutions qui donnent vie à vos espaces extérieurs avec luxe et sérénité. Allées géométriques élégantes, conceptions flexibles et innovantes, et touches naturelles raffinées avec des plantes tropicales.",
        "اكتشف التناغم المثالي بين الطبيعة والتصميم الهندسي الحديث. كنقدمو ليك حلول وتصاميم كتخلي المساحات الخارجية ديالك تنبض بالحياة، بتنسيق كيريح العين وكيعكس الفخامة. ممرات هندسية أنيقة، تصاميم مرنة ومبتكرة، ولمسات طبيعية راقية بالنباتات الاستوائية."
      ),
      images: [
        jerda1,
        jerda2,
        jerda3
      ]
    },
    {
      id: 'care',
      title: t('Entretien des Plantes & Taille des Haies', 'العناية بالنباتات وتقليم الأشجار'),
      description: t(
        "Nous prenons soin de chaque détail de votre jardin pour qu'il reste toujours sous son meilleur jour. De la taille précise des haies pour assurer une croissance saine, à l'entretien du gazon. Nous utilisons des outils professionnels et une main-d'œuvre experte.",
        "كنهتموا بكل تفصيل في الحديقة ديالكم باش تبقى ديما في أبهى حلة. من تقليم الأسوار النباتية (Hedges) بدقة عالية لضمان نمو صحي وشكل متناسق، حتى للعناية بالعشب والمساحات الخضراء. باستعمال أدوات احترافية ويد عاملة خبيرة."
      ),
      images: [
        a3chab1,
        a3chab2,
        a3chab3
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-forest mb-4">
            {t('Nos Services Premium', 'خدماتنا الفاخرة')}
          </h2>
          <div className="w-24 h-1 bg-forest mx-auto rounded-full"></div>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col lg:flex-row gap-12 items-center ${
                index % 2 !== 0 && language === 'fr' ? 'lg:flex-row-reverse' : ''
              } ${
                index % 2 !== 0 && language === 'ar' ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-forest">
                  {service.title}
                </h3>
                <p className="text-lg text-forest/80 leading-relaxed text-justify">
                  {service.description}
                </p>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center gap-3 text-forest">
                    <CheckCircle2 className="h-5 w-5 text-forest" />
                    <span className="font-medium">{t('Qualité garantie', 'جودة مضمونة')}</span>
                  </li>
                  <li className="flex items-center gap-3 text-forest">
                    <CheckCircle2 className="h-5 w-5 text-forest" />
                    <span className="font-medium">{t('Équipe experte', 'فريق خبير')}</span>
                  </li>
                </ul>
                <div className="pt-6">
                  <a href="#contact" className="inline-block bg-forest text-beige px-8 py-3 rounded-md font-semibold hover:bg-forest-dark transition-colors shadow-lg">
                    {t('Demander ce service', 'اطلب هذه الخدمة')}
                  </a>
                </div>
              </div>

              {/* Images Grid */}
              <div className="w-full lg:w-1/2">
                <div className="grid grid-cols-2 gap-4">
                  <img 
                    src={service.images[0]} 
                    alt={service.title} 
                    className="w-full h-64 object-cover rounded-2xl shadow-xl col-span-2 hover:scale-[1.02] transition-transform duration-300"
                  />
                  <img 
                    src={service.images[1]} 
                    alt={`${service.title} detail 1`} 
                    className="w-full h-48 object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-300"
                  />
                  <img 
                    src={service.images[2]} 
                    alt={`${service.title} detail 2`} 
                    className="w-full h-48 object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
