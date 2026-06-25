import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Check, ShoppingCart, Clock, BookOpen, Sparkles } from 'lucide-react';

export default function RecipeKits() {
  const { recipeKits, products, addToCart, language, t, lp } = useContext(AppContext);

  // Maintain separate checklists for each kit: { [kitId]: { [productId]: true/false } }
  const [selectedIngredients, setSelectedIngredients] = useState(() => {
    const initial = {};
    recipeKits.forEach(kit => {
      initial[kit.id] = {};
      kit.itemIds.forEach(id => {
        initial[kit.id][id] = true; // by default, all ingredients checked
      });
    });
    return initial;
  });

  const [kitAddedAlert, setKitAddedAlert] = useState({});

  const toggleIngredient = (kitId, prodId) => {
    setSelectedIngredients(prev => ({
      ...prev,
      [kitId]: {
        ...prev[kitId],
        [prodId]: !prev[kitId][prodId]
      }
    }));
  };

  const calculateKitTotals = (kit) => {
    const kitProducts = products.filter(p => kit.itemIds.includes(p.id));
    let originalTotal = 0;
    let discountedTotal = 0;
    let selectedCount = 0;

    kitProducts.forEach(p => {
      const isChecked = selectedIngredients[kit.id][p.id];
      if (isChecked) {
        originalTotal += p.price;
        discountedTotal += p.price * (1 - kit.discount / 100);
        selectedCount++;
      }
    });

    const savings = originalTotal - discountedTotal;

    return {
      originalTotal,
      discountedTotal: parseFloat(discountedTotal.toFixed(2)),
      savings: parseFloat(savings.toFixed(2)),
      selectedCount,
      totalCount: kit.itemIds.length
    };
  };

  const handleAddKit = (kit) => {
    const kitProducts = products.filter(p => kit.itemIds.includes(p.id));
    let addedCount = 0;

    kitProducts.forEach(product => {
      const isChecked = selectedIngredients[kit.id][product.id];
      if (isChecked) {
        // Apply kit discount price to this item
        const discountedProduct = {
          ...product,
          price: parseFloat((product.price * (1 - kit.discount / 100)).toFixed(2)),
          recipeDiscount: kit.discount
        };
        addToCart(discountedProduct, 1);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      setKitAddedAlert(prev => ({ ...prev, [kit.id]: true }));
      setTimeout(() => {
        setKitAddedAlert(prev => ({ ...prev, [kit.id]: false }));
      }, 2000);
    }
  };

  return (
    <section className="recipe-kits-section container" id="recipes-section">
      <div className="section-header-centered">
        <span className="section-accent-title">{t('chefsBundles')}</span>
        <h2 className="section-main-title">{t('gourmetRecipeKits')}</h2>
        <p className="section-subtitle">{t('recipeSubtitle')}</p>
      </div>

      <div className="recipe-kits-grid">
        {recipeKits.map(kit => {
          const kitProducts = products.filter(p => kit.itemIds.includes(p.id));
          const totals = calculateKitTotals(kit);
          const isAdded = kitAddedAlert[kit.id];
          const instructionsList = kit.instructions[language] || kit.instructions.en || [];

          return (
            <div key={kit.id} className="recipe-kit-card">
              <div 
                className="recipe-kit-hero-image"
                style={{ backgroundImage: `url(${kit.image})` }}
              >
                <div className="recipe-kit-discount-badge">
                  <Sparkles size={14} />
                  <span>{t('savePercent', { discount: kit.discount })}</span>
                </div>
              </div>

              <div className="recipe-kit-body">
                <div className="recipe-meta-row">
                  <span className="recipe-meta-item">
                    <Clock size={14} />
                    <span>{t('mins')}</span>
                  </span>
                  <span className="recipe-meta-item">
                    <BookOpen size={14} />
                    <span>{t('easyPrep')}</span>
                  </span>
                </div>

                <h3 className="recipe-kit-title">{lp(kit.name)}</h3>
                <p className="recipe-kit-description">{lp(kit.description)}</p>

                {/* Ingredients checklist */}
                <div className="recipe-ingredients-checklist">
                  <h4>{t('selectIngredients')}</h4>
                  <div className="ingredients-list-grid">
                    {kitProducts.map(p => {
                      const isChecked = selectedIngredients[kit.id][p.id];
                      return (
                        <div 
                          key={p.id} 
                          className={`ingredient-checkbox-item ${isChecked ? 'checked' : ''}`}
                          onClick={() => toggleIngredient(kit.id, p.id)}
                        >
                          <div className="custom-checkbox">
                            {isChecked && <Check size={12} color="#fff" strokeWidth={3} />}
                          </div>
                          <div className="ingredient-item-details">
                            <span className="ingredient-item-name">{lp(p.name)}</span>
                            <span className="ingredient-item-price">
                              €{p.price.toFixed(2)} <span className="disc-price">(€{(p.price * (1 - kit.discount/100)).toFixed(2)})</span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recipe Instructions Preview */}
                <div className="recipe-instructions-preview">
                  <h4>{t('instructionsPreview')}</h4>
                  <ol>
                    {instructionsList.slice(0, 2).map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                    {instructionsList.length > 2 && (
                      <li className="more-steps-indicator">{t('moreSteps', { count: instructionsList.length - 2 })}</li>
                    )}
                  </ol>
                </div>

                <div className="recipe-kit-footer">
                  <div className="recipe-kit-pricing">
                    <div className="kit-price-row">
                      <span className="kit-final-price">€{totals.discountedTotal.toFixed(2)}</span>
                      {totals.savings > 0 && (
                        <span className="kit-original-price">€{totals.originalTotal.toFixed(2)}</span>
                      )}
                    </div>
                    {totals.savings > 0 && (
                      <span className="kit-savings-label">{t('kitSavings', { savings: totals.savings.toFixed(2) })}</span>
                    )}
                  </div>

                  <button 
                    className={`btn btn-primary add-recipe-btn ${isAdded ? 'btn-success' : ''}`}
                    disabled={totals.selectedCount === 0}
                    onClick={() => handleAddKit(kit)}
                  >
                    <ShoppingCart size={16} style={{ marginRight: '6px' }} />
                    {isAdded ? t('kitAdded') : t('addItems', { count: totals.selectedCount })}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
