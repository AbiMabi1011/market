import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Award, Package, Clock, ShoppingCart, RefreshCw, Sparkles, MapPin } from 'lucide-react';

export default function CustomerProfile() {
  const { 
    orders, 
    userTier, 
    loyaltyPoints, 
    activeOrderTracking, 
    setActiveOrderTracking,
    addToCart,
    t,
    lp,
    language
  } = useContext(AppContext);

  const [vouchersRedeemed, setVouchersRedeemed] = useState([]);

  const redeemVoucher = (cost, voucherName) => {
    if (loyaltyPoints >= cost) {
      setVouchersRedeemed(prev => [...prev, voucherName]);
    }
  };

  const handleReorder = (order) => {
    order.items.forEach(item => {
      addToCart(item, item.quantity);
    });
    alert(t('allAddedAlert'));
  };

  const getVoucherLabel = (name) => {
    if (name === '10€ Off Store Voucher') {
      return language === 'fr' ? "Bon d'achat de 10€" : (language === 'ta' ? '€10 தள்ளுபடி வவுச்சர்' : '10€ Off Store Voucher');
    }
    if (name === '20€ Off Grocery') {
      return language === 'fr' ? "20€ de réduction Courses" : (language === 'ta' ? '€20 மளிகை தள்ளுபடி வவுச்சர்' : '20€ Off Grocery');
    }
    if (name === 'Free Premium Delivery Voucher') {
      return language === 'fr' ? "Bon Livraison Express Gratuite" : (language === 'ta' ? 'இலவச பிரீமியம் டெலிவரி வவுச்சர்' : 'Free Premium Delivery Voucher');
    }
    return name;
  };

  return (
    <div className="customer-page-container container fade-in">
      <div className="customer-dashboard-grid">
        
        {/* Left Column: Loyalty VIP Card & Voucher Codes */}
        <div className="loyalty-profile-column">
          <div className="premium-vip-loyalty-card" style={{ background: `linear-gradient(135deg, #0F382B 0%, #1e4d3f 100%)` }}>
            <div className="card-top">
              <span className="card-logo-text">{t('epicureClub')}</span>
              <span className="vip-badge" style={{ backgroundColor: userTier.color, color: '#111' }}>{userTier.name}</span>
            </div>
            
            <div className="points-display-row">
              <div>
                <span className="points-label">{t('redeemBalance')}</span>
                <div className="points-number">{loyaltyPoints} <span className="pts-lbl">pts</span></div>
              </div>
              <Award size={48} color={userTier.color} className="card-icon-glow" />
            </div>

            <div className="card-tier-benefits">
              <h4>{t('vipBenefits')}</h4>
              <ul>
                <li>✨ {userTier.discount > 0 ? t('vipBenefitDiscount', { discount: userTier.discount * 100 }) : t('vipBenefitUpgrade')}</li>
                <li>🚚 {t('vipBenefitDelivery')}</li>
                <li>🍓 {t('vipBenefitBooking')}</li>
              </ul>
            </div>
          </div>

          {/* Vouchers Section */}
          <div className="loyalty-vouchers-card">
            <h3>{t('redeemVouchersHeader')}</h3>
            <div className="vouchers-list">
              {[
                { name: '10€ Off Store Voucher', cost: 200, code: 'EPIC10' },
                { name: '20€ Off Grocery', cost: 350, code: 'EPIC20' },
                { name: 'Free Premium Delivery Voucher', cost: 100, code: 'FREESHIP' }
              ].map(voucher => {
                const isRedeemed = vouchersRedeemed.includes(voucher.name);
                const canRedeem = loyaltyPoints >= voucher.cost;

                return (
                  <div key={voucher.name} className="voucher-item-row">
                    <div className="voucher-details">
                      <h4>{getVoucherLabel(voucher.name)}</h4>
                      <span>
                        {t('pointsLabel', { points: voucher.cost })}
                        <strong>{isRedeemed ? voucher.code : '••••••'}</strong>
                      </span>
                    </div>
                    {isRedeemed ? (
                      <span className="voucher-tag redeemed">{t('voucherCodeActive', { code: voucher.code })}</span>
                    ) : (
                      <button 
                        className={`btn btn-secondary btn-small ${!canRedeem ? 'disabled' : ''}`}
                        onClick={() => canRedeem && redeemVoucher(voucher.cost, voucher.name)}
                        disabled={!canRedeem}
                      >
                        {t('redeemBtn')}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Order History & Tracking */}
        <div className="orders-profile-column">
          
          {/* Active Live Order Tracker */}
          {activeOrderTracking && (
            <div className="live-order-tracker-card fade-in">
              <div className="tracker-header">
                <div>
                  <span className="tracker-tag">{t('liveTracking')}</span>
                  <h3>{t('trackOrderHeader', { id: activeOrderTracking.id })}</h3>
                </div>
                <button 
                  className="btn btn-secondary btn-small"
                  onClick={() => setActiveOrderTracking(null)}
                >
                  {t('closeTracker')}
                </button>
              </div>

              <div className="tracker-pipeline-viz">
                {activeOrderTracking.statusTimeline.map((step, idx) => {
                  const isCompleted = step.completed;
                  return (
                    <div key={step.label} className={`tracker-step ${isCompleted ? 'completed' : ''}`}>
                      <div className="tracker-dot">
                        {isCompleted ? '✓' : idx + 1}
                      </div>
                      <div className="tracker-step-details">
                        <span className="step-label">{step.label}</span>
                        <span className="step-time">
                          {step.time ? step.time : (language === 'fr' ? 'En attente' : (language === 'ta' ? 'காத்திருக்கிறது' : 'Pending'))}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="tracker-helpful-tip">
                <Sparkles size={16} color="#C5A059" />
                <span>
                  {t('devTip')}
                </span>
              </div>
            </div>
          )}

          {/* Past Orders list */}
          <div className="past-orders-section-card">
            <h3>{t('purchaseHistory', { count: orders.length })}</h3>
            
            {orders.length === 0 ? (
              <div className="empty-orders-view">
                <Package size={36} color="#999" />
                <p>{t('emptyOrders')}</p>
              </div>
            ) : (
              <div className="past-orders-list">
                {orders.map(order => (
                  <div key={order.id} className="past-order-row-item">
                    <div className="row-top">
                      <div>
                        <span className="past-order-id">{t('orderIdLabel')} <strong>{order.id}</strong></span>
                        <span className="past-order-date">{order.date}</span>
                      </div>
                       <span className="past-order-price">€{order.totals.total.toFixed(2)}</span>
                    </div>

                    <div className="row-mid">
                      <div className="past-order-items-preview">
                        {order.items.map(item => (
                          <span key={item.id} className="preview-chip">
                            {item.quantity}x {lp(item.name)}
                          </span>
                        ))}
                      </div>
                      <div className="past-order-delivery">
                        <MapPin size={12} style={{ marginRight: '4px' }} />
                        <span>{t('deliveredTo', { address: order.deliveryDetails.address, type: order.deliveryDetails.type })}</span>
                      </div>
                    </div>

                    <div className="row-bottom">
                      <button 
                        className="btn btn-secondary btn-small"
                        onClick={() => setActiveOrderTracking(order)}
                      >
                        {t('trackStatusBtn')}
                      </button>
                      <button 
                        className="btn btn-primary btn-small"
                        onClick={() => handleReorder(order)}
                      >
                        <ShoppingCart size={12} style={{ marginRight: '4px' }} />
                        {t('reorderBtn')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
