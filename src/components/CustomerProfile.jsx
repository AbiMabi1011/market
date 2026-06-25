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
    addToCart
  } = useContext(AppContext);

  const [points, setPoints] = useState(loyaltyPoints);
  const [vouchersRedeemed, setVouchersRedeemed] = useState([]);

  const redeemVoucher = (cost, voucherName) => {
    if (loyaltyPoints >= cost) {
      // Reduct points
      // For demo, we just simulate redeeming by keeping a local list of redeemed coupons
      setVouchersRedeemed(prev => [...prev, voucherName]);
      // Note: we can adjust state loyaltyPoints in AppContext as well if desired
    }
  };

  const handleReorder = (order) => {
    order.items.forEach(item => {
      // Add items back into cart
      addToCart(item, item.quantity);
    });
    alert('All items from this order have been added to your shopping cart basket!');
  };

  return (
    <div className="customer-page-container container fade-in">
      <div className="customer-dashboard-grid">
        
        {/* Left Column: Loyalty VIP Card & Voucher Codes */}
        <div className="loyalty-profile-column">
          <div className="premium-vip-loyalty-card" style={{ background: `linear-gradient(135deg, #0F382B 0%, #1e4d3f 100%)` }}>
            <div className="card-top">
              <span className="card-logo-text">EPICURE CLUB</span>
              <span className="vip-badge" style={{ backgroundColor: userTier.color, color: '#111' }}>{userTier.name}</span>
            </div>
            
            <div className="points-display-row">
              <div>
                <span className="points-label">REDEEMABLE BALANCE</span>
                <div className="points-number">{loyaltyPoints} <span className="pts-lbl">pts</span></div>
              </div>
              <Award size={48} color={userTier.color} className="card-icon-glow" />
            </div>

            <div className="card-tier-benefits">
              <h4>Active VIP Benefits:</h4>
              <ul>
                <li>✨ {userTier.discount > 0 ? `${userTier.discount * 100}% discount applied to everything` : 'Deductions apply on tier upgrades'}</li>
                <li>🚚 Free 1-Hour Premium Express Delivery over $50</li>
                <li>🍓 Early booking slots for seasonal fresh arrivals</li>
              </ul>
            </div>
          </div>

          {/* Vouchers Section */}
          <div className="loyalty-vouchers-card">
            <h3>Redeem Loyalty Point Vouchers</h3>
            <div className="vouchers-list">
              {[
                { name: '$10 Off Store Voucher', cost: 200, code: 'EPIC10' },
                { name: '$20 Off Organic Grocery', cost: 350, code: 'EPIC20' },
                { name: 'Free Premium Delivery Voucher', cost: 100, code: 'FREESHIP' }
              ].map(voucher => {
                const isRedeemed = vouchersRedeemed.includes(voucher.name);
                const canRedeem = loyaltyPoints >= voucher.cost;

                return (
                  <div key={voucher.name} className="voucher-item-row">
                    <div className="voucher-details">
                      <h4>{voucher.name}</h4>
                      <span>Costs {voucher.cost} points &bull; Code: <strong>{isRedeemed ? voucher.code : '••••••'}</strong></span>
                    </div>
                    {isRedeemed ? (
                      <span className="voucher-tag redeemed">Active: {voucher.code}</span>
                    ) : (
                      <button 
                        className={`btn btn-secondary btn-small ${!canRedeem ? 'disabled' : ''}`}
                        onClick={() => canRedeem && redeemVoucher(voucher.cost, voucher.name)}
                        disabled={!canRedeem}
                      >
                        Redeem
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
                  <span className="tracker-tag">LIVE SHIPMENT TRACKING</span>
                  <h3>Track Order #{activeOrderTracking.id}</h3>
                </div>
                <button 
                  className="btn btn-secondary btn-small"
                  onClick={() => setActiveOrderTracking(null)}
                >
                  Close Tracker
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
                        <span className="step-time">{step.time ? step.time : 'Pending'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="tracker-helpful-tip">
                <Sparkles size={16} color="#C5A059" />
                <span>
                  <strong>Developer Tip:</strong> Go to the <strong>Admin Panel</strong> in the header navigation, click <strong>Customer Orders</strong>, and click <strong>Advance Status</strong>. Watch this tracking timeline update live!
                </span>
              </div>
            </div>
          )}

          {/* Past Orders list */}
          <div className="past-orders-section-card">
            <h3>Your Purchase History ({orders.length})</h3>
            
            {orders.length === 0 ? (
              <div className="empty-orders-view">
                <Package size={36} color="#999" />
                <p>You have not placed any orders yet. Add items to your basket and complete checkout.</p>
              </div>
            ) : (
              <div className="past-orders-list">
                {orders.map(order => (
                  <div key={order.id} className="past-order-row-item">
                    <div className="row-top">
                      <div>
                        <span className="past-order-id">Order ID: <strong>{order.id}</strong></span>
                        <span className="past-order-date">{order.date}</span>
                      </div>
                      <span className="past-order-price">${order.totals.total.toFixed(2)}</span>
                    </div>

                    <div className="row-mid">
                      <div className="past-order-items-preview">
                        {order.items.map(item => (
                          <span key={item.id} className="preview-chip">
                            {item.quantity}x {item.name}
                          </span>
                        ))}
                      </div>
                      <div className="past-order-delivery">
                        <MapPin size={12} style={{ marginRight: '4px' }} />
                        <span>Delivered to {order.deliveryDetails.address} ({order.deliveryDetails.type})</span>
                      </div>
                    </div>

                    <div className="row-bottom">
                      <button 
                        className="btn btn-secondary btn-small"
                        onClick={() => setActiveOrderTracking(order)}
                      >
                        Track Status
                      </button>
                      <button 
                        className="btn btn-primary btn-small"
                        onClick={() => handleReorder(order)}
                      >
                        <ShoppingCart size={12} style={{ marginRight: '4px' }} />
                        Reorder Basket Items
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
