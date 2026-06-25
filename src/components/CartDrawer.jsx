import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Trash2, Plus, Minus, ShieldCheck, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }) {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    userTier, 
    setView 
  } = useContext(AppContext);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vipDiscountAmount = subtotal * userTier.discount;
  const deliveryFee = subtotal >= 50 ? 0 : (subtotal > 0 ? 5.99 : 0);
  const total = subtotal - vipDiscountAmount + deliveryFee;

  const freeShippingThreshold = 50;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const amountNeededForFree = freeShippingThreshold - subtotal;

  const handleCheckoutClick = () => {
    setView('checkout');
    onClose();
  };

  return (
    <div className="cart-drawer-backdrop fade-in" onClick={onClose}>
      <div className="cart-drawer-container slide-in-left" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-drawer-header">
          <h3>Your Gourmet Basket ({cart.reduce((sum, i) => sum + i.quantity, 0)})</h3>
          <button className="cart-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {cart.length > 0 && (
          <div className="shipping-progress-card">
            {amountNeededForFree > 0 ? (
              <p className="shipping-progress-text">
                Add <strong>€{amountNeededForFree.toFixed(2)}</strong> more for <strong>Free 1-Hour Delivery</strong>
              </p>
            ) : (
              <p className="shipping-progress-text text-success">
                ✨ You have unlocked <strong>Free 1-Hour Premium Delivery</strong>!
              </p>
            )}
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progressPercent}%`, backgroundColor: amountNeededForFree > 0 ? '#C5A059' : '#0F382B' }}
              ></div>
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="cart-drawer-items-list">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <div className="empty-cart-icon">🛒</div>
              <h4>Your basket is empty</h4>
              <p>Explore our premium catalog to add organic produce and gourmet treats.</p>
              <button 
                className="btn btn-primary" 
                onClick={() => { setView('shop'); onClose(); }}
                style={{ marginTop: '20px' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item-card">
                <img src={item.image} alt={item.name} className="cart-item-thumb" />
                
                <div className="cart-item-details">
                  <span className="cart-item-cat">{item.category}</span>
                  <h4 className="cart-item-name">{item.name}</h4>
                  <span className="cart-item-weight">{item.weight}</span>
                  
                  {item.recipeDiscount && (
                    <span className="recipe-kit-discount-pill">
                      Recipe Kit Discount (-{item.recipeDiscount}%)
                    </span>
                  )}

                  <div className="cart-item-qty-row">
                    <div className="qty-selector-small">
                      <button className="qty-btn" onClick={() => updateCartQty(item.id, item.quantity - 1)}>
                        <Minus size={12} />
                      </button>
                      <span className="qty-label">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateCartQty(item.id, item.quantity + 1)}>
                        <Plus size={12} />
                      </button>
                    </div>

                    <button className="cart-item-remove-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="cart-item-pricing">
                  <span className="cart-item-total-price">
                    €{(item.price * item.quantity).toFixed(2)}
                  </span>
                  {item.quantity > 1 && (
                    <span className="cart-item-unit-price">
                      €{item.price.toFixed(2)} / ea
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>

              {userTier.discount > 0 && (
                <div className="summary-row text-gold">
                  <span>{userTier.name} Discount (-{userTier.discount * 100}%)</span>
                  <span>-€{vipDiscountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="summary-row">
                <span>1-Hour Premium Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `€${deliveryFee.toFixed(2)}`}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <span>Estimated Total</span>
                <span>€{total.toFixed(2)}</span>
              </div>

              <div className="loyalty-estimate-banner">
                <span>🌱 Order earns <strong>{Math.floor(total)} Loyalty Points</strong></span>
              </div>
            </div>

            <div className="cart-secure-checkout-hint">
              <ShieldCheck size={14} />
              <span>Secure checkout. Eco-friendly packaging included.</span>
            </div>

            <button className="btn btn-primary btn-large checkout-btn" onClick={handleCheckoutClick}>
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
