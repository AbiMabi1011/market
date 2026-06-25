import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Check, ShoppingCart, Clock, BookOpen, Sparkles } from 'lucide-react';

export default function RecipeKits() {
  const { recipeKits, products, addToCart } = useContext(AppContext);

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
        <span className="section-accent-title">CHEF'S BUNDLES</span>
        <h2 className="section-main-title">Gourmet Recipe Meal Kits</h2>
        <p className="section-subtitle">
          Enjoy chef-inspired recipes made easy. Select which ingredients you need, and add the entire bundle to your cart with a special discount.
        </p>
      </div>

      <div className="recipe-kits-grid">
        {recipeKits.map(kit => {
          const kitProducts = products.filter(p => kit.itemIds.includes(p.id));
          const totals = calculateKitTotals(kit);
          const isAdded = kitAddedAlert[kit.id];

          return (
            <div key={kit.id} className="recipe-kit-card">
              <div 
                className="recipe-kit-hero-image"
                style={{ backgroundImage: `url(${kit.image})` }}
              >
                <div className="recipe-kit-discount-badge">
                  <Sparkles size={14} />
                  <span>Save {kit.discount}%</span>
                </div>
              </div>

              <div className="recipe-kit-body">
                <div className="recipe-meta-row">
                  <span className="recipe-meta-item">
                    <Clock size={14} />
                    <span>20-30 mins</span>
                  </span>
                  <span className="recipe-meta-item">
                    <BookOpen size={14} />
                    <span>Easy Prep</span>
                  </span>
                </div>

                <h3 className="recipe-kit-title">{kit.name}</h3>
                <p className="recipe-kit-description">{kit.description}</p>

                {/* Ingredients checklist */}
                <div className="recipe-ingredients-checklist">
                  <h4>Select Ingredients Needed:</h4>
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
                            <span className="ingredient-item-name">{p.name}</span>
                            <span className="ingredient-item-price">
                              €{p.price.toFixed(2)} <span className="disc-price">(€{ (p.price * (1 - kit.discount/100)).toFixed(2) })</span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recipe Instructions Preview */}
                <div className="recipe-instructions-preview">
                  <h4>Instructions Preview:</h4>
                  <ol>
                    {kit.instructions.slice(0, 2).map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                    <li className="more-steps-indicator">...and {kit.instructions.length - 2} more steps (provided on recipe card)</li>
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
                      <span className="kit-savings-label">You save €{totals.savings.toFixed(2)}</span>
                    )}
                  </div>

                  <button 
                    className={`btn btn-primary add-recipe-btn ${isAdded ? 'btn-success' : ''}`}
                    disabled={totals.selectedCount === 0}
                    onClick={() => handleAddKit(kit)}
                  >
                    <ShoppingCart size={16} style={{ marginRight: '6px' }} />
                    {isAdded ? 'Kit Added ✓' : `Add ${totals.selectedCount} Items`}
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
