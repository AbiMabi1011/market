import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Kotmale Fresh Premium Milk',
    category: 'Dairy & Eggs',
    price: 2.80,
    originalPrice: 3.20,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 150,
    stock: 40,
    weight: '1 Litre',
    organic: true,
    glutenFree: true,
    vegan: false,
    description: '100% pure pasteurized fresh milk sourced from local dairy farms in the hill country. Rich in calcium and essential vitamins.',
    origin: 'Ambewela, Sri Lanka',
    calories: 62,
    nutrition: { carbs: '4.8g', protein: '3.2g', fat: '3.5g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 2,
    name: 'Anchor Full Cream Milk Powder',
    category: 'Dairy & Eggs',
    price: 7.90,
    originalPrice: 8.50,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 340,
    stock: 25,
    weight: '400g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Creamy full cream milk powder fortified with vitamins A and D. A household staple for rich tea and morning milk.',
    origin: 'New Zealand',
    calories: 496,
    nutrition: { carbs: '38g', protein: '26g', fat: '27g' },
    allergens: 'Milk (Lactose)'
  },
  {
    id: 3,
    name: 'Astra Margarine Fat Spread',
    category: 'Dairy & Eggs',
    price: 2.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.6,
    reviewsCount: 190,
    stock: 30,
    weight: '250g',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Enriched with Vitamin A and D, Astra is perfect for spreading on bread, baking soft cakes, and cooking local delights.',
    origin: 'Local Production',
    calories: 720,
    nutrition: { carbs: '0.1g', protein: '0g', fat: '80g' },
    allergens: 'None'
  },
  {
    id: 4,
    name: 'Cargills Magic Vanilla Ice Cream',
    category: 'Frozen Foods',
    price: 3.50,
    originalPrice: 4.20,
    image: 'https://images.unsplash.com/photo-1560008511-11c63416e52d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 220,
    stock: 18,
    weight: '1 Litre',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Rich, creamy vanilla ice cream made with real fresh milk. A delightful dessert for the whole family.',
    origin: 'Sri Lanka',
    calories: 200,
    nutrition: { carbs: '24g', protein: '3.5g', fat: '11g' },
    allergens: 'Milk'
  },
  {
    id: 5,
    name: 'Premium Keeri Samba Rice',
    category: 'Pantry & Rice',
    price: 4.90,
    originalPrice: 5.50,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 420,
    stock: 100,
    weight: '5kg',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Superfine grain, aromatic aged Keeri Samba rice. Non-sticky, fluffy, and ideal for daily curries and celebratory biryanis.',
    origin: 'Polonnaruwa, Sri Lanka',
    calories: 350,
    nutrition: { carbs: '78g', protein: '7g', fat: '0.6g' },
    allergens: 'None'
  },
  {
    id: 6,
    name: 'Cargills Quality Fresh Chicken Curry Cut',
    category: 'Meat & Seafood',
    price: 6.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 185,
    stock: 15,
    weight: '1kg',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Freshly processed, skinless chicken curry cuts. Triple washed, hygienically packaged, and kept chilled at optimal temperatures.',
    origin: 'Local Poultry Farms',
    calories: 165,
    nutrition: { carbs: '0g', protein: '31g', fat: '3.6g' },
    allergens: 'None'
  },
  {
    id: 7,
    name: 'Fresh Yellowfin Tuna (Kelawalla) Steaks',
    category: 'Meat & Seafood',
    price: 12.00,
    originalPrice: 14.50,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 95,
    stock: 10,
    weight: '500g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Premium wild-caught Yellowfin Tuna steaks. Rich in omega-3, firm texture, and perfect for hot Sri Lankan ambul thiyal curry.',
    origin: 'Negombo, Sri Lanka',
    calories: 130,
    nutrition: { carbs: '0g', protein: '28g', fat: '0.6g' },
    allergens: 'Fish'
  },
  {
    id: 8,
    name: 'Watawala Kahata Tea Dust',
    category: 'Beverages',
    price: 2.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 290,
    stock: 60,
    weight: '200g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Strong, premium Ceylon tea dust. Delivers a thick golden brew with an intense aroma, making it the perfect base for milk tea.',
    origin: 'Central Highlands, Sri Lanka',
    calories: 2,
    nutrition: { carbs: '0.2g', protein: '0.1g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 9,
    name: 'Dilmah Premium Ceylon Tea Bags',
    category: 'Beverages',
    price: 3.80,
    originalPrice: 4.50,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 153,
    stock: 45,
    weight: '50 Bags',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Single-origin pure Ceylon tea grown, harvested, and packaged at source. A smooth, brisk black tea of outstanding quality.',
    origin: 'Dilmah Estates, Sri Lanka',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 10,
    name: 'Fresh Organic Coconut (Pol)',
    category: 'Fruits & Vegetables',
    price: 0.90,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 500,
    stock: 150,
    weight: '1 Unit',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Freshly husked premium coconut. Perfect for grating to make fresh pol sambol or extracting thick milk for creamy curries.',
    origin: 'Kurunegala, Sri Lanka',
    calories: 354,
    nutrition: { carbs: '15g', protein: '3.3g', fat: '33g' },
    allergens: 'None'
  },
  {
    id: 11,
    name: 'Nuwara Eliya Fresh Leeks',
    category: 'Fruits & Vegetables',
    price: 1.60,
    originalPrice: 1.99,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.6,
    reviewsCount: 114,
    stock: 80,
    weight: '500g',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Crisp, sweet, and mild leeks grown in the cool soils of Nuwara Eliya. Excellent for stir-fries, soups, and fried rice.',
    origin: 'Nuwara Eliya, Sri Lanka',
    calories: 30,
    nutrition: { carbs: '7g', protein: '0.8g', fat: '0.1g' },
    allergens: 'None'
  },
  {
    id: 12,
    name: 'Local Premium Red Bananas',
    category: 'Fruits & Vegetables',
    price: 1.90,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 132,
    stock: 70,
    weight: '1kg',
    organic: true,
    glutenFree: true,
    vegan: true,
    description: 'Sweet, creamy, and highly nutritious local red bananas. Rich in potassium, vitamin C, and fiber with a raspberry-like sweetness.',
    origin: 'Kegalle, Sri Lanka',
    calories: 89,
    nutrition: { carbs: '23g', protein: '1.1g', fat: '0.3g' },
    allergens: 'None'
  },
  {
    id: 13,
    name: 'Kist Pure Tomato Sauce',
    category: 'Pantry & Rice',
    price: 1.80,
    originalPrice: 2.10,
    image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd46f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 128,
    stock: 45,
    weight: '400g',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Made from fresh, sun-ripened tomatoes sourced from local farmers. The perfect tangy dip for snacks and cooking helper.',
    origin: 'Cargills Agribusiness',
    calories: 100,
    nutrition: { carbs: '24g', protein: '1.2g', fat: '0.1g' },
    allergens: 'None'
  },
  {
    id: 14,
    name: 'Sunlight Lemon Fresh Soap',
    category: 'Household',
    price: 0.90,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1607006342411-9a90573de4af?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 650,
    stock: 200,
    weight: '120g',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Sri Lanka’s most trusted laundry and dish soap. Infused with fresh lemon fragrance to cut grease and clean dirt easily.',
    origin: 'Local Manufacture',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 15,
    name: 'Signal Cavity Protection Toothpaste',
    category: 'Health & Personal Care',
    price: 1.50,
    originalPrice: 1.80,
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 380,
    stock: 120,
    weight: '120g',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Contains active micro-calcium and fluoride to fight cavities, strengthen enamel, and give long-lasting fresh breath.',
    origin: 'Local Manufacture',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 16,
    name: 'Harpic Active Fresh Toilet Cleaner',
    category: 'Household',
    price: 2.80,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.6,
    reviewsCount: 145,
    stock: 50,
    weight: '500ml',
    organic: false,
    glutenFree: true,
    vegan: true,
    description: 'Powerful disinfectant gel toilet cleaner. Kills 99.9% of germs, removes tough stains, and leaves a fresh mountain pine scent.',
    origin: 'Local Manufacture',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 17,
    name: 'Cheramy Baby Soap Fragrant',
    category: 'Baby Care',
    price: 1.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 310,
    stock: 80,
    weight: '100g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Mild baby soap infused with natural floral extracts. Clinically tested to keep your baby’s delicate skin soft, clean, and smelling fresh.',
    origin: 'Local Manufacture',
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: 'None'
  },
  {
    id: 18,
    name: 'Kotmale Cheddar Cheese Pack',
    category: 'Dairy & Eggs',
    price: 4.50,
    originalPrice: 4.99,
    image: 'https://images.unsplash.com/photo-1486887396181-e0f717cb7778?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 114,
    stock: 22,
    weight: '200g',
    organic: false,
    glutenFree: true,
    vegan: false,
    description: 'Creamy, rich Cheddar cheese slices made from fresh Cow milk. Melt-in-mouth textures ideal for sandwiches, burgers, and roti fillings.',
    origin: 'Kotmale Dairy, Sri Lanka',
    calories: 390,
    nutrition: { carbs: '1.3g', protein: '24g', fat: '32g' },
    allergens: 'Milk (Lactose)'
  }
];

const DEFAULT_RECIPE_KITS = [
  {
    id: 101,
    name: 'Classic Sri Lankan Chicken Curry & Samba Rice',
    description: 'An everyday Sri Lankan meal package featuring aromatic Keeri Samba rice served with hot, spicy chicken curry prepared with fresh Kurunegala coconut milk.',
    discount: 15,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=60',
    itemIds: [5, 6, 10], // Samba Rice, Chicken, Coconut
    instructions: [
      'Wash Keeri Samba rice twice and cook in a rice cooker with 1.5 cups of water per cup of rice.',
      'Cut chicken into medium pieces, marinate with curry powder, chili, turmeric, ginger garlic paste, and salt.',
      'Grate the fresh coconut and extract thick first milk and thin second milk.',
      'Heat oil in a pan, sauté curry leaves, pandan (rampe), onions. Add chicken and fry for 5 mins.',
      'Add thin coconut milk, cover and simmer. Finish by stirring in the thick coconut milk. Serve hot with rice.'
    ]
  },
  {
    id: 102,
    name: 'Red Banana & Vanilla Ice Cream Dessert Bowl',
    description: 'A classic, kid-friendly dessert combining sweet local red bananas with cold scoops of vanilla fresh ice cream.',
    discount: 10,
    image: 'https://images.unsplash.com/photo-1560008511-11c63416e52d?w=500&auto=format&fit=crop&q=60',
    itemIds: [4, 12], // Ice Cream, Red Bananas
    instructions: [
      'Peel and slice local red bananas into neat round wheels.',
      'Scoop two generous balls of vanilla fresh ice cream into a glass serving bowl.',
      'Arrange sliced red bananas around the ice cream, garnish with grated chocolate if desired, and serve chilled.'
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
