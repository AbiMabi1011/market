import React, { useState, useEffect, useContext } from 'react';
import { ChevronLeft, ChevronRight, Award, ShoppingBag, Truck } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import gourmetHero from '../assets/gourmet_hero.png';

export default function HeroSection({ onShopNow }) {
  const { language, t } = useContext(AppContext);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: language === 'fr' 
        ? 'Découvrez le Meilleur du Sourcing Bio' 
        : (language === 'ta' ? 'சிறந்த இயற்கை மூலப்பொருள் அனுபவம்' : 'Experience Organic Sourcing at Its Finest'),
      subtitle: language === 'fr' 
        ? "Des fermes bio locales directement sur votre table gastronomique, en moins d'une heure." 
        : (language === 'ta' ? 'உள்ளூர் இயற்கை பண்ணைகளில் இருந்து நேரடியாக உங்கள் வீட்டிற்கு, ஒரு மணிநேரத்திற்குள்.' : 'From local organic farms directly to your luxury kitchen table, in under an hour.'),
      bgImage: gourmetHero,
      accent: language === 'fr' 
        ? 'PRODUITS DE NOS DOMAINES' 
        : (language === 'ta' ? 'எங்கள் பண்ணை தயாரிப்புகள்' : 'ESTATE GROWN PRODUCTS'),
      ctaText: language === 'fr' 
        ? 'Acheter la Récolte Fraîche' 
        : (language === 'ta' ? 'புதிய அறுவடையை வாங்குங்கள்' : 'Shop Fresh Harvest'),
      badge: language === 'fr' 
        ? 'Certifié 100% Organique' 
        : (language === 'ta' ? '100% சான்றளிக்கப்பட்ட இயற்கை' : '100% Organic Certified')
    },
    {
      id: 2,
      title: language === 'fr' 
        ? 'Délices Gastronomiques de Classe Mondiale' 
        : (language === 'ta' ? 'உலகத்தரம் வாய்ந்த சுவை உணவுகள்' : 'World Class Gourmet Delicacies'),
      subtitle: language === 'fr' 
        ? "Fromages artisanaux importés, chocolats faits main et boeuf Wagyu d'exception vieilli à sec." 
        : (language === 'ta' ? 'இறக்குமதி செய்யப்பட்ட சீஸ், கைவினை சாக்லேட்டுகள் மற்றும் பிரீமியம் இறைச்சி வகைகள்.' : 'Imported artisanal cheeses, hand-rolled chocolates, and premium dry-aged Wagyu beef.'),
      bgImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80',
      accent: language === 'fr' 
        ? 'QUALITÉ EXQUISE' 
        : (language === 'ta' ? 'விதிவிலக்கான தரம்' : 'EXQUISITE QUALITY'),
      ctaText: language === 'fr' 
        ? "Explorer l'Épicerie Fine" 
        : (language === 'ta' ? 'சுவையானவற்றை ஆராயுங்கள்' : 'Explore Curated Deli'),
      badge: language === 'fr' 
        ? 'Certifié Bœuf de Kobe' 
        : (language === 'ta' ? 'கோபி மாட்டிறைச்சி உரிமம் பெற்றது' : 'Kobe Beef Licensed')
    },
    {
      id: 3,
      title: language === 'fr' 
        ? 'Paniers Recettes Créés par des Chefs' 
        : (language === 'ta' ? 'செஃப் உருவாக்கிய சமையல் தொகுப்புகள்' : 'Chef-Curated Recipe Kits'),
      subtitle: language === 'fr' 
        ? "Achat groupé en un clic pour des dîners bio de qualité restaurant à la maison." 
        : (language === 'ta' ? 'வீட்டிலேயே உணவக தரத்திலான இயற்கை உணவை சமைக்க ஒரே கிளிக்கில் பொருட்கள்.' : 'One-click bundle shopping for organic restaurant-quality dinners at home.'),
      bgImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop&q=80',
      accent: language === 'fr' 
        ? 'EXPÉRIENCES ÉPICURIENNES' 
        : (language === 'ta' ? 'அற்புதமான உணவு அனுபவங்கள்' : 'EPICUREAN EXPERIENCES'),
      ctaText: language === 'fr' 
        ? 'Parcourir les Recettes' 
        : (language === 'ta' ? 'சமையல் குறிப்புகளைப் பாருங்கள்' : 'Browse Recipes'),
      badge: language === 'fr' 
        ? "15% d'Économie sur les Kits" 
        : (language === 'ta' ? 'தொகுப்புகளுக்கு 15% சேமிப்பு' : 'Save 15% on Kits')
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero-section">
      <div className="hero-slides-container">
        {slides.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(to right, rgba(15, 56, 43, 0.9) 25%, rgba(28, 30, 29, 0.4) 100%), url(${slide.bgImage})` }}
          >
            <div className="hero-slide-content container">
              <span className="hero-accent-label fade-in-up">{slide.accent}</span>
              <h1 className="hero-title fade-in-up-delay-1">{slide.title}</h1>
              <p className="hero-subtitle fade-in-up-delay-2">{slide.subtitle}</p>
              
              <div className="hero-badge-container fade-in-up-delay-2">
                <span className="hero-badge">✨ {slide.badge}</span>
              </div>

              <div className="hero-cta-group fade-in-up-delay-3">
                <button className="btn btn-primary btn-large" onClick={onShopNow}>
                  <ShoppingBag size={18} style={{ marginRight: '8px' }} />
                  {slide.ctaText}
                </button>
                <button className="btn btn-secondary btn-large" onClick={() => document.getElementById('recipes-section').scrollIntoView({ behavior: 'smooth' })}>
                  {language === 'fr' ? 'Voir nos Paniers Repas' : (language === 'ta' ? 'சமையல் தொகுப்புகளைப் பார்க்க' : 'View Meal Kits')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="hero-arrow arrow-left" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </button>
      <button className="hero-arrow arrow-right" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></button>
        ))}
      </div>

      {/* Bottom Features Ribbon */}
      <div className="hero-features-ribbon">
        <div className="ribbon-item">
          <Truck size={20} className="ribbon-icon" />
          <div className="ribbon-text">
            <h4>
              {language === 'fr' 
                ? 'Livraison Premium en 1h' 
                : (language === 'ta' ? 'பிரீமியம் 1-மணிநேர டெலிவரி' : 'Premium 1-Hour Delivery')}
            </h4>
            <p>
              {language === 'fr' 
                ? 'Arrivée fraîche & réfrigérée garantie' 
                : (language === 'ta' ? 'புதிய மற்றும் குளிர்ச்சியான டெலிவரி உறுதி' : 'Guaranteed fresh & chilled arrival')}
            </p>
          </div>
        </div>
        <div className="ribbon-item">
          <Award size={20} className="ribbon-icon" />
          <div className="ribbon-text">
            <h4>
              {language === 'fr' 
                ? 'Assurance Qualité 100%' 
                : (language === 'ta' ? '100% தர உத்தரவாதம்' : '100% Quality Assurance')}
            </h4>
            <p>
              {language === 'fr' 
                ? 'Politique de retour sans question' 
                : (language === 'ta' ? 'கேள்வி இல்லாத மாற்று கொள்கை' : 'No questions asked return policy')}
            </p>
          </div>
        </div>
        <div className="ribbon-item">
          <span className="ribbon-icon-emoji">🌱</span>
          <div className="ribbon-text">
            <h4>
              {language === 'fr' 
                ? 'Sourcing Éco-Responsable' 
                : (language === 'ta' ? 'சுற்றுச்சூழல் நட்பு சோர்சிங்' : 'Eco-Friendly Sourcing')}
            </h4>
            <p>
              {language === 'fr' 
                ? 'Emballage compostable & livraison neutre en carbone' 
                : (language === 'ta' ? 'மக்கக்கூடிய பேக்கேஜிங் & கார்பன் இல்லாத டெலிவரி' : 'Compostable packaging & carbon-neutral delivery')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
