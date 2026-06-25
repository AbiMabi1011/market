import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Star, Plus, Eye } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart, setSelectedProduct, lp, t } = useContext(AppContext);
  const [added, setAdded] = useState(false);

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card fade-in" onClick={() => setSelectedProduct(product)}>
      {/* Badges */}
      <div className="product-badges">
        {product.organic && <span className="badge-tag organic-tag">{t('organicBadge')}</span>}
        {discountPercent > 0 && <span className="badge-tag discount-tag">-{discountPercent}%</span>}
        {product.stock === 0 && <span className="badge-tag out-of-stock-tag">{t('outOfStockBadge')}</span>}
      </div>

      {/* Image Container */}
      <div className="product-card-image-wrapper">
        <img src={product.image} alt={lp(product.name)} className="product-card-image" loading="lazy" />
        <div className="product-card-overlay">
          <button 
            className="card-icon-btn" 
            title={t('quickView')}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="product-card-info">
        <span className="product-card-category">{lp(product.category)}</span>
        <h3 className="product-card-title">{lp(product.name)}</h3>
        
        <div className="product-card-rating">
          <div className="stars-wrapper">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.rating) ? '#C5A059' : 'none'} 
                color={i < Math.floor(product.rating) ? '#C5A059' : '#DDD'} 
              />
            ))}
          </div>
          <span className="rating-text">({product.reviewsCount})</span>
        </div>

        <div className="product-card-weight">
          {lp(product.weight)} &bull; {t('origin')}: {lp(product.origin)}
        </div>

        <div className="product-card-footer">
          <div className="product-card-pricing">
            <span className="current-price">€{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price">€{product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <button 
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            disabled={product.stock === 0}
            onClick={handleAddToCart}
          >
            {added ? (
              <span className="btn-success-text">{t('addedBtn')}</span>
            ) : (
              <>
                <Plus size={16} />
                <span>{t('addBtn')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
