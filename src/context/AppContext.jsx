import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Président Demi-Sel Butter',
    category: 'Dairy & Eggs',
    price: 3.20,
    originalPrice: 3.60,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 154,
    stock: 35,
    weight: '250g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Charentes-Poitou churned butter with salt crystals (demi-sel). Rich, creamy texture ideal for spread on morning baguettes.',
    origin: 'Brittany, France',
    calories: 720,
    nutrition: { carbs: '0.1g', protein: '0.6g', fat: '80g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 2,
    name: 'Président Camembert de Normandie',
    category: 'Dairy & Eggs',
    price: 4.50,
    originalPrice: 4.99,
    image: 'https://images.unsplash.com/photo-1534008757030-27299c4371b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 215,
    stock: 20,
    weight: '250g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Authentic Norman cheese made from pasteurized cow milk. Soft-ripened with a white bloomy rind, buttery texture, and earthy notes.',
    origin: 'Normandy, France',
    calories: 290,
    nutrition: { carbs: '0.5g', protein: '20g', fat: '24g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 3,
    name: 'Traditional Baguette de Campagne',
    category: 'Bakery & Pastry',
    price: 1.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 390,
    stock: 30,
    weight: '250g',
    organic: true,
    glutenFree: false,
    vegan: true,
    description: 'Traditionally baked French sourdough baguette with a thick caramelized crust and airy interior. Freshly baked every hour.',
    origin: 'In-House Bakery',
    calories: 260,
    nutrition: { carbs: '56g', protein: '8g', fat: '1.2g' },
    allergens: 'Wheat (Gluten)'
  },
  {
    id: 4,
    name: 'Bonne Maman Strawberry Jam',
    category: 'Pantry & Sweets',
    price: 2.90,
    originalPrice: 3.40,
    image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd46f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 142,
    stock: 50,
    weight: '370g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'French strawberry preserves made with only natural ingredients and pieces of sweet ripe strawberries. No artificial preservatives.',
    origin: 'Biars-sur-Cère, France',
    calories: 240,
    nutrition: { carbs: '59g', protein: '0.6g', fat: '0.1g' },
    allergens: 'None'
  },
  {
    id: 5,
    name: 'Saucisson Sec de Montagne',
    category: 'Meat & Charcuterie',
    price: 5.50,
    originalPrice: 6.20,
    image: 'https://images.unsplash.com/photo-1629726359563-54234a47064c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 176,
    stock: 18,
    weight: '250g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Traditional dry-cured pork sausage seasoned with garlic and black peppercorns. Cured slowly in the fresh air of the French Alps.',
    origin: 'Auvergne, France',
    calories: 410,
    nutrition: { carbs: '1.5g', protein: '28g', fat: '32g' },
    allergens: 'None'
  },
  {
    id: 6,
    name: 'Jambon de Paris (Sliced Ham)',
    category: 'Meat & Charcuterie',
    price: 4.80,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 110,
    stock: 22,
    weight: '150g (4 Slices)',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Traditional slow-cooked French sliced ham. Low fat, mildly seasoned, juicy texture, and perfect for Croque Monsieur.',
    origin: 'Paris, France',
    calories: 115,
    nutrition: { carbs: '1g', protein: '21g', fat: '3g' },
    allergens: 'None'
  },
  {
    id: 7,
    name: 'Château Margaux Bordeaux Wine',
    category: 'Pantry & Sweets',
    price: 28.00,
    originalPrice: 35.00,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 5.0,
    reviewsCount: 94,
    stock: 12,
    weight: '750ml',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Grand Reserve Cabernet Blend red wine. Deep ruby color, rich tannins, and tasting notes of blackcurrant, cedar, and truffles.',
    origin: 'Bordeaux, France',
    calories: 120,
    nutrition: { carbs: '3g', protein: '0g', fat: '0g' },
    allergens: 'Sulfites'
  },
  {
    id: 8,
    name: 'Evian Natural Mineral Water',
    category: 'Beverages',
    price: 1.10,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 502,
    stock: 150,
    weight: '1.5 Litres',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Pure, refreshing natural mineral water filtered naturally through the glaciers of the French Alps. Exceptionally clean tasting.',
    origin: 'Évian-les-Bains, France',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 9,
    name: 'Orangina Sparkling Citrus Drink',
    category: 'Beverages',
    price: 1.80,
    originalPrice: 2.20,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587caa90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 164,
    stock: 60,
    weight: '1.5 Litres',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Classic French sparkling orange soda drink containing real citrus pulp and juice. Shake gently before opening.',
    origin: 'Marseille, France',
    calories: 140,
    nutrition: { carbs: '34g', protein: '0.2g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 10,
    name: 'Fresh Charentais Melon',
    category: 'Fruits & Vegetables',
    price: 2.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 88,
    stock: 40,
    weight: '1 Unit',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Sweet, highly aromatic orange-fleshed cantaloupe melon harvested from sunny southern valleys. Exquisite flavor paired with Saucisson.',
    origin: 'Cavaillon, France',
    calories: 34,
    nutrition: { carbs: '8g', protein: '0.8g', fat: '0.2g' },
    allergens: 'None'
  },
  {
    id: 11,
    name: 'Tomates Coeur de Boeuf (Heirloom)',
    category: 'Fruits & Vegetables',
    price: 3.99,
    originalPrice: 4.50,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 115,
    stock: 50,
    weight: '1kg',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Large, meaty Coeur de Boeuf (Beefsteak) heirloom tomatoes. Richly sweet and fleshy, perfect for caprese or ratatouille.',
    origin: 'Provence, France',
    calories: 22,
    nutrition: { carbs: '4.8g', protein: '1g', fat: '0.2g' },
    allergens: 'None'
  },
  {
    id: 12,
    name: 'Le Petit Marseillais Olive Soap',
    category: 'Household & Hygiene',
    price: 2.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1607006342411-9a90573de4af?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 310,
    stock: 90,
    weight: '4 Pack (400g)',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Traditional Savon de Marseille made with organic olive oil. Gentle cleanser with a fresh Mediterranean herbal fragrance.',
    origin: 'Marseille, France',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 13,
    name: 'Signal Intégral 8 Toothpaste',
    category: 'Household & Hygiene',
    price: 1.90,
    originalPrice: 2.20,
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 180,
    stock: 75,
    weight: '75ml',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Complete protection toothpaste containing mineral zinc. Protects against cavities, plaque, tartar, and sensitive gums.',
    origin: 'France',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 14,
    name: 'Danone Velouté Yogurt Nature',
    category: 'Dairy & Eggs',
    price: 2.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1486887396181-e0f717cb7778?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 95,
    stock: 24,
    weight: 'Pack of 4',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Velvety, smooth natural plain yogurt made from fresh cow milk. Highly versatile for breakfast or mixed with Bonne Maman jam.',
    origin: 'France',
    calories: 85,
    nutrition: { carbs: '6g', protein: '4g', fat: '3.5g' },
    allergens: 'Milk (Lactose)'
  }
];

const DEFAULT_RECIPE_KITS = [
  {
    id: 101,
    name: 'Traditional French Ratatouille Kit',
    description: 'A classic Provençal vegetarian dinner combining sweet heirloom beef tomatoes with fresh Mediterranean zucchini and eggplant, stewed in olive oil.',
    discount: 15,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60',
    itemIds: [11], // Tomato
    instructions: [
      'Slice the Coeur de Boeuf tomatoes, eggplants, and zucchinis into thin rounds.',
      'Sauté garlic and onions in a baking dish with generous olive oil.',
      'Arrange the sliced vegetables in alternating colors in a spiral shape over the baking dish.',
      'Drizzle with olive oil, sprinkle with salt and Herbes de Provence.',
      'Cover with foil and bake at 180°C (350°F) for 40 minutes. Uncover and bake for another 20 minutes. Serve warm.'
    ]
  },
  {
    id: 102,
    name: 'Parisian Picnic Charcuterie Platter',
    description: 'An easy gourmet assembly. Crusty traditional sourdough baguette paired with savory mountain Saucisson and rich Camembert cheese, washed down with Margaux Bordeaux.',
    discount: 12,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60',
    itemIds: [2, 3, 5, 7], // Camembert, Baguette, Saucisson, Bordeaux
    instructions: [
      'Slice the Traditional Sourdough Baguette into thin crusty diagonals.',
      'Cut the Camembert de Normandie into small triangles.',
      'Slice the mountain Saucisson Sec thinly using a sharp knife.',
      'Arrange all cheeses, charcuterie, and bread slices on a wooden board. Pour the Château Margaux Bordeaux wine and enjoy.'
    ]
  }
];

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('epicure_products');
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('epicure_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('epicure_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('epicure_theme') || 'light';
  });

  const [view, setView] = useState('home'); // home, shop, profile, admin, checkout
  const [selectedProduct, setSelectedProduct] = useState(null); // for modal
  const [searchQuery, setSearchQuery] = useState('');
  const [loyaltyPoints, setLoyaltyPoints] = useState(() => {
    const saved = localStorage.getItem('epicure_loyalty');
    return saved ? parseInt(saved) : 240;
  });

  const [activeOrderTracking, setActiveOrderTracking] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('epicure_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('epicure_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('epicure_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('epicure_theme', theme);
    document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('epicure_loyalty', loyaltyPoints.toString());
  }, [loyaltyPoints]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQty = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item => item.id === productId ? { ...item, quantity: qty } : item)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addRecipeKitToCart = (kit) => {
    const kitProducts = products.filter(p => kit.itemIds.includes(p.id));
    setCart(prevCart => {
      let updatedCart = [...prevCart];
      kitProducts.forEach(product => {
        const existing = updatedCart.find(item => item.id === product.id);
        const priceToCharge = parseFloat((product.price * (1 - kit.discount / 100)).toFixed(2));
        if (existing) {
          updatedCart = updatedCart.map(item =>
            item.id === product.id 
              ? { ...item, price: priceToCharge, quantity: item.quantity + 1 } 
              : item
          );
        } else {
          updatedCart.push({ ...product, price: priceToCharge, quantity: 1, recipeDiscount: kit.discount });
        }
      });
      return updatedCart;
    });
  };

  const addProduct = (newProd) => {
    const id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const productWithId = {
      ...newProd,
      id,
      rating: 5.0,
      reviewsCount: 0,
      originalPrice: newProd.originalPrice ? parseFloat(newProd.originalPrice) : null,
      price: parseFloat(newProd.price),
      stock: parseInt(newProd.stock || 20),
      organic: !!newProd.organic,
      glutenFree: !!newProd.glutenFree,
      vegan: !!newProd.vegan,
      nutrition: newProd.nutrition || { carbs: '-', protein: '-', fat: '-' }
    };
    setProducts(prev => [productWithId, ...prev]);
  };

  const updateProduct = (updatedProd) => {
    setProducts(prev =>
      prev.map(p => p.id === updatedProd.id ? { ...p, ...updatedProd } : p)
    );
    setCart(prevCart =>
      prevCart.map(item => {
        const updated = updatedProd.id === item.id;
        if (updated) {
          return {
            ...item,
            name: updatedProd.name,
            price: parseFloat(updatedProd.price),
            image: updatedProd.image,
            weight: updatedProd.weight
          };
        }
        return item;
      })
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    removeFromCart(id);
  };

  const getUserTier = () => {
    if (loyaltyPoints >= 500) return { name: 'Platinum VIP', discount: 0.10, color: '#E5E4E2', pointsToNext: 0 };
    if (loyaltyPoints >= 200) return { name: 'Gold Club', discount: 0.05, color: '#D4AF37', pointsToNext: 500 - loyaltyPoints };
    return { name: 'Silver Member', discount: 0.00, color: '#C0C0C0', pointsToNext: 200 - loyaltyPoints };
  };

  const placeOrder = (deliveryDetails, paymentDetails, totals) => {
    const newOrder = {
      id: 'EP-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      items: [...cart],
      deliveryDetails,
      paymentDetails: {
        cardHolder: paymentDetails.cardHolder,
        cardNumber: '•••• •••• •••• ' + paymentDetails.cardNumber.slice(-4),
        type: paymentDetails.cardNumber.startsWith('4') ? 'Visa' : 'Mastercard'
      },
      totals,
      status: 'Placed',
      statusTimeline: [
        { label: 'Order Placed', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { label: 'Preparing Fresh Items', time: '', completed: false },
        { label: 'Out for Delivery', time: '', completed: false },
        { label: 'Delivered', time: '', completed: false }
      ]
    };

    const pointsEarned = Math.floor(totals.total);
    setLoyaltyPoints(prev => prev + pointsEarned);

    setProducts(prevProds =>
      prevProds.map(p => {
        const cartItem = cart.find(item => item.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderTracking(newOrder);
    clearCart();
    setView('profile');
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const timelineIndex = {
            'Placed': 0,
            'Preparing': 1,
            'Out for Delivery': 2,
            'Delivered': 3
          }[nextStatus];

          const updatedTimeline = order.statusTimeline.map((step, idx) => {
            if (idx <= timelineIndex) {
              return { ...step, completed: true, time: step.time || timestamp };
            }
            return step;
          });

          const updatedOrder = {
            ...order,
            status: nextStatus,
            statusTimeline: updatedTimeline
          };

          if (activeOrderTracking && activeOrderTracking.id === orderId) {
            setActiveOrderTracking(updatedOrder);
          }

          return updatedOrder;
        }
        return order;
      })
    );
  };

  return (
    <AppContext.Provider value={{
      products,
      recipeKits: DEFAULT_RECIPE_KITS,
      cart,
      orders,
      theme,
      view,
      selectedProduct,
      searchQuery,
      loyaltyPoints,
      activeOrderTracking,
      userTier: getUserTier(),
      setView,
      setSelectedProduct,
      setSearchQuery,
      toggleTheme,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      addRecipeKitToCart,
      addProduct,
      updateProduct,
      deleteProduct,
      placeOrder,
      updateOrderStatus,
      setActiveOrderTracking
    }}>
      {children}
    </AppContext.Provider>
  );
};
