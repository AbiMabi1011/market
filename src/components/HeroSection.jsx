import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Award, ShoppingBag, Truck } from 'lucide-react';
import gourmetHero from '../assets/gourmet_hero.png';

const HERO_SLIDES = [
  {
    id: 1,
    title: 'Experience Organic Sourcing at Its Finest',
    subtitle: 'From local organic farms directly to your luxury kitchen table, in under an hour.',
    bgImage: gourmetHero,
    accent: 'ESTATE GROWN PRODUCTS',
    ctaText: 'Shop Fresh Harvest',
    badge: '100% Organic Certified'
  },
  {
    id: 2,
    title: 'World Class Gourmet Delicacies',
    subtitle: 'Imported artisanal cheeses, hand-rolled chocolates, and premium dry-aged Wagyu beef.',
    bgImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80',
    accent: 'EXQUISITE QUALITY',
    ctaText: 'Explore Curated Deli',
    badge: 'Kobe Beef Licensed'
  },
  {
    id: 3,
    title: 'Chef-Curated Recipe Kits',
    subtitle: 'One-click bundle shopping for organic restaurant-quality dinners at home.',
    bgImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop&q=80',
    accent: 'EPICUREAN EXPERIENCES',
    ctaText: 'Browse Recipes',
    badge: 'Save 15% on Kits'
  }
];

export default function HeroSection({ onShopNow }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="hero-section">
      <div className="hero-slides-container">
        {HERO_SLIDES.map((slide, index) => (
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
                  View Meal Kits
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
        {HERO_SLIDES.map((_, index) => (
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
            <h4>Premium 1-Hour Delivery</h4>
            <p>Guaranteed fresh & chilled arrival</p>
          </div>
        </div>
        <div className="ribbon-item">
          <Award size={20} className="ribbon-icon" />
          <div className="ribbon-text">
            <h4>100% Quality Assurance</h4>
            <p>No questions asked return policy</p>
          </div>
        </div>
        <div className="ribbon-item">
          <span className="ribbon-icon-emoji">🌱</span>
          <div className="ribbon-text">
            <h4>Eco-Friendly Sourcing</h4>
            <p>Compostable packaging & carbon-neutral delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
}
