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
import { ShoppingBag, ChevronRight, SlidersHorizontal, Leaf, Eye } from 'lucide-react';

function AppContent() {
  const { 
    view, 
    setView, 
    products, 
    searchQuery, 
    setSearchQuery, 
    setSelectedProduct 
  } = useContext(AppContext);
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Shop View Filter States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(60); // max price 60
  const [onlyOrganic, setOnlyOrganic] = useState(false);
  const [onlyGlutenFree, setOnlyGlutenFree] = useState(false);
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [sortBy, setSortBy] = useState('popularity'); // popularity, price-low, price-high, rating

  // List of unique categories for filters
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Filtering products
  const filteredProducts = products.filter(p => {
    // Search query match
    const matchesSearch = searchQuery.trim() === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Category match
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

    // Price match
    const matchesPrice = p.price <= priceRange;

    // Badges match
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
    // default/popularity: sort by rating & reviews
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

            {/* Featured Organic Produce Section */}
            <section className="featured-produce-grid-section container" style={{ marginTop: '60px' }}>
              <div className="section-header-centered">
                <span className="section-accent-title">EXCLUSIVE HARVESTS</span>
                <h2>Gourmet Weekly Specials</h2>
                <p>Taste the richness of organically farmed fruits, fine cured meats, and local bakery items.</p>
              </div>

              <div className="products-grid">
                {products.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <button className="btn btn-secondary btn-large" onClick={() => setView('shop')}>
                  View Full Catalog ({products.length} items)
                </button>
              </div>
            </section>

            {/* Chef-Curated Recipe Kits */}
            <RecipeKits />

            {/* Premium Guarantee Info Box */}
            <section className="premium-guarantee-section container" style={{ marginBottom: '80px' }}>
              <div className="guarantee-box-layout" style={{
                background: 'linear-gradient(to right, #0F382B, #1B4538)',
                color: 'white',
                padding: '40px',
                borderRadius: '20px',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                alignItems: 'center',
                gap: '30px'
              }}>
                <div>
                  <h3 style={{ color: 'white', fontSize: '28px', marginBottom: '14px', fontFamily: 'Outfit' }}>The Epicure Freshness Promise</h3>
                  <p style={{ color: '#DDD', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
                    We guarantee that our organic avocados, wild salmon fillets, and fresh sourdough breads arrive at your doorstep in temperature-controlled compostable thermal packaging. If you are not 100% satisfied with the freshness of any item, we will issue a full refund immediately.
                  </p>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '12px' }}>
                    <span>🌱 100% Carbon Neutral</span>
                    <span>❄️ Cold-Chain Guarded</span>
                    <span>🐝 Zero Plastic Used</span>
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
                  <h4>Supermarket Departments</h4>
                  <div className="filter-category-list">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        className={`filter-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filter-widget">
                  <h4>Price Range</h4>
                  <div className="price-range-slider">
                    <input 
                      type="range" 
                      min="4" 
                      max="60" 
                      value={priceRange} 
                      onChange={e => setPriceRange(parseInt(e.target.value))}
                    />
                    <div className="price-display-row">
                      <span>Min: $4.00</span>
                      <span>Max: ${priceRange.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="filter-widget">
                  <h4>Dietary & Sourcing</h4>
                  <div className="filter-tags-grid">
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyOrganic} 
                        onChange={e => setOnlyOrganic(e.target.checked)} 
                      />
                      <span>🌱 Organic Certified</span>
                    </label>
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyGlutenFree} 
                        onChange={e => setOnlyGlutenFree(e.target.checked)} 
                      />
                      <span>🌾 Gluten Free</span>
                    </label>
                    <label className="filter-tag-lbl">
                      <input 
                        type="checkbox" 
                        checked={onlyVegan} 
                        onChange={e => setOnlyVegan(e.target.checked)} 
                      />
                      <span>🥑 Vegan Friendly</span>
                    </label>
                  </div>
                </div>

                <button className="btn btn-secondary btn-clear-filters" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </aside>

              {/* Products List Panel */}
              <section className="catalog-content-panel">
                <div className="catalog-header-bar">
                  <div className="catalog-items-count">
                    Found <strong>{sortedProducts.length}</strong> premium items
                  </div>
                  
                  <div className="catalog-sort-select">
                    <span style={{ fontSize: '13px', marginRight: '8px', color: 'var(--text-secondary)' }}>Sort By:</span>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                      <option value="popularity">Popularity Rating</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>
                </div>

                {sortedProducts.length === 0 ? (
                  <div className="empty-catalog-state" style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <SlidersHorizontal size={40} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
                    <h3>No Matching Items</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
                      Try relaxing your filter parameters or search terms to browse other supermarket products.
                    </p>
                    <button className="btn btn-primary" onClick={clearAllFilters} style={{ marginTop: '20px' }}>
                      Reset Filters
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
              <h3>EPICURE MARKET</h3>
              <p>
                Epicure Gourmet Market is a high-level digital shopping destination dedicated to providing local organic harvests, dry-aged beef, artisanal cheeses, and chef-curated dinner bundles. Delivered with eco-friendly packing in 1 hour.
              </p>
              <div className="footer-contact-item">📍 452 Gourmet Blvd, Suite 100, San Francisco, CA</div>
              <div className="footer-contact-item">📞 +1 (800) 555-EPIC | ✉️ support@epicuremarket.com</div>
            </div>

            <div className="footer-links">
              <h4>Departments</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); }}>Fruits & Vegetables</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); }}>Dairy & Cheese</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); }}>Meat & Seafood</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('shop'); }}>Bakery & Pastry</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Epicure Club</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>My Loyalty Account</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>Points Vouchers</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>Special VIP Tiers</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('profile'); }}>Past Purchases</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Developer Quicklinks</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('admin'); }}>Admin Inventory Dashboard</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('admin'); }}>Orders Processing Pipeline</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('home'); }}>Meal Kit Builder</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Epicure Gourmet Market. All Rights Reserved. Sourced Responsibly.</span>
            <span>Developed with React, Vite & Vanilla CSS</span>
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
