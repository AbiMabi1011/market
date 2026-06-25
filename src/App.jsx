import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import RecipeKits from './components/RecipeKits';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import AdminDashboard from './components/AdminDashboard';
import CustomerProfile from './components/CustomerProfile';
import { SlidersHorizontal, Leaf } from 'lucide-react';

function AppContent() {
  const { 
    view, 
    setView, 
    products, 
    searchQuery, 
    setSearchQuery, 
    t,
    lp,
    language
  } = useContext(AppContext);
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Shop View Filter States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(60); // max price 60
  const [onlyOrganic, setOnlyOrganic] = useState(false);
  const [onlyGlutenFree, setOnlyGlutenFree] = useState(false);
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [sortBy, setSortBy] = useState('popularity'); // popularity, price-low, price-high, rating

  // List of unique category keys (English)
  const categories = ['All', ...new Set(products.map(p => typeof p.category === 'string' ? p.category : p.category.en))];

  // Filtering products
  const filteredProducts = products.filter(p => {
    const pName = lp(p.name);
    const pCat = lp(p.category);
    const pDesc = lp(p.description);

    const matchesSearch = searchQuery.trim() === '' || 
      pName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pCat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pDesc.toLowerCase().includes(searchQuery.toLowerCase());

    const pCatKey = typeof p.category === 'string' ? p.category : p.category.en;
    const matchesCategory = selectedCategory === 'All' || pCatKey === selectedCategory;
    const matchesPrice = p.price <= priceRange;
    const matchesOrganic = !onlyOrganic || p.organic;
    const matchesGlutenFree = !onlyGlutenFree || p.glutenFree;
    const matchesVegan = !onlyVegan || p.vegan;

    return matchesSearch && matchesCategory && matchesPrice && matchesOrganic && matchesGlutenFree && matchesVegan;
  });

  // Sorting products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount);
  });

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setPriceRange(60);
    setOnlyOrganic(false);
    setOnlyGlutenFree(false);
    setOnlyVegan(false);
    setSearchQuery('');
  };

  const getCategoryLabel = (catKey) => {
    if (catKey === 'All') return t('allAisles');
    const prod = products.find(p => (typeof p.category === 'string' ? p.category : p.category.en) === catKey);
    return prod ? lp(prod.category) : catKey;
  };

  const getFooterAboutText = () => {
    if (language === 'fr') return "Food City France est votre supermarché en ligne premium à Paris. Commandez des fruits et légumes bio, des fromages A.O.P., de la charcuterie artisanale, du pain traditionnel et des produits d'entretien. Livraison rapide en 1h.";
    if (language === 'ta') return "புட் சிட்டி பிரான்ஸ் என்பது பாரிஸில் உள்ள உங்களின் பிரீமியம் ஆன்லைன் சூப்பர் மார்க்கெட் ஆகும். இயற்கை பழங்கள் மற்றும் காய்கறிகள், சீஸ், ரொட்டி மற்றும் வீட்டு உபயோகப் பொருட்களை ஆர்டர் செய்யுங்கள். 1 மணிநேரத்தில் விரைவான டெலிவரி.";
    return "Food City France is your premium online supermarket in Paris. Order organic fruits and vegetables, A.O.P. cheeses, artisanal charcuterie, traditional bread and household products. Fast 1-hour delivery.";
  };

  const labelAislesFooter = language === 'fr' ? 'Rayons du Magasin' : (language === 'ta' ? 'கடை பிரிவுகள்' : 'Store Aisles');
  const labelLoyaltyFooter = language === 'fr' ? 'Club Fidélité' : (language === 'ta' ? 'விசுவாச கிளப்' : 'Loyalty Club');
  const labelDeveloperFooter = language === 'fr' ? 'Liens Développeur' : (language === 'ta' ? 'டெவலப்பர் இணைப்புகள்' : 'Developer Links');

  return (
    <div className="app-wrapper">
      {/* Premium Navbar */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      {/* Main Views Routing */}
      <main className="main-content-area">
        {view === 'home' && (
          <div className="home-view-wrapper fade-in">
            {/* Hero Slider banner */}
            <HeroSection onShopNow={() => setView('shop')} />

            {/* Featured Section */}
            <section className="featured-produce-grid-section container" style={{ marginTop: '60px' }}>
              <div className="section-header-centered">
                <span className="section-accent-title">{t('featuredSelection')}</span>
                <h2>{t('featuredTitle')}</h2>
                <p>{t('featuredSubtitle')}</p>
              </div>

              <div className="products-grid">
                {products.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <button className="btn btn-secondary btn-large" onClick={() => setView('shop')}>
                  {t('viewAllShop', { count: products.length })}
                </button>
              </div>
            </section>

            {/* Chef-Curated Recipe Kits */}
            <RecipeKits />

            {/* Premium Guarantee Info Box */}
            <section className="premium-guarantee-section container" style={{ marginBottom: '80px' }}>
              <div className="guarantee-box-layout" style={{
                background: 'linear-gradient(to right, #0D2040, #1B315E)',
                color: 'white',
                padding: '40px',
                borderRadius: '20px',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                alignItems: 'center',
                gap: '30px'
              }}>
                <div>
                  <h3 style={{ color: 'white', fontSize: '28px', marginBottom: '14px', fontFamily: 'Outfit' }}>{t('freshnessPromise')}</h3>
                  <p style={{ color: '#DDD', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
                    {t('freshnessDesc')}
                  </p>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '12px' }}>
                    <span>{t('originGuaranteed')}</span>
                    <span>{t('respectColdChain')}</span>
                    <span>{t('easyReplacement')}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Leaf size={140} color="#C5A059" style={{ opacity: 0.15, transform: 'rotate(25deg)' }} />
                </div>
              </div>
            </section>
          </div>
        )}

        {view === 'shop' && (
          <div className="shop-view-wrapper container fade-in">
            <div className="shop-layout-container">
              
              {/* Filters Sidebar */}
              <aside className="catalog-sidebar">
                <div className="filter-widget">
                  <h4>{t('supermarketAisles')}</h4>
                  <div className="filter-category-list">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        className={`filter-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {getCategoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filter-widget">
                  <h4>{t('budgetMax')}</h4>
                  <div className="price-range-slider">
                    <input 
                      type="range" 
                      min="1" 
                      max="60" 
                      value={priceRange} 
                      onChange={e => setPriceRange(parseInt(e.target.value))}
                    />
                    <div className="price-display-row">
                      <span>{language === 'fr' ? 'Min : 1,00 €' : (language === 'ta' ? 'குறைந்தது: €1.00' : 'Min: €1.00')}</span>
                      <span>{language === 'fr' ? `Max : ${priceRange.toFixed(2)} €` : (language === 'ta' ? `அதிகபட்சம்: €${priceRange.toFixed(2)}` : `Max: €${priceRange.toFixed(2)}`)}</span>
                    </div>
                  </div>
                </div>

                <div className="filter-widget">
                  <h4>{t('dietsLabels')}</h4>
                  <div className="filter-tags-grid">
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyOrganic} 
                        onChange={e => setOnlyOrganic(e.target.checked)} 
                      />
                      <span>{t('certifiedBio')}</span>
                    </label>
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyGlutenFree} 
                        onChange={e => setOnlyGlutenFree(e.target.checked)} 
                      />
                      <span>{t('sansGluten')}</span>
                    </label>
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyVegan} 
                        onChange={e => setOnlyVegan(e.target.checked)} 
                      />
                      <span>{t('veganFriendly')}</span>
                    </label>
                  </div>
                </div>

                <button className="btn btn-secondary btn-clear-filters" onClick={clearAllFilters}>
                  {t('resetFilters')}
                </button>
              </aside>

              {/* Products List Panel */}
              <section className="catalog-content-panel">
                <div className="catalog-header-bar">
                  <div className="catalog-items-count">
                    {t('foundProducts', { count: sortedProducts.length })}
                  </div>
                  
                  <div className="catalog-sort-select">
                    <span style={{ fontSize: '13px', marginRight: '8px', color: 'var(--text-secondary)' }}>{t('sortBy')}</span>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                      <option value="popularity">{t('popularity')}</option>
                      <option value="price-low">{t('priceLowHigh')}</option>
                      <option value="price-high">{t('priceHighLow')}</option>
                      <option value="rating">{t('bestRated')}</option>
                    </select>
                  </div>
                </div>

                {sortedProducts.length === 0 ? (
                  <div className="empty-catalog-state" style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <SlidersHorizontal size={40} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
                    <h3>{t('noMatch')}</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
                      {t('noMatchDesc')}
                    </p>
                    <button className="btn btn-primary" onClick={clearAllFilters} style={{ marginTop: '20px' }}>
                      {t('viewAllCatalog')}
                    </button>
                  </div>
                ) : (
                  <div className="products-grid">
                    {sortedProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {view === 'checkout' && <Checkout />}

        {view === 'admin' && <AdminDashboard />}

        {view === 'profile' && <CustomerProfile />}
      </main>

      {/* Product Detail Modal */}
      <ProductModal />

      {/* Sidebar Cart Slide Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Premium Footer */}
      <footer className="epic-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <h3>FOOD CITY FRANCE</h3>
              <p>{getFooterAboutText()}</p>
              <div className="footer-contact-item">📍 12 Rue de la Paix, 75002 Paris, France</div>
              <div className="footer-contact-item">📞 +33 (0) 1 42 68 53 00 | ✉️ service.client@foodcity.fr</div>
            </div>

            <div className="footer-links">
              <h4>{labelAislesFooter}</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); setSelectedCategory('Fruits & Vegetables'); }}>{language === 'fr' ? 'Fruits & Légumes' : (language === 'ta' ? 'பழங்கள் & காய்கறிகள்' : 'Fruits & Vegetables')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); setSelectedCategory('Dairy & Eggs'); }}>{language === 'fr' ? 'Produits Laitiers & Œufs' : (language === 'ta' ? 'பால் & முட்டை' : 'Dairy & Eggs')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); setSelectedCategory('Meat & Charcuterie'); }}>{language === 'fr' ? 'Viandes & Charcuterie' : (language === 'ta' ? 'இறைச்சி & சார்குட்டரி' : 'Meat & Charcuterie')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); setSelectedCategory('Household & Hygiene'); }}>{language === 'fr' ? 'Entretien & Hygiène' : (language === 'ta' ? 'வீட்டு உபயோகம் & சுகாதாரம்' : 'Household & Hygiene')}</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>{labelLoyaltyFooter}</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>{language === 'fr' ? 'Mon Espace Client' : (language === 'ta' ? 'என் பகுதி' : 'My Client Space')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>{language === 'fr' ? 'Mes Vouchers & Codes' : (language === 'ta' ? 'என் கூப்பன்கள்' : 'My Vouchers & Codes')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>{language === 'fr' ? "Niveaux d'avantages VIP" : (language === 'ta' ? 'விஐபி நன்மைகள்' : 'VIP Benefit Levels')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>{language === 'fr' ? 'Mes Achats Précédents' : (language === 'ta' ? 'என் வாங்குதல் வரலாறு' : 'My Purchase History')}</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>{labelDeveloperFooter}</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('admin'); }}>{language === 'fr' ? 'Dashboard Inventaire Admin' : (language === 'ta' ? 'நிர்வாக சரக்கு பலகை' : 'Admin Inventory Dashboard')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('admin'); }}>{language === 'fr' ? 'Traitement des Commandes' : (language === 'ta' ? 'ஆர்டர் செயலாக்கப் பகுதி' : 'Order Processing Pipeline')}</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('home'); }}>{language === 'fr' ? 'Recettes & Paniers Repas' : (language === 'ta' ? 'சமையல் தொகுப்புகள்' : 'Recipes & Meal Kits')}</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} {t('allRightsReserved')}</span>
            <span>{t('developedWith')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
