import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { CreditCard, Truck, Calendar, ShieldCheck, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

export default function Checkout() {
  const { cart, userTier, placeOrder, setView, t, lp, language } = useContext(AppContext);

  const [step, setStep] = useState(1); // 1: Delivery, 2: Payment

  // Step 1: Delivery States
  const [address, setAddress] = useState('12 Rue de la Paix, Apt 4B');
  const [city, setCity] = useState('Paris');
  const [zip, setZip] = useState('75002');
  const [deliveryType, setDeliveryType] = useState('express'); // express, scheduled
  const [deliverySlot, setDeliverySlot] = useState('10:00 AM - 12:00 PM');

  // Step 2: Payment States
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('CLIENT FOOD CITY');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="container checkout-empty-state">
        <h2>{t('emptyCheckoutTitle')}</h2>
        <p>{t('emptyCheckoutDesc')}</p>
        <button className="btn btn-primary" onClick={() => setView('shop')}>{t('returnToShop')}</button>
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vipDiscountAmount = subtotal * userTier.discount;
  const deliveryFee = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal - vipDiscountAmount + deliveryFee;

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    }
  };

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    
    const deliveryDetails = {
      address,
      city,
      zip,
      type: deliveryType === 'express' ? t('oneHourExpress') : `${t('scheduledSlot')} (${getSlotLabel(deliverySlot)})`
    };

    const paymentDetails = {
      cardHolder,
      cardNumber
    };

    const totals = {
      subtotal,
      discount: vipDiscountAmount,
      deliveryFee,
      total
    };

    placeOrder(deliveryDetails, paymentDetails, totals);
  };

  // Card formatting helpers
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    if (value.length <= 5) {
      setCardExpiry(value);
    }
  };

  const getCardType = (number) => {
    if (number.startsWith('4')) return 'Visa';
    if (number.startsWith('5')) return 'Mastercard';
    return 'Premium Pay';
  };

  const getSlotLabel = (slot) => {
    if (language === 'fr') {
      if (slot === '08:00 AM - 10:00 AM') return '08h00 - 10h00';
      if (slot === '10:00 AM - 12:00 PM') return '10h00 - 12h00';
      if (slot === '02:00 PM - 04:00 PM') return '14h00 - 16h00';
      if (slot === '04:00 PM - 06:00 PM') return '16h00 - 18h00';
      if (slot === '06:00 PM - 08:00 PM') return '18h00 - 20h00';
    }
    if (language === 'ta') {
      if (slot === '08:00 AM - 10:00 AM') return 'காலை 08:00 - 10:00';
      if (slot === '10:00 AM - 12:00 PM') return 'காலை 10:00 - மதியம் 12:00';
      if (slot === '02:00 PM - 04:00 PM') return 'மதியம் 02:00 - மாலை 04:00';
      if (slot === '04:00 PM - 06:00 PM') return 'மாலை 04:00 - 06:00';
      if (slot === '06:00 PM - 08:00 PM') return 'மாலை 06:00 - இரவு 08:00';
    }
    return slot;
  };

  return (
    <div className="checkout-page-container container fade-in">
      <div className="checkout-wizard-layout">
        {/* Left Column: Form Steps */}
        <div className="checkout-form-column">
          {/* Step Headers */}
          <div className="checkout-headers-row">
            <div className={`step-tab ${step === 1 ? 'active' : ''}`} onClick={() => setStep(1)}>
              <span className="step-num">1</span>
              <span>{t('deliveryScheduling')}</span>
            </div>
            <ChevronRight size={16} className="step-arrow-divider" />
            <div className={`step-tab ${step === 2 ? 'active' : ''}`}>
              <span className="step-num">2</span>
              <span>{t('securePayment')}</span>
            </div>
          </div>

          {step === 1 ? (
            /* STEP 1 FORM: DELIVERY AND SLOTS */
            <form onSubmit={handleNextStep} className="checkout-step-form slide-in-right">
              <h3 className="checkout-section-title">
                <Truck size={20} style={{ marginRight: '8px' }} />
                {t('whereDeliver')}
              </h3>

              <div className="form-grid">
                <div className="form-group full-width">
                  <label>{t('streetAddress')}</label>
                  <input 
                    type="text" 
                    value={address} 
                    onChange={e => setAddress(e.target.value)} 
                    required 
                    placeholder="12 Rue de la Paix"
                  />
                </div>
                <div className="form-group">
                  <label>{t('cityLabel')}</label>
                  <input 
                    type="text" 
                    value={city} 
                    onChange={e => setCity(e.target.value)} 
                    required 
                    placeholder="Paris"
                  />
                </div>
                <div className="form-group">
                  <label>{t('zipCode')}</label>
                  <input 
                    type="text" 
                    value={zip} 
                    onChange={e => setZip(e.target.value)} 
                    required 
                    placeholder="75002"
                  />
                </div>
              </div>

              <h3 className="checkout-section-title" style={{ marginTop: '30px' }}>
                <Calendar size={20} style={{ marginRight: '8px' }} />
                {t('selectDeliverySpeed')}
              </h3>

              <div className="delivery-options-grid">
                <div 
                  className={`delivery-option-card ${deliveryType === 'express' ? 'selected' : ''}`}
                  onClick={() => setDeliveryType('express')}
                >
                  <div className="option-header">
                    <span className="option-title">{t('oneHourExpress')}</span>
                    <span className="option-price">{deliveryFee === 0 ? t('free') : `€${deliveryFee}`}</span>
                  </div>
                  <p className="option-desc">{t('expressDesc')}</p>
                </div>

                <div 
                  className={`delivery-option-card ${deliveryType === 'scheduled' ? 'selected' : ''}`}
                  onClick={() => setDeliveryType('scheduled')}
                >
                  <div className="option-header">
                    <span className="option-title">{t('scheduledSlot')}</span>
                    <span className="option-price">{t('free')}</span>
                  </div>
                  <p className="option-desc">{t('scheduledDesc')}</p>
                </div>
              </div>

              {deliveryType === 'scheduled' && (
                <div className="scheduled-slots-picker fade-in">
                  <label>{t('selectDeliveryWindow')}</label>
                  <div className="slots-grid">
                    {[
                      '08:00 AM - 10:00 AM',
                      '10:00 AM - 12:00 PM',
                      '02:00 PM - 04:00 PM',
                      '04:00 PM - 06:00 PM',
                      '06:00 PM - 08:00 PM'
                    ].map(slot => (
                      <button
                        key={slot}
                        type="button"
                        className={`slot-chip ${deliverySlot === slot ? 'active' : ''}`}
                        onClick={() => setDeliverySlot(slot)}
                      >
                        {getSlotLabel(slot)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-large step-submit-btn">
                {t('continueToPayment')}
              </button>
            </form>
          ) : (
            /* STEP 2 FORM: PAYMENT + CARD VISUALIZER */
            <form onSubmit={handlePlaceOrderSubmit} className="checkout-step-form slide-in-right">
              <h3 className="checkout-section-title">
                <Lock size={20} style={{ marginRight: '8px' }} />
                {t('secureCardPayment')}
              </h3>

              {/* Interactive Credit Card Widget */}
              <div className="payment-card-visualizer-container">
                <div className={`credit-card-widget ${isFlipped ? 'flipped' : ''}`}>
                  {/* Front Side */}
                  <div className="card-face front-face">
                    <div className="card-top-row">
                      <div className="card-chip"></div>
                      <span className="card-brand-label">{getCardType(cardNumber)}</span>
                    </div>
                    <div className="card-number-display">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="card-bottom-row">
                      <div className="card-holder-display">
                        <span className="lbl">{t('cardholder')}</span>
                        <span className="val">{cardHolder.toUpperCase()}</span>
                      </div>
                      <div className="card-expiry-display">
                        <span className="lbl">{t('expires')}</span>
                        <span className="val">{cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Back Side */}
                  <div className="card-face back-face">
                    <div className="card-magnetic-strip"></div>
                    <div className="card-cvv-strip">
                      <span className="cvv-val">{cardCvv || '•••'}</span>
                      <span className="cvv-lbl">{t('cvv')}</span>
                    </div>
                    <div className="card-back-branding">
                      <span>Food City Express Pay System</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Input fields */}
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>{t('cardholderName')}</label>
                  <input 
                    type="text" 
                    value={cardHolder} 
                    onChange={e => setCardHolder(e.target.value)} 
                    required 
                    placeholder="John Doe"
                    onFocus={() => setIsFlipped(false)}
                  />
                </div>
                <div className="form-group full-width">
                  <label>{t('cardNumber')}</label>
                  <input 
                    type="text" 
                    value={cardNumber} 
                    onChange={handleCardNumberChange} 
                    required 
                    placeholder="4111 2222 3333 4444"
                    onFocus={() => setIsFlipped(false)}
                  />
                </div>
                <div className="form-group">
                  <label>{t('cardExpiryLabel')}</label>
                  <input 
                    type="text" 
                    value={cardExpiry} 
                    onChange={handleExpiryChange} 
                    required 
                    placeholder="MM/YY"
                    onFocus={() => setIsFlipped(false)}
                  />
                </div>
                <div className="form-group">
                  <label>{t('cardCvvLabel')}</label>
                  <input 
                    type="password" 
                    value={cardCvv} 
                    onChange={e => e.target.value.length <= 3 && setCardCvv(e.target.value.replace(/[^0-9]/g, ''))} 
                    required 
                    placeholder="123"
                    onFocus={() => setIsFlipped(true)}
                    onBlur={() => setIsFlipped(false)}
                  />
                </div>
              </div>

              <div className="security-assure-note">
                <ShieldCheck size={16} />
                <span>{t('encryptNote')}</span>
              </div>

              <div className="checkout-actions-row">
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                  {t('backBtn')}
                </button>
                <button type="submit" className="btn btn-primary btn-large">
                  {t('authorizeOrder', { price: total.toFixed(2) })}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Order Summary Basket */}
        <div className="checkout-summary-column">
          <div className="checkout-summary-card">
            <h4>{t('orderSummary')}</h4>
            <div className="checkout-summary-items-list">
              {cart.map(item => (
                <div key={item.id} className="summary-item-row">
                  <div className="item-info">
                    <span className="item-qty">{item.quantity}x</span>
                    <span className="item-name">{lp(item.name)}</span>
                  </div>
                  <span className="item-total-price">€{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr className="summary-divider" />

            <div className="summary-prices">
              <div className="price-row">
                <span>{t('itemsSubtotal')}</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
              {userTier.discount > 0 && (
                <div className="price-row discount-row">
                  <span>{userTier.name} {t('vipDiscount')} (-{userTier.discount * 100}%)</span>
                  <span>-€{vipDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="price-row">
                <span>{t('deliveryFeeLabel')}</span>
                <span>{deliveryFee === 0 ? t('free') : `€${deliveryFee}`}</span>
              </div>
              <div className="price-row total-row">
                <span>{t('totalAmount')}</span>
                <span>€{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="summary-loyalty-earned">
              🎁 {t('loyaltyEarnNote', { points: Math.floor(total) })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
