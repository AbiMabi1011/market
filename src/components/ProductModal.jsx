import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Star, ShoppingBag, Plus, Minus, ShieldCheck } from 'lucide-react';

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart, lp, t } = useContext(AppContext);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!selectedProduct) return null;

  const product = selectedProduct;

  const handleQtyChange = (val) => {
    const newVal = quantity + val;
    if (newVal >= 1 && newVal <= product.stock) {
      setQuantity(newVal);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setSelectedProduct(null); // auto close modal after addition
      setQuantity(1);
    }, 1200);
  };

  return (
    <div className="modal-backdrop fade-in" onClick={() => setSelectedProduct(null)}>
      <div className="modal-container slide-in-up" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Product Image Section */}
          <div className="modal-gallery-panel">
            <img src={product.image} alt={lp(product.name)} className="modal-main-image" />
            
            <div className="dietary-badges-row">
              {product.organic && <span className="dietary-badge organic">{t('certifiedBio')}</span>}
              {product.glutenFree && <span className="dietary-badge gf">{t('sansGluten')}</span>}
              {product.vegan && <span className="dietary-badge vegan">{t('veganFriendly')}</span>}
            </div>

            <div className="quality-assurance-box">
              <ShieldCheck size={18} color="#C5A059" />
              <span>{t('qualityAssuranceText')}</span>
            </div>
          </div>

          {/* Product Information Section */}
          <div className="modal-info-panel">
            <span className="modal-category">{lp(product.category)}</span>
            <h2 className="modal-title">{lp(product.name)}</h2>
            
            {/* Rating */}
            <div className="modal-rating-row">
              <div className="stars-wrapper">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(product.rating) ? '#C5A059' : 'none'} 
                    color={i < Math.floor(product.rating) ? '#C5A059' : '#DDD'} 
                  />
                ))}
              </div>
              <span className="rating-score">{product.rating}</span>
              <span className="rating-divider">&bull;</span>
              <span className="reviews-count">{t('reviewsCount', { count: product.reviewsCount })}</span>
            </div>

            {/* Price & Weight */}
            <div className="modal-price-weight-row">
              <div className="modal-pricing">
                <span className="current-price">€{product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="original-price">€{product.originalPrice.toFixed(2)}</span>
                )}
              </div>
              <span className="weight-pill">{lp(product.weight)}</span>
            </div>

            <hr className="modal-divider" />

            {/* Description */}
            <div className="modal-description-section">
              <h4>{t('description')}</h4>
              <p>{lp(product.description)}</p>
              <div className="product-meta-grid">
                <div><strong>{t('origin')}:</strong> {lp(product.origin)}</div>
                <div><strong>{t('stock')}:</strong> {product.stock > 0 ? t('unitsAvailable', { count: product.stock }) : <span style={{color: 'red'}}>{t('outOfStockBadge')}</span>}</div>
                <div><strong>{t('allergens')}:</strong> <span className="allergens-label">{lp(product.allergens)}</span></div>
              </div>
            </div>

            {/* Nutrition facts */}
            {product.nutrition && (
              <div className="nutrition-table-container">
                <h4>{t('nutritionalFacts')}</h4>
                <div className="nutrition-grid">
                  <div className="nutrition-pill">
                    <span className="nutri-val">{product.calories} kcal</span>
                    <span className="nutri-label">{t('caloriesLabel')}</span>
                  </div>
                  <div className="nutrition-pill">
                    <span className="nutri-val">{product.nutrition.protein}</span>
                    <span className="nutri-label">{t('proteinLabel')}</span>
                  </div>
                  <div className="nutrition-pill">
                    <span className="nutri-val">{product.nutrition.carbs}</span>
                    <span className="nutri-label">{t('carbsLabel')}</span>
                  </div>
                  <div className="nutrition-pill">
                    <span className="nutri-val">{product.nutrition.fat}</span>
                    <span className="nutri-label">{t('fatsLabel')}</span>
                  </div>
                </div>
              </div>
            )}

            <hr className="modal-divider" />

            {/* Cart Controller */}
            {product.stock > 0 ? (
              <div className="modal-action-row">
                <div className="qty-selector-group">
                  <button className="qty-adjust-btn" onClick={() => handleQtyChange(-1)}>
                    <Minus size={16} />
                  </button>
                  <span className="qty-value-label">{quantity}</span>
                  <button className="qty-adjust-btn" onClick={() => handleQtyChange(1)}>
                    <Plus size={16} />
                  </button>
                </div>

                <button 
                  className={`btn btn-primary add-large-btn ${added ? 'btn-success' : ''}`}
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={18} style={{ marginRight: '8px' }} />
                  {added ? t('addedToCart') : t('addToCartPrice', { price: (product.price * quantity).toFixed(2) })}
                </button>
              </div>
            ) : (
              <div className="out-of-stock-alert">
                {t('soldOutAlert')}
                <button className="btn btn-secondary" style={{ marginTop: '10px', width: '100%' }}>{t('notifyRestocked')}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
