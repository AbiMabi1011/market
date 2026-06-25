import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  ShoppingBag, 
  Search, 
  Sun, 
  Moon, 
  User, 
  Award, 
  Settings, 
  ChevronDown, 
  Leaf,
  Globe
} from 'lucide-react';

export default function Navbar({ onOpenCart }) {
  const { 
    cart, 
    theme, 
    toggleTheme, 
    view, 
    setView, 
    searchQuery, 
    setSearchQuery, 
    loyaltyPoints, 
    userTier,
    products,
    setSelectedProduct,
    language,
    setLanguage,
    t,
    lp
  } = useContext(AppContext);

  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (view !== 'shop' && view !== 'home') {
      setView('shop');
    }
  };

  const searchSuggestions = searchQuery.trim() !== ''
    ? products.filter(p => 
        lp(p.name).toLowerCase().includes(searchQuery.toLowerCase()) || 
        lp(p.category).toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSuggestionClick = (product) => {
    setSelectedProduct(product);
    setSearchQuery('');
    setShowSearchSuggestions(false);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-top-banner">
        <span>{t('expressDeliveryBanner')}</span>
        <div className="loyalty-banner-indicator" onClick={() => setView('profile')}>
          <Award size={14} color={userTier.color} className="bounce-animation" />
          <span>
            {userTier.name} ({loyaltyPoints} pts) &bull;{' '}
            <strong>
              {userTier.discount > 0 
                ? `-${userTier.discount * 100}% ${t('loyaltyBannerDiscount')}` 
                : t('loyaltyBannerEarn')}
            </strong>
          </span>
        </div>
      </div>

      <div className="navbar-main">
        {/* Brand Logo */}
        <div className="navbar-brand" onClick={() => setView('home')}>
          <div className="logo-icon-wrapper">
            <Leaf size={24} className="logo-leaf" />
          </div>
          <div className="logo-text">
            <span className="brand-title">FOOD CITY</span>
            <span className="brand-subtitle">
              {language === 'fr' ? 'France en Ligne' : (language === 'ta' ? 'பிரான்ஸ் ஆன்லைன்' : 'France Online')}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="navbar-search-wrapper">
          <div className="navbar-search-input-group">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder={t('searchPlaceholder')} 
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setShowSearchSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>&times;</button>
            )}
          </div>

          {/* Search Autocomplete Dropdown */}
          {showSearchSuggestions && searchSuggestions.length > 0 && (
            <div className="search-suggestions-dropdown fade-in">
              <div className="suggestion-title">{t('matchingProducts')}</div>
              {searchSuggestions.map(product => (
                <div 
                  key={product.id} 
                  className="suggestion-item"
                  onMouseDown={() => handleSuggestionClick(product)}
                >
                  <img src={product.image} alt={lp(product.name)} className="suggestion-thumb" />
                  <div className="suggestion-details">
                    <span className="suggestion-name">{lp(product.name)}</span>
                    <span className="suggestion-cat">{lp(product.category)} &bull; {lp(product.weight)}</span>
                  </div>
                  <span className="suggestion-price">€{product.price.toFixed(2)}</span>
                </div>
              ))}
              <div className="suggestion-footer" onMouseDown={() => { setView('shop'); setShowSearchSuggestions(false); }}>
                {t('pressEnterResults')}
              </div>
            </div>
          )}
        </div>

        {/* Navigation Actions */}
        <nav className="navbar-nav-links">
          <button 
            className={`nav-link ${view === 'home' ? 'active' : ''}`}
            onClick={() => setView('home')}
          >
            {t('home')}
          </button>
          <button 
            className={`nav-link ${view === 'shop' ? 'active' : ''}`}
            onClick={() => { setSearchQuery(''); setView('shop'); }}
          >
            {t('shop')}
          </button>
          <button 
            className={`nav-link ${view === 'profile' ? 'active' : ''}`}
            onClick={() => setView('profile')}
          >
            {t('myOrders')}
          </button>
          <button 
            className="nav-link admin-link-button"
            onClick={() => setView('admin')}
          >
            <Settings size={14} style={{ marginRight: '4px' }} />
            {t('administration')}
          </button>
        </nav>

        {/* Icon Toolbar */}
        <div className="navbar-toolbar">
          {/* Language Selector */}
          <div className="profile-menu-container" style={{ position: 'relative' }}>
            <button 
              className="toolbar-btn" 
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              title="Change Language"
            >
              <Globe size={20} />
              <span style={{ fontSize: '11px', fontWeight: 'bold', marginLeft: '2px' }}>{language.toUpperCase()}</span>
            </button>

            {showLangDropdown && (
              <div className="profile-dropdown-menu fade-in" style={{ right: 0, minWidth: '120px' }}>
                <button 
                  className={`dropdown-item ${language === 'en' ? 'active' : ''}`} 
                  onClick={() => { setLanguage('en'); setShowLangDropdown(false); }}
                >
                  🇬🇧 English
                </button>
                <button 
                  className={`dropdown-item ${language === 'fr' ? 'active' : ''}`} 
                  onClick={() => { setLanguage('fr'); setShowLangDropdown(false); }}
                >
                  🇫🇷 Français
                </button>
                <button 
                  className={`dropdown-item ${language === 'ta' ? 'active' : ''}`} 
                  onClick={() => { setLanguage('ta'); setShowLangDropdown(false); }}
                >
                  🇮🇳 தமிழ்
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button className="toolbar-btn" onClick={toggleTheme} title={t('changeTheme')}>
            {theme === 'dark' ? <Sun size={20} className="spin-hover" /> : <Moon size={20} className="spin-hover" />}
          </button>

          {/* User Account */}
          <div className="profile-menu-container">
            <button 
              className={`toolbar-btn profile-btn ${view === 'profile' ? 'active' : ''}`} 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            >
              <User size={20} />
              <ChevronDown size={12} className={`arrow-icon ${showProfileDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showProfileDropdown && (
              <div className="profile-dropdown-menu fade-in">
                <div className="user-profile-summary">
                  <div className="avatar-placeholder">U</div>
                  <div className="user-text">
                    <div className="user-name">{t('clientSummary')}</div>
                    <div className="user-email">service.client@foodcity.fr</div>
                  </div>
                </div>
                <div className="loyalty-status-card" style={{ borderColor: userTier.color }}>
                  <div className="tier-header">
                    <Award size={16} color={userTier.color} />
                    <span style={{ fontWeight: 600 }}>{userTier.name}</span>
                  </div>
                  <div className="tier-desc">
                    {userTier.discount > 0 
                      ? `-${userTier.discount * 100}% ${t('loyaltyBannerDiscount')}` 
                      : t('loyaltyBannerEarn')}
                  </div>
                  {userTier.pointsToNext > 0 && (
                    <div className="tier-progress-section">
                      <div className="tier-progress-text">
                        <span>{loyaltyPoints} / {loyaltyPoints + userTier.pointsToNext} pts</span>
                        <span>{userTier.pointsToNext} {t('pointsToNextLevel')}</span>
                      </div>
                      <div className="tier-progress-bar-bg">
                        <div 
                          className="tier-progress-bar-fill" 
                          style={{ width: `${(loyaltyPoints / (loyaltyPoints + userTier.pointsToNext)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item" onClick={() => { setView('profile'); setShowProfileDropdown(false); }}>
                  {t('orderHistoryTracking')}
                </button>
                <button className="dropdown-item" onClick={() => { setView('profile'); setShowProfileDropdown(false); }}>
                  {t('loyaltyVouchers')}
                </button>
                <button className="dropdown-item" onClick={() => { setView('admin'); setShowProfileDropdown(false); }}>
                  {t('inventoryProductAdmin')}
                </button>
              </div>
            )}
          </div>

          {/* Cart Trigger */}
          <button className="toolbar-btn cart-trigger-btn" onClick={onOpenCart}>
            <div className="cart-icon-wrapper">
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="cart-badge-count">{cartItemsCount}</span>
              )}
            </div>
            <span className="cart-total-price-label d-none-mobile">
              €{cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
