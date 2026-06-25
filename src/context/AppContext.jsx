import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Artisanal Honey Truffle Goat Cheese',
    category: 'Dairy & Cheese',
    price: 12.50,
    originalPrice: 15.00,
    image: 'https://images.unsplash.com/photo-1486887396181-e0f717cb7778?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 128,
    stock: 24,
    weight: '250g',
    organic: true,
    glutenFree: true,
    vegan: false,
    description: 'Creamy, tangy artisanal goat cheese blended with premium black summer truffle and organic wildflower honey. Perfect for charcuterie boards.',
    origin: 'Provence, France',
    calories: 290,
    nutrition: { carbs: '8g', protein: '14g', fat: '22g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 2,
    name: 'Dry-Aged Wagyu Ribeye Steak',
    category: 'Meat & Seafood',
    price: 54.00,
    originalPrice: 65.00,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 5.0,
    reviewsCount: 84,
    stock: 12,
    weight: '400g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'A5 grade Japanese Wagyu beef ribeye steak, aged for 28 days. Spectacular marbling, incredibly tender texture, and a rich, buttery flavor.',
    origin: 'Kobe, Japan',
    calories: 820,
    nutrition: { carbs: '0g', protein: '68g', fat: '62g' },
    allergens: 'None'
  },
  {
    id: 3,
    name: 'Organic Heirloom Tomatoes',
    category: 'Fruits & Vegetables',
    price: 6.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 215,
    stock: 80,
    weight: '1kg',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Sweet, juicy multi-colored organic heirloom tomatoes freshly harvested from local sustainable farms. Vibrant in taste and color.',
    origin: 'Napa Valley, California',
    calories: 22,
    nutrition: { carbs: '4.8g', protein: '1g', fat: '0.2g' },
    allergens: 'None'
  },
  {
    id: 4,
    name: 'Artisanal Sourdough Bread',
    category: 'Bakery & Pastry',
    price: 7.50,
    originalPrice: 8.50,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 340,
    stock: 15,
    weight: '600g',
    organic: true,
    glutenFree: false,
    vegan: true,
    description: 'Traditionally fermented sourdough loaf with a crispy caramelized crust and a soft, airy, tangily delicious interior.',
    origin: 'San Francisco, USA',
    calories: 250,
    nutrition: { carbs: '49g', protein: '9g', fat: '1.5g' },
    allergens: 'Wheat (Gluten)'
  },
  {
    id: 5,
    name: 'Cold-Pressed Ceremonial Matcha',
    category: 'Organic & Wellness',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 92,
    stock: 45,
    weight: '80g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Ceremonial grade organic Japanese matcha green tea powder. Stone-ground and rich in L-theanine and powerful antioxidants.',
    origin: 'Uji, Kyoto, Japan',
    calories: 10,
    nutrition: { carbs: '1.2g', protein: '1g', fat: '0.1g' },
    allergens: 'None'
  },
  {
    id: 6,
    name: 'Wild-Caught Alaskan King Salmon',
    category: 'Meat & Seafood',
    price: 32.00,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 114,
    stock: 18,
    weight: '350g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Sustainably wild-caught Alaskan King Salmon fillet. Rich in healthy omega-3 fatty acids, with a firm texture and buttery flavor profile.',
    origin: 'Juneau, Alaska',
    calories: 410,
    nutrition: { carbs: '0g', protein: '46g', fat: '25g' },
    allergens: 'Fish'
  },
  {
    id: 7,
    name: 'Cold-Pressed Royal Green Juice',
    category: 'Organic & Wellness',
    price: 8.90,
    originalPrice: 9.90,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587caa90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.6,
    reviewsCount: 75,
    stock: 50,
    weight: '500ml',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Fresh organic spinach, kale, green apple, cucumber, celery, ginger, and lemon cold-pressed together for maximum vitamin retention.',
    origin: 'Local Farms',
    calories: 120,
    nutrition: { carbs: '26g', protein: '3g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 8,
    name: 'Premium Extra Virgin Olive Oil',
    category: 'Pantry & Wine',
    price: 29.00,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 153,
    stock: 30,
    weight: '750ml',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'First cold press extra virgin olive oil made from single-origin hand-picked organic olives. Rich olive aroma with a slightly peppery finish.',
    origin: 'Tuscany, Italy',
    calories: 120,
    nutrition: { carbs: '0g', protein: '0g', fat: '14g' },
    allergens: 'None'
  },
  {
    id: 9,
    name: 'Belgian Truffle Assortment',
    category: 'Bakery & Pastry',
    price: 18.00,
    originalPrice: 22.00,
    image: 'https://images.unsplash.com/photo-1548907040-4d42b52125ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 66,
    stock: 2,
    weight: '200g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'A decadent collection of hand-rolled Belgian dark chocolate truffles, filled with silky smooth chocolate ganache and dusted with premium cocoa.',
    origin: 'Brussels, Belgium',
    calories: 540,
    nutrition: { carbs: '45g', protein: '6g', fat: '38g' },
    allergens: 'Soy, Milk'
  },
  {
    id: 10,
    name: 'Fresh Organic Avocados',
    category: 'Fruits & Vegetables',
    price: 7.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 302,
    stock: 90,
    weight: '4 Pack',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Creamy Hass avocados grown organically. High in monounsaturated fats, dietary fiber, and vitamins. Perfect for salads and toast.',
    origin: 'Michoacán, Mexico',
    calories: 160,
    nutrition: { carbs: '8.5g', protein: '2g', fat: '15g' },
    allergens: 'None'
  },
  {
    id: 11,
    name: 'Grand Reserve Cabernet Sauvignon',
    category: 'Pantry & Wine',
    price: 45.00,
    originalPrice: 55.00,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 96,
    stock: 15,
    weight: '750ml',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Full-bodied, complex red wine featuring rich aromas of black cherries, cassis, and roasted coffee beans. Aged for 18 months in French oak.',
    origin: 'Napa Valley, California',
    calories: 125,
    nutrition: { carbs: '3.8g', protein: '0.1g', fat: '0g' },
    allergens: 'Sulfites'
  },
  {
    id: 12,
    name: 'French Camembert le Châtelain',
    category: 'Dairy & Cheese',
    price: 14.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1534008757030-27299c4371b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 78,
    stock: 22,
    weight: '250g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Authentic Norman cheese made from pasteurized cow milk. Soft-ripened with a white bloomy rind, buttery texture, and earthy mushroom details.',
    origin: 'Normandy, France',
    calories: 290,
    nutrition: { carbs: '0.5g', protein: '20g', fat: '24g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 13,
    name: 'Organic Sweet Alphonso Mangoes',
    category: 'Fruits & Vegetables',
    price: 9.99,
    originalPrice: 12.00,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 167,
    stock: 60,
    weight: '3 Pack',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Prized for their sunshine-yellow color, velvety fiber-free pulp, and intensely sweet nectar aroma. Handpicked on organic farms.',
    origin: 'Ratnagiri, India',
    calories: 60,
    nutrition: { carbs: '15g', protein: '0.8g', fat: '0.3g' },
    allergens: 'None'
  },
  {
    id: 14,
    name: 'Freshly Baked Butter Croissants',
    category: 'Bakery & Pastry',
    price: 6.00,
    originalPrice: 7.50,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 280,
    stock: 10,
    weight: 'Pack of 4',
    organic: false,
    glutenFree: false,
    vegan: false,
    description: 'Flaky, buttery, and golden-brown croissants freshly baked every morning. Made with high-quality French churned butter.',
    origin: 'In-House Bakery',
    calories: 272,
    nutrition: { carbs: '28g', protein: '5g', fat: '15g' },
    allergens: 'Wheat, Milk, Eggs'
  },
  {
    id: 15,
    name: 'Himalayan Pink Rock Salt Grinder',
    category: 'Pantry & Wine',
    price: 7.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1608797178974-15b35a61d121?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.6,
    reviewsCount: 112,
    stock: 40,
    weight: '200g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Coarse pure Himalayan pink salt crystals in an adjustable ceramic grinder. Rich in trace minerals and natural mineral depth.',
    origin: 'Kewra, Pakistan',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 16,
    name: 'Organic Cold Brew Coffee Concentrate',
    category: 'Organic & Wellness',
    price: 11.50,
    originalPrice: 13.99,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 145,
    stock: 35,
    weight: '1 Litre',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Slow-steeped for 18 hours using single-origin organic Colombian Arabica beans. Rich, ultra-smooth coffee with low acidity.',
    origin: 'Medellín, Colombia',
    calories: 5,
    nutrition: { carbs: '0.9g', protein: '0.1g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 17,
    name: 'Wild Mediterranean Seabass (Branzino)',
    category: 'Meat & Seafood',
    price: 28.00,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 62,
    stock: 8,
    weight: '500g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Whole scaled and gutted wild Mediterranean Seabass. Sweet, delicate white meat with a fine, flaky texture. Perfect for roasting.',
    origin: 'Aegean Sea, Greece',
    calories: 240,
    nutrition: { carbs: '0g', protein: '38g', fat: '8.5g' },
    allergens: 'Fish'
  },
  {
    id: 18,
    name: '12-Year Aged Italian Balsamic Vinegar',
    category: 'Pantry & Wine',
    price: 34.00,
    originalPrice: 42.00,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 88,
    stock: 14,
    weight: '250ml',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Aceto Balsamico Tradizionale, aged in oak and cherry wood casks. Thick, syrupy consistency with a sweet-sour complex complexity.',
    origin: 'Modena, Italy',
    calories: 60,
    nutrition: { carbs: '15g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 19,
    name: 'Organic Gluten-Free Quinoa Granola',
    category: 'Organic & Wellness',
    price: 8.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 130,
    stock: 42,
    weight: '400g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Crispy clusters of puffed quinoa, organic rolled oats, toasted pumpkin seeds, and almonds sweetened lightly with maple syrup.',
    origin: 'Local Bakery partner',
    calories: 380,
    nutrition: { carbs: '54g', protein: '11g', fat: '12g' },
    allergens: 'Almonds'
  },
  {
    id: 20,
    name: 'Premium Prosciutto di Parma',
    category: 'Meat & Seafood',
    price: 16.99,
    originalPrice: 19.99,
    image: 'https://images.unsplash.com/photo-1629726359563-54234a47064c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 104,
    stock: 20,
    weight: '150g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'All-natural cured ham, thinly sliced. Aged for 18 months under strict D.O.P certification. Delicate, salty, and melt-in-the-mouth.',
    origin: 'Parma, Italy',
    calories: 220,
    nutrition: { carbs: '0.3g', protein: '25g', fat: '13g' },
    allergens: 'None'
  },
  {
    id: 21,
    name: 'Artisanal Blue Stilton Cheese',
    category: 'Dairy & Cheese',
    price: 13.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1486887396181-e0f717cb7778?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 54,
    stock: 16,
    weight: '200g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Rich, creamy blue Stilton characterized by delicate blue veining, crumbly texture, and deep, complex, savory flavor notes.',
    origin: 'Nottinghamshire, UK',
    calories: 360,
    nutrition: { carbs: '2g', protein: '19g', fat: '31g' },
    allergens: 'Milk'
  },
  {
    id: 22,
    name: 'Organic Sweet Fresh Strawberries',
    category: 'Fruits & Vegetables',
    price: 5.50,
    originalPrice: 6.99,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 198,
    stock: 75,
    weight: '450g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Luscious, vibrant red strawberries bursting with sweet berry juice. Cultivated organically and handpicked at optimal ripeness.',
    origin: 'Watsonville, California',
    calories: 32,
    nutrition: { carbs: '7.7g', protein: '0.7g', fat: '0.3g' },
    allergens: 'None'
  }
];

const DEFAULT_RECIPE_KITS = [
  {
    id: 101,
    name: 'Premium Truffle Mushroom & Cheese Sourdough Flatbread',
    description: 'A gourmet lunch recipe combining artisan sourdough, creamy honey truffle goat cheese, and fresh heirloom tomatoes, drizzled with premium Tuscan olive oil.',
    discount: 15,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    itemIds: [1, 3, 4, 8],
    instructions: [
      'Preheat oven to 200°C (390°F). Slice sourdough bread into thick slices.',
      'Drizzle artisanal olive oil lightly over bread slices and bake for 5 mins until toasted.',
      'Slice heirloom tomatoes thinly and place on top of toast.',
      'Crumble the honey truffle goat cheese generously over the tomatoes.',
      'Return to oven for 3 minutes until cheese is soft and slightly warm. Serve immediately.'
    ]
  },
  {
    id: 102,
    name: 'Seared King Salmon with Fresh Tomatoes & Greens',
    description: 'An elegant, keto-friendly dinner featuring crispy skin wild Alaskan King Salmon paired with organic heirloom tomatoes, fresh greens, and cold-pressed olive oil.',
    discount: 12,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    itemIds: [6, 3, 8],
    instructions: [
      'Pat the Alaskan King Salmon fillets completely dry with a paper towel and season with sea salt.',
      'Heat 1 tbsp of Premium Olive Oil in a pan over medium-high heat.',
      'Place salmon skin-side down and sear for 4 minutes until skin is crispy.',
      'Flip salmon and cook for another 2-3 minutes. Remove from heat.',
      'Plate alongside sliced heirloom tomatoes, drizzled with olive oil and fresh pepper.'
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
