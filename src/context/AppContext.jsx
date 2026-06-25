import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: {
      en: 'Président Demi-Sel Butter',
      fr: 'Beurre Président Demi-Sel',
      ta: 'பிரசிடென்ட் அரை-உப்பு வெண்ணெய்'
    },
    category: {
      en: 'Dairy & Eggs',
      fr: 'Produits Laitiers & Œufs',
      ta: 'பால் & முட்டை'
    },
    price: 3.20,
    originalPrice: 3.60,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 154,
    stock: 35,
    weight: {
      en: '250g',
      fr: '250g',
      ta: '250 கிராம்'
    },
    organic: false,
    glutenFree: true,
    vegan: false,
    description: {
      en: 'Charentes-Poitou churned butter with salt crystals (demi-sel). Rich, creamy texture ideal for spread on morning baguettes.',
      fr: 'Beurre baratté de Charentes-Poitou aux cristaux de sel (demi-sel). Texture riche et crémeuse idéale pour tartiner sur les baguettes du matin.',
      ta: 'உப்பு படிகங்களுடன் கூடிய வெண்ணெய். காலை நேர ரொட்டிகளில் தடவி சாப்பிட ஏற்ற பணக்கார, மென்மையான அமைப்பு.'
    },
    origin: {
      en: 'Brittany, France',
      fr: 'Bretagne, France',
      ta: 'பிரிட்டானி, பிரான்ஸ்'
    },
    calories: 720,
    nutrition: { carbs: '0.1g', protein: '0.6g', fat: '80g' },
    allergens: {
      en: 'Milk (Lactose)',
      fr: 'Lait (Lactose)',
      ta: 'பால் (லாக்டோஸ்)'
    }
  },
  {
    id: 2,
    name: {
      en: 'Président Camembert de Normandie',
      fr: 'Camembert de Normandie Président',
      ta: 'பிரசிடென்ட் கேமம்பெர்ட் சீஸ்'
    },
    category: {
      en: 'Dairy & Eggs',
      fr: 'Produits Laitiers & Œufs',
      ta: 'பால் & முட்டை'
    },
    price: 4.50,
    originalPrice: 4.99,
    image: 'https://images.unsplash.com/photo-1534008757030-27299c4371b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 215,
    stock: 20,
    weight: {
      en: '250g',
      fr: '250g',
      ta: '250 கிராம்'
    },
    organic: false,
    glutenFree: true,
    vegan: false,
    description: {
      en: 'Authentic Norman cheese made from pasteurized cow milk. Soft-ripened with a white bloomy rind, buttery texture, and earthy notes.',
      fr: 'Authentique fromage normand au lait de vache pasteurisé. Pâte molle à croûte fleurie blanche, texture beurrée et notes de terroir.',
      ta: 'பசுவின் பாலில் இருந்து தயாரிக்கப்படும் உண்மையான நார்மன் சீஸ். மென்மையான அமைப்பு, வெண்ணெய் போன்ற சுவை மற்றும் மண் வாசனை கொண்டது.'
    },
    origin: {
      en: 'Normandy, France',
      fr: 'Normandie, France',
      ta: 'நார்மண்டி, பிரான்ஸ்'
    },
    calories: 290,
    nutrition: { carbs: '0.5g', protein: '20g', fat: '24g' },
    allergens: {
      en: 'Milk (Lactose)',
      fr: 'Lait (Lactose)',
      ta: 'பால் (லாக்டோஸ்)'
    }
  },
  {
    id: 3,
    name: {
      en: 'Traditional Baguette de Campagne',
      fr: 'Baguette de Campagne Traditionnelle',
      ta: 'பாரம்பரிய பிரஞ்சு ரொட்டி (பக்கெட்)'
    },
    category: {
      en: 'Bakery & Pastry',
      fr: 'Boulangerie & Pâtisserie',
      ta: 'ரொட்டி & பேஸ்ட்ரி'
    },
    price: 1.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 390,
    stock: 30,
    weight: {
      en: '250g',
      fr: '250g',
      ta: '250 கிராம்'
    },
    organic: true,
    glutenFree: false,
    vegan: true,
    description: {
      en: 'Traditionally baked French sourdough baguette with a thick caramelized crust and airy interior. Freshly baked every hour.',
      fr: 'Baguette de campagne traditionnelle au levain cuite sur sole, avec une croûte caramélisée épaisse et une mie aérée. Cuit sur place toutes les heures.',
      ta: 'தடிமனான மொறுமொறுப்பான மேல் பகுதி மற்றும் மென்மையான உட்பகுதியைக் கொண்ட பாரம்பரிய பிரஞ்சு ரொட்டி. ஒவ்வொரு மணிநேரமும் புதிதாக சுடப்படுகிறது.'
    },
    origin: {
      en: 'In-House Bakery',
      fr: 'Boulangerie Interne',
      ta: 'எங்கள் சொந்த பேக்கரி'
    },
    calories: 260,
    nutrition: { carbs: '56g', protein: '8g', fat: '1.2g' },
    allergens: {
      en: 'Wheat (Gluten)',
      fr: 'Blé (Gluten)',
      ta: 'கோதுமை (பசையம்)'
    }
  },
  {
    id: 4,
    name: {
      en: 'Bonne Maman Strawberry Jam',
      fr: 'Confiture de Fraises Bonne Maman',
      ta: 'பொன் மாமன் ஸ்ட்ராபெரி ஜாம்'
    },
    category: {
      en: 'Pantry & Sweets',
      fr: 'Épicerie & Confiserie',
      ta: 'மளிகை & இனிப்புகள்'
    },
    price: 2.90,
    originalPrice: 3.40,
    image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd46f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 142,
    stock: 50,
    weight: {
      en: '370g',
      fr: '370g',
      ta: '370 கிராம்'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'French strawberry preserves made with only natural ingredients and pieces of sweet ripe strawberries. No artificial preservatives.',
      fr: 'Préparation de fraises françaises élaborée avec des ingrédients naturels et de vrais morceaux de fraises mûres sucrées. Sans conservateur artificiel.',
      ta: 'இயற்கையான பொருட்கள் மற்றும் பழுத்த ஸ்ட்ராபெரி துண்டுகளைக் கொண்டு தயாரிப்பட்ட பிரஞ்சு ஜாம். செயற்கை பாதுகாப்பு பொருட்கள் இல்லை.'
    },
    origin: {
      en: 'Biars-sur-Cère, France',
      fr: 'Biars-sur-Cère, France',
      ta: 'பியார்ஸ்-சுர்-செர், பிரான்ஸ்'
    },
    calories: 240,
    nutrition: { carbs: '59g', protein: '0.6g', fat: '0.1g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 5,
    name: {
      en: 'Saucisson Sec de Montagne',
      fr: 'Saucisson Sec de Montagne',
      ta: 'மலை சாசிசன் உலர்ந்த இறைச்சி'
    },
    category: {
      en: 'Meat & Charcuterie',
      fr: 'Viandes & Charcuterie',
      ta: 'இறைச்சி & சார்குட்டரி'
    },
    price: 5.50,
    originalPrice: 6.20,
    image: 'https://images.unsplash.com/photo-1629726359563-54234a47064c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.9,
    reviewsCount: 176,
    stock: 18,
    weight: {
      en: '250g',
      fr: '250g',
      ta: '250 கிராம்'
    },
    organic: false,
    glutenFree: true,
    vegan: false,
    description: {
      en: 'Traditional dry-cured pork sausage seasoned with garlic and black peppercorns. Cured slowly in the fresh air of the French Alps.',
      fr: 'Saucisson sec traditionnel de porc assaisonné d\'ail et de grains de poivre noir. Séché lentement à l\'air frais des Alpes françaises.',
      ta: 'பூண்டு மற்றும் மிளகு சேர்த்து பதப்படுத்தப்பட்ட பாரம்பரிய பன்றி இறைச்சி தொத்திறைச்சி. ஆல்ப்ஸ் மலையின் குளிர்ந்த காற்றில் மெதுவாக உலர்த்தப்பட்டது.'
    },
    origin: {
      en: 'Auvergne, France',
      fr: 'Auvergne, France',
      ta: 'ஓவெர்னே, பிரான்ஸ்'
    },
    calories: 410,
    nutrition: { carbs: '1.5g', protein: '28g', fat: '32g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 6,
    name: {
      en: 'Jambon de Paris (Sliced Ham)',
      fr: 'Jambon de Paris Supérieur (Tranches)',
      ta: 'பாரிஸ் ஹாம் (நறுக்கிய இறைச்சி)'
    },
    category: {
      en: 'Meat & Charcuterie',
      fr: 'Viandes & Charcuterie',
      ta: 'இறைச்சி & சார்குட்டரி'
    },
    price: 4.80,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 110,
    stock: 22,
    weight: {
      en: '150g (4 Slices)',
      fr: '150g (4 Tranches)',
      ta: '150 கிராம் (4 துண்டுகள்)'
    },
    organic: false,
    glutenFree: true,
    vegan: false,
    description: {
      en: 'Traditional slow-cooked French sliced ham. Low fat, mildly seasoned, juicy texture, and perfect for Croque Monsieur.',
      fr: 'Jambon cuit traditionnel de Paris. Faible en gras, délicatement assaisonné, texture juteuse, parfait pour un Croque-Monsieur.',
      ta: 'பாரம்பரிய முறையில் மெதுவாக சமைக்கப்பட்ட பிரஞ்சு நறுக்கிய இறைச்சி. குறைந்த கொழுப்பு, மென்மையான சுவை கொண்டது.'
    },
    origin: {
      en: 'Paris, France',
      fr: 'Paris, France',
      ta: 'பாரிஸ், பிரான்ஸ்'
    },
    calories: 115,
    nutrition: { carbs: '1g', protein: '21g', fat: '3g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 7,
    name: {
      en: 'Château Margaux Bordeaux Wine',
      fr: 'Château Margaux Grand Vin Bordeaux',
      ta: 'ஷாடோ மார்கோஸ் போர்டோ ஒயின்'
    },
    category: {
      en: 'Pantry & Sweets',
      fr: 'Épicerie & Confiserie',
      ta: 'மளிகை & இனிப்புகள்'
    },
    price: 28.00,
    originalPrice: 35.00,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 5.0,
    reviewsCount: 94,
    stock: 12,
    weight: {
      en: '750ml',
      fr: '750ml',
      ta: '750 மிலி'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Grand Reserve Cabernet Blend red wine. Deep ruby color, rich tannins, and tasting notes of blackcurrant, cedar, and truffles.',
      fr: 'Grand Vin rouge millésimé, assemblage de cabernet. Robe rubis profond, tanins riches et notes aromatiques de cassis, de cèdre et de truffes.',
      ta: 'பிரீமியம் ரக சிகப்பு ஒயின். ஆழமான ரூபி நிறம், சிறந்த சுவை மற்றும் பிளாக் கரண்ட், சிடார் மற்றும் காளான்களின் சுவை குறிப்புகள் கொண்டது.'
    },
    origin: {
      en: 'Bordeaux, France',
      fr: 'Bordeaux, France',
      ta: 'போர்டோ, பிரான்ஸ்'
    },
    calories: 120,
    nutrition: { carbs: '3g', protein: '0g', fat: '0g' },
    allergens: {
      en: 'Sulfites',
      fr: 'Sulfites',
      ta: 'சல்பைட்டுகள்'
    }
  },
  {
    id: 8,
    name: {
      en: 'Evian Natural Mineral Water',
      fr: 'Eau Minérale Naturelle Evian',
      ta: 'எவியன் இயற்கை கனிம நீர்'
    },
    category: {
      en: 'Beverages',
      fr: 'Boissons',
      ta: 'பானங்கள்'
    },
    price: 1.10,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 502,
    stock: 150,
    weight: {
      en: '1.5 Litres',
      fr: '1,5 Litre',
      ta: '1.5 லிட்டர்'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Pure, refreshing natural mineral water filtered naturally through the glaciers of the French Alps. Exceptionally clean tasting.',
      fr: 'Eau minérale naturelle pure et rafraîchissante, filtrée naturellement à travers les glaciers des Alpes françaises. Goût exceptionnellement pur.',
      ta: 'பிரஞ்சு ஆல்ப்ஸ் மலை பனிப்பாறைகள் வழியாக இயற்கையாக வடிகட்டப்பட்ட தூய, புத்துணர்ச்சியூட்டும் கனிம நீர்.'
    },
    origin: {
      en: 'Évian-les-Bains, France',
      fr: 'Évian-les-Bains, France',
      ta: 'எவியன்-லெஸ்-பெய்ன்ஸ், பிரான்ஸ்'
    },
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 9,
    name: {
      en: 'Orangina Sparkling Citrus Drink',
      fr: 'Orangina Boisson Gazeuse aux Agrumes',
      ta: 'ஆரஞ்சினா ஸ்பார்க்லிங் சிட்ரஸ் பானம்'
    },
    category: {
      en: 'Beverages',
      fr: 'Boissons',
      ta: 'பானங்கள்'
    },
    price: 1.80,
    originalPrice: 2.20,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587caa90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 164,
    stock: 60,
    weight: {
      en: '1.5 Litres',
      fr: '1,5 Litre',
      ta: '1.5 லிட்டர்'
    },
    organic: false,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Classic French sparkling orange soda drink containing real citrus pulp and juice. Shake gently before opening.',
      fr: 'Boisson gazeuse française classique à l\'orange avec de la vraie pulpe et du jus de fruits. Secouer doucement avant d\'ouvrir.',
      ta: 'உண்மையான சிட்ரஸ் கூழ் மற்றும் சாறு கொண்ட கிளாசிக் பிரஞ்சு ஆரஞ்சு சோடா பானம். திறப்பதற்கு முன் மெதுவாக குலுக்கவும்.'
    },
    origin: {
      en: 'Marseille, France',
      fr: 'Marseille, France',
      ta: 'மார்சேய், பிரான்ஸ்'
    },
    calories: 140,
    nutrition: { carbs: '34g', protein: '0.2g', fat: '0g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 10,
    name: {
      en: 'Fresh Charentais Melon',
      fr: 'Melon Charentais Frais',
      ta: 'புதிய சாராந்தைஸ் தர்பூசணி'
    },
    category: {
      en: 'Fruits & Vegetables',
      fr: 'Fruits & Légumes',
      ta: 'பழங்கள் & காய்கறிகள்'
    },
    price: 2.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 88,
    stock: 40,
    weight: {
      en: '1 Unit',
      fr: '1 Pièce',
      ta: '1 துண்டு'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Sweet, highly aromatic orange-fleshed cantaloupe melon harvested from sunny southern valleys. Exquisite flavor paired with Saucisson.',
      fr: 'Melon cantaloup à chair orange très aromatique et sucré, récolté dans les vallées ensoleillées du Sud. Saveur exquise, idéal avec du jambon.',
      ta: 'தெற்கு பிரான்சின் வெயில் பள்ளத்தாக்குகளில் இருந்து அறுவடை செய்யப்பட்ட இனிப்பு மற்றும் வாசனை மிகுந்த ஆரஞ்சு நிற சதை கொண்ட பழம்.'
    },
    origin: {
      en: 'Cavaillon, France',
      fr: 'Cavaillon, France',
      ta: 'காவய்லான், பிரான்ஸ்'
    },
    calories: 34,
    nutrition: { carbs: '8g', protein: '0.8g', fat: '0.2g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 11,
    name: {
      en: 'Tomates Coeur de Boeuf (Heirloom)',
      fr: 'Tomates Cœur de Bœuf',
      ta: 'மாட்டு இதயம் போன்ற தக்காளி (Coeur de Boeuf)'
    },
    category: {
      en: 'Fruits & Vegetables',
      fr: 'Fruits & Légumes',
      ta: 'பழங்கள் & காய்கறிகள்'
    },
    price: 3.99,
    originalPrice: 4.50,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 115,
    stock: 50,
    weight: {
      en: '1kg',
      fr: '1kg',
      ta: '1 கிலோ'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Large, meaty Coeur de Boeuf (Beefsteak) heirloom tomatoes. Richly sweet and fleshy, perfect for caprese or ratatouille.',
      fr: 'Grosses tomates charnues Cœur de Bœuf anciennes. Très sucrées et denses, parfaites pour une salade caprese ou une ratatouille.',
      ta: 'பெரிய, சதைப்பற்றுள்ள பாரம்பரிய தக்காளி வகை. இனிப்பு சுவை கொண்டது, சாலட் அல்லது சமையலுக்கு மிகவும் ஏற்றது.'
    },
    origin: {
      en: 'Provence, France',
      fr: 'Provence, France',
      ta: 'புரோவென்ஸ், பிரான்ஸ்'
    },
    calories: 22,
    nutrition: { carbs: '4.8g', protein: '1g', fat: '0.2g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 12,
    name: {
      en: 'Le Petit Marseillais Olive Soap',
      fr: 'Savon à l\'Huile d\'Olive Le Petit Marseillais',
      ta: 'லி பெட்டிட் மார்சேயாஸ் ஆலிவ் சோப்பு'
    },
    category: {
      en: 'Household & Hygiene',
      fr: 'Entretien & Hygiène',
      ta: 'வீட்டு உபயோகம் & சுகாதாரம்'
    },
    price: 2.50,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1607006342411-9a90573de4af?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.8,
    reviewsCount: 310,
    stock: 90,
    weight: {
      en: '4 Pack (400g)',
      fr: 'Lot de 4 (400g)',
      ta: '4 சோப்புகள் (400 கிராம்)'
    },
    organic: true,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Traditional Savon de Marseille made with organic olive oil. Gentle cleanser with a fresh Mediterranean herbal fragrance.',
      fr: 'Savon traditionnel de Marseille élaboré avec de l\'huile d\'olive bio. Nettoyant doux au parfum d\'herbes fraîches de Méditerranée.',
      ta: 'இயற்கை ஆலிவ் எண்ணெயால் தயாரிக்கப்பட்ட பாரம்பரிய மார்சேய் சோப்பு. மென்மையான நறுமணத்துடன் சருமத்தை சுத்தம் செய்யும்.'
    },
    origin: {
      en: 'Marseille, France',
      fr: 'Marseille, France',
      ta: 'மார்சேய், பிரான்ஸ்'
    },
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 13,
    name: {
      en: 'Signal Intégral 8 Toothpaste',
      fr: 'Dentifrice Signal Intégral 8',
      ta: 'சிக்னல் இன்டெக்ரல் 8 பற்பசை'
    },
    category: {
      en: 'Household & Hygiene',
      fr: 'Entretien & Hygiène',
      ta: 'வீட்டு உபயோகம் & சுகாதாரம்'
    },
    price: 1.90,
    originalPrice: 2.20,
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 180,
    stock: 75,
    weight: {
      en: '75ml',
      fr: '75ml',
      ta: '75 மிலி'
    },
    organic: false,
    glutenFree: true,
    vegan: true,
    description: {
      en: 'Complete protection toothpaste containing mineral zinc. Protects against cavities, plaque, tartar, and sensitive gums.',
      fr: 'Dentifrice protection complète au zinc minéral. Protège contre les caries, la plaque, le tartre et les gencives sensibles.',
      ta: 'துத்தநாக தாது கொண்ட முழுமையான பாதுகாப்பு பற்பசை. சொத்தை பல், பற்கறை மற்றும் ஈறு பிரச்சனைகளில் இருந்து பாதுகாக்கும்.'
    },
    origin: {
      en: 'France',
      fr: 'France',
      ta: 'பிரான்ஸ்'
    },
    calories: 0,
    nutrition: { carbs: '0g', protein: '0g', fat: '0g' },
    allergens: {
      en: 'None',
      fr: 'Aucun',
      ta: 'ஏதுமில்லை'
    }
  },
  {
    id: 14,
    name: {
      en: 'Danone Velouté Yogurt Nature',
      fr: 'Yaourt Velouté Nature Danone',
      ta: 'டானோன் வெலூட்டே இயற்கை தயிர்'
    },
    category: {
      en: 'Dairy & Eggs',
      fr: 'Produits Laitiers & Œufs',
      ta: 'பால் & முட்டை'
    },
    price: 2.20,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1486887396181-e0f717cb7778?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    rating: 4.7,
    reviewsCount: 95,
    stock: 24,
    weight: {
      en: 'Pack of 4',
      fr: 'Pack de 4',
      ta: '4 தயிர் தொகுப்பு'
    },
    organic: false,
    glutenFree: true,
    vegan: false,
    description: {
      en: 'Velvety, smooth natural plain yogurt made from fresh cow milk. Highly versatile for breakfast or mixed with Bonne Maman jam.',
      fr: 'Yaourt nature velouté et onctueux à base de lait frais de vache. Très polyvalent pour le petit-déjeuner ou mélangé à de la confiture.',
      ta: 'புதிய பசுவின் பாலில் இருந்து தயாரிக்கப்படும் மென்மையான இயற்கை தயிர். காலை உணவிற்கு அல்லது ஜாம் உடன் கலந்து சாப்பிட சிறந்தது.'
    },
    origin: {
      en: 'France',
      fr: 'France',
      ta: 'பிரான்ஸ்'
    },
    calories: 85,
    nutrition: { carbs: '6g', protein: '4g', fat: '3.5g' },
    allergens: {
      en: 'Milk (Lactose)',
      fr: 'Lait (Lactose)',
      ta: 'பால் (லாக்டோஸ்)'
    }
  }
];

const DEFAULT_RECIPE_KITS = [
  {
    id: 101,
    name: {
      en: 'Traditional French Ratatouille Kit',
      fr: 'Kit Ratatouille Traditionnelle',
      ta: 'பாரம்பரிய பிரஞ்சு ரததுவி சமையல் தொகுப்பு'
    },
    description: {
      en: 'A classic Provençal vegetarian dinner combining sweet heirloom beef tomatoes with fresh Mediterranean zucchini and eggplant, stewed in olive oil.',
      fr: 'Un dîner végétarien provençal classique associant les tomates cœur de bœuf sucrées avec des courgettes et aubergines fraîches, mijotées dans l\'huile d\'olive.',
      ta: 'இனிப்பு தக்காளி, புதிய சுரைக்காய் மற்றும் கத்தரிக்காய் ஆகியவற்றை ஆலிவ் எண்ணெயில் வேகவைத்து தயாரிக்கும் பாரம்பரிய சைவ உணவு வகை.'
    },
    discount: 15,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60',
    itemIds: [11], // Tomato
    instructions: {
      en: [
        'Slice the Coeur de Boeuf tomatoes, eggplants, and zucchinis into thin rounds.',
        'Sauté garlic and onions in a baking dish with generous olive oil.',
        'Arrange the sliced vegetables in alternating colors in a spiral shape over the baking dish.',
        'Drizzle with olive oil, sprinkle with salt and Herbes de Provence.',
        'Cover with foil and bake at 180°C (350°F) for 40 minutes. Uncover and bake for another 20 minutes. Serve warm.'
      ],
      fr: [
        'Coupez les tomates cœur de bœuf, les aubergines et les courgettes en rondelles fines.',
        'Faites revenir l\'ail et les oignons dans un plat avec une bonne dose d\'huile d\'olive.',
        'Disposez les légumes coupés en alternant les couleurs en spirale dans le plat.',
        'Arrosez d\'huile d\'olive, saupoudrez de sel et d\'herbes de Provence.',
        'Couvrez d\'aluminium et faites cuire à 180°C pendant 40 min. Découvrez et faites cuire encore 20 min. Servez chaud.'
      ],
      ta: [
        'தக்காளி, கத்தரிக்காய் மற்றும் சுரைக்காய்களை மெல்லிய வட்டங்களாக நறுக்கவும்.',
        'பூண்டு மற்றும் வெங்காயத்தை ஆலிவ் எண்ணெயில் வதக்கவும்.',
        'நறுக்கிய காய்கறிகளை மாறி மாறி வட்ட வடிவில் அடுக்கி வைக்கவும்.',
        'ஆலிவ் எண்ணெய், உப்பு மற்றும் மூலிகைகளைத் தூவவும்.',
        'அலுமினியம் தாளால் மூடி 180°C வெப்பநிலையில் 40 நிமிடங்கள் சுடவும். பிறகு மூடியைத் திறந்து மேலும் 20 நிமிடங்கள் வேகவைத்து பரிமாறவும்.'
      ]
    }
  },
  {
    id: 102,
    name: {
      en: 'Parisian Picnic Charcuterie Platter',
      fr: 'Planche de Charcuterie & Fromages Parisienne',
      ta: 'பாரிசியன் சுற்றுலா உணவுத் தட்டு'
    },
    description: {
      en: 'An easy gourmet assembly. Crusty traditional sourdough baguette paired with savory mountain Saucisson and rich Camembert cheese, washed down with Margaux Bordeaux.',
      fr: 'Un assemblage gourmet simple. Baguette de campagne croustillante accompagnée de saucisson de montagne et de camembert crémeux, le tout dégusté avec un Bordeaux Château Margaux.',
      ta: 'எளிதான சுவையான தொகுப்பு. மொறுமொறுப்பான பாரம்பரிய ரொட்டி, சுவையான தொத்திறைச்சி மற்றும் கேமம்பெர்ட் சீஸ் ஆகியவற்றுடன் போர்டோ சிகப்பு ஒயின் இணைந்தது.'
    },
    discount: 12,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60',
    itemIds: [2, 3, 5, 7], // Camembert, Baguette, Saucisson, Bordeaux
    instructions: {
      en: [
        'Slice the Traditional Sourdough Baguette into thin crusty diagonals.',
        'Cut the Camembert de Normandie into small triangles.',
        'Slice the mountain Saucisson Sec thinly using a sharp knife.',
        'Arrange all cheeses, charcuterie, and bread slices on a wooden board. Pour the Château Margaux Bordeaux wine and enjoy.'
      ],
      fr: [
        'Coupez la baguette de campagne traditionnelle en tranches diagonales croustillantes.',
        'Coupez le Camembert de Normandie en petits triangles.',
        'Tranchez finement le saucisson sec de montagne avec un couteau bien aiguisé.',
        'Disposez les fromages, la charcuterie et les tranches de pain sur une planche en bois. Servez le vin Bordeaux Château Margaux et dégustez.',
      ],
      ta: [
        'ரொட்டியை மெல்லிய சாய்வான துண்டுகளாக நறுக்கவும்.',
        'சீஸை சிறிய முக்கோணங்களாக நறுக்கவும்.',
        'தொத்திறைச்சியை கூர்மையான கத்தியால் மெல்லியதாக நறுக்கவும்.',
        'அனைத்து சீஸ், இறைச்சி மற்றும் ரொட்டி துண்டுகளை ஒரு மர பலகையில் அடுக்கி வைக்கவும். போர்டோ ஒயின் ஊற்றி பரிமாறி மகிழவும்.'
      ]
    }
  }
];

const TRANSLATIONS = {
  en: {
    expressDeliveryBanner: "✨ Express 1-Hour Delivery Available • Free for orders over €50",
    loyaltyBannerDiscount: "discount applied to everything",
    loyaltyBannerEarn: "Gain points for VIP discounts",
    searchPlaceholder: "Search butter, baguettes, cheese...",
    matchingProducts: "Matching Products",
    pressEnterResults: "Press Enter to see all results...",
    home: "Home",
    shop: "Shop",
    myOrders: "My Orders",
    administration: "Administration",
    changeTheme: "Change Theme",
    clientSummary: "Food City Client",
    pointsToNextLevel: "points for next level",
    orderHistoryTracking: "Order History & Tracking",
    loyaltyVouchers: "Loyalty Vouchers",
    inventoryProductAdmin: "Inventory & Product Admin",
    estimatedTotal: "Estimated Total",
    proceedToCheckout: "Proceed to Checkout",
    
    yourBasket: "Your Gourmet Basket ({count})",
    addMoreForFree: "Add €{amount} more for Free 1-Hour Delivery",
    unlockedFree: "✨ You have unlocked Free 1-Hour Premium Delivery!",
    basketEmpty: "Your basket is empty",
    exploreCatalog: "Explore our premium catalog to add organic produce and gourmet treats.",
    startShopping: "Start Shopping",
    subtotal: "Subtotal",
    vipDiscount: "VIP Discount",
    deliveryFee: "1-Hour Premium Delivery",
    free: "FREE",
    orderEarnsLoyalty: "Order earns {points} Loyalty Points",
    secureCheckoutHint: "Secure checkout. Eco-friendly packaging included.",
    
    featuredSelection: "CHEF'S SELECTION",
    featuredTitle: "Featured Offers of the Week",
    featuredSubtitle: "Discover the freshness of local butter, hot baguettes, and fresh seasonal fruits.",
    viewAllShop: "View All Shop ({count} items)",
    freshnessPromise: "Food City Freshness Promise",
    freshnessDesc: "We guarantee that all our A.O.P. cheeses, Président dairy products and seasonal vegetables arrive at your doorstep in eco-responsible protective thermal bags. If you are not 100% satisfied with freshness, we replace or refund immediately.",
    originGuaranteed: "🇫🇷 French Origin Guaranteed",
    respectColdChain: "❄️ Cold Chain Respected",
    easyReplacement: "🤝 Simple & Fast Replacement",
    developedWith: "Developed with React, Vite & Vanilla CSS",
    allRightsReserved: "Food City France. All rights reserved. Local terroir products.",
    
    supermarketAisles: "Supermarket Aisles",
    allAisles: "All Aisles",
    budgetMax: "Max Budget",
    dietsLabels: "Diets & Labels",
    certifiedBio: "🌱 Certified Organic",
    sansGluten: "🌾 Gluten Free",
    veganFriendly: "🥑 Vegan Friendly",
    resetFilters: "Reset Filters",
    foundProducts: "We found {count} premium products",
    sortBy: "Sort by:",
    popularity: "Popularity & Sales",
    priceLowHigh: "Price: Low to High",
    priceHighLow: "Price: High to Low",
    bestRated: "Best Rated",
    noMatch: "No products match your criteria",
    noMatchDesc: "Modify search terms or filters to explore other items.",
    viewAllCatalog: "View All Catalog",
    
    chefsBundles: "CHEF'S BUNDLES",
    gourmetRecipeKits: "Gourmet Recipe Meal Kits",
    recipeSubtitle: "Enjoy chef-inspired recipes made easy. Select which ingredients you need, and add the entire bundle to your cart with a special discount.",
    savePercent: "Save {discount}%",
    mins: "20-30 mins",
    easyPrep: "Easy Prep",
    selectIngredients: "Select Ingredients Needed:",
    instructionsPreview: "Instructions Preview:",
    moreSteps: "...and {count} more steps (provided on recipe card)",
    kitSavings: "You save €{savings}",
    addItems: "Add {count} Items",
    kitAdded: "Kit Added ✓",
    
    organicBadge: "Organic",
    outOfStockBadge: "Out of Stock",
    quickView: "Quick View",
    addBtn: "Add",
    addedBtn: "Added ✓",
    allergens: "Allergens",
    origin: "Origin",
    stock: "Stock",
    description: "Description",
    unitsAvailable: "{count} units available",
    reviewsCount: "{count} customer reviews",
    nutritionalFacts: "Nutritional Facts (Per 100g serving)",
    caloriesLabel: "Calories",
    proteinLabel: "Protein",
    carbsLabel: "Carbs",
    fatsLabel: "Fats",
    addedToCart: "Added to Cart ✓",
    addToCartPrice: "Add to Cart - €{price}",
    notifyRestocked: "Notify Me When Restocked",
    soldOutAlert: "This item is currently sold out. Click below to receive notifications when restocked.",
    qualityAssuranceText: "Sourced under Food City quality regulations. Organic tracking code certified.",
    
    deliveryScheduling: "Delivery Scheduling",
    securePayment: "Secure Payment",
    emptyCheckoutTitle: "Your Basket is Empty",
    emptyCheckoutDesc: "You cannot checkout with an empty shopping cart.",
    returnToShop: "Return to Shop",
    whereDeliver: "Where should we deliver?",
    streetAddress: "Street Address",
    cityLabel: "City",
    zipCode: "ZIP / Postal Code",
    selectDeliverySpeed: "Select Delivery Speed & Slot",
    oneHourExpress: "1-Hour Express Delivery",
    expressDesc: "Our courier departs immediately with fresh insulation bags. Arrival within 60 minutes.",
    scheduledSlot: "Scheduled Delivery Slot",
    scheduledDesc: "Pick a specific time slot later today or tomorrow. Fits around your busy calendar.",
    selectDeliveryWindow: "Select Delivery Window:",
    continueToPayment: "Continue to Payment",
    secureCardPayment: "Secure Card Payment",
    cardholder: "CARDHOLDER",
    expires: "EXPIRES",
    cvv: "CVV",
    cardExpiryLabel: "Expiration Date",
    cardCvvLabel: "CVV Code",
    cardholderName: "Cardholder Name",
    cardNumber: "Card Number",
    encryptNote: "Your details are encrypted. 256-bit bank grade security transaction.",
    backBtn: "Back",
    authorizeOrder: "Authorize & Place Order - €{price}",
    orderSummary: "Order Summary",
    itemsSubtotal: "Items Subtotal",
    deliveryFeeLabel: "Delivery Fee",
    totalAmount: "Total Amount",
    loyaltyEarnNote: "Placing this order earns you {points} loyalty points.",
    
    epicureClub: "EPICURE CLUB",
    redeemBalance: "REDEEMABLE BALANCE",
    vipBenefits: "Active VIP Benefits:",
    vipBenefitDiscount: "{discount}% discount applied to everything",
    vipBenefitUpgrade: "Deductions apply on tier upgrades",
    vipBenefitDelivery: "Free 1-Hour Premium Express Delivery over €50",
    vipBenefitBooking: "Early booking slots for seasonal fresh arrivals",
    redeemVouchersHeader: "Redeem Loyalty Point Vouchers",
    voucherCodeActive: "Active: {code}",
    pointsLabel: "Costs {points} points • Code: ",
    redeemBtn: "Redeem",
    liveTracking: "LIVE SHIPMENT TRACKING",
    trackOrderHeader: "Track Order #{id}",
    closeTracker: "Close Tracker",
    devTip: "Developer Tip: Go to the Admin Panel in the header navigation, click Customer Orders, and click Advance Status. Watch this tracking timeline update live!",
    purchaseHistory: "Your Purchase History ({count})",
    emptyOrders: "You have not placed any orders yet. Add items to your basket and complete checkout.",
    orderIdLabel: "Order ID:",
    deliveredTo: "Delivered to {address} ({type})",
    trackStatusBtn: "Track Status",
    reorderBtn: "Reorder Basket Items",
    allAddedAlert: "All items from this order have been added to your shopping cart basket!",
    
    backendPortal: "BACKEND PORTAL",
    adminDashboardTitle: "Epicure Store Administrator Dashboard",
    overviewStats: "Overview & Stats",
    productInventory: "Product Inventory",
    customerOrders: "Customer Orders ({count})",
    totalSalesRevenue: "TOTAL SALES REVENUE",
    calculatedFromOrders: "Calculated from {count} simulated checkout orders",
    activeOrders: "ACTIVE ORDERS",
    packagingDeliveryPipeline: "In packaging or delivery pipeline",
    stockAlertWarnings: "STOCK ALERT WARNINGS",
    itemsBelowStock: "Items with stock level below 15 units",
    weeklyRevenuePerformance: "Weekly Sales Revenue Performance",
    mockChartBreakdown: "Mock breakdown of revenue generated by supermarket category segments:",
    dairyCheese: "Dairy & Cheese",
    meatSeafood: "Meat & Seafood",
    fruitsVeg: "Fruits & Veg",
    bakeryPastry: "Bakery & Pastry",
    organicWellness: "Organic/Wellness",
    supermarketCatalogItems: "Supermarket Catalog Items ({count})",
    addNewProduct: "Add New Product",
    createNewProductHeader: "Create New Gourmet Catalog Item",
    editProductHeader: "Editing: {name}",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    saveProduct: "Save Product",
    thumbnail: "Thumbnail",
    productDetails: "Product Details",
    actions: "Actions",
    units: "{count} units",
    ordersProcessingPipeline: "Customer Orders Processing Pipeline ({count})",
    advanceStatusTip: "Advance the statuses of live customer orders to simulate preparing items and delivery tracking.",
    noOrdersPlaced: "No checkout orders have been placed yet in this session.",
    deliverToAdmin: "Deliver to:",
    totalPaidAdmin: "Total Paid:",
    paymentAdmin: "Payment:",
    startPreparingItems: "Start Preparing Fresh Items",
    markOutDelivery: "Mark as Out for Delivery",
    completeDeliver: "Complete & Deliver",
    orderDeliveredLabel: "Order successfully processed and delivered ✓",
    organicCertified: "🌱 Organic Certified",
    glutenFree: "🌾 Gluten Free",
    veganFriendlyForm: "🥑 Vegan Friendly"
  },
  fr: {
    expressDeliveryBanner: "✨ Livraison Express en 1h Disponible • Gratuite dès €50 d'achats",
    loyaltyBannerDiscount: "de réduction appliquée sur tout",
    loyaltyBannerEarn: "Gagnez des points pour des réductions VIP",
    searchPlaceholder: "Rechercher du beurre, baguette, fromages...",
    matchingProducts: "Produits Correspondants",
    pressEnterResults: "Appuyez sur Entrée pour voir tous les résultats...",
    home: "Accueil",
    shop: "Boutique",
    myOrders: "Mes Commandes",
    administration: "Administration",
    changeTheme: "Changer le thème",
    clientSummary: "Client Food City",
    pointsToNextLevel: "pour le niveau suivant",
    orderHistoryTracking: "Historique & Suivi des Commandes",
    loyaltyVouchers: "Bons de Fidélité",
    inventoryProductAdmin: "Gestion des Stocks & Produits",
    estimatedTotal: "Total Estimé",
    proceedToCheckout: "Passer à la Caisse",
    
    yourBasket: "Votre Panier Gourmet ({count})",
    addMoreForFree: "Ajoutez €{amount} de plus pour la livraison express gratuite",
    unlockedFree: "✨ Vous avez débloqué la livraison express gratuite en 1h !",
    basketEmpty: "Votre panier est vide",
    exploreCatalog: "Explorez notre catalogue premium pour ajouter des produits bio et gourmets.",
    startShopping: "Commencer les Achats",
    subtotal: "Sous-total",
    vipDiscount: "Remise VIP",
    deliveryFee: "Livraison Express en 1h",
    free: "GRATUIT",
    orderEarnsLoyalty: "La commande rapporte {points} points de fidélité",
    secureCheckoutHint: "Paiement sécurisé. Emballage éco-responsable inclus.",
    
    featuredSelection: "NOTRE SÉLECTION",
    featuredTitle: "Les Offres Vedettes de la Semaine",
    featuredSubtitle: "Découvrez la fraîcheur des beurres de terroirs, baguettes chaudes, et des fruits de saison récoltés localement.",
    viewAllShop: "Voir toute la boutique ({count} articles)",
    freshnessPromise: "La Promesse Fraîcheur Food City",
    freshnessDesc: "Nous garantissons que tous nos fromages A.O.P., nos produits laitiers Président et nos légumes de saison arrivent chez vous dans des sacs thermiques protecteurs éco-responsables. Si vous n'êtes pas 100% satisfait de la fraîcheur d'un produit, nous le remplaçons ou vous remboursons immédiatement.",
    originGuaranteed: "🇫🇷 Origine France Garantie",
    respectColdChain: "❄️ Respect de la Chaîne du Froid",
    easyReplacement: "🤝 Remplacement Simple & Rapide",
    developedWith: "Développé avec React, Vite & Vanilla CSS",
    allRightsReserved: "Food City France. Tous droits réservés. Produits de nos terroirs.",
    
    supermarketAisles: "Rayons du Supermarché",
    allAisles: "Tous les rayons",
    budgetMax: "Budget Max",
    dietsLabels: "Régimes & Labels",
    certifiedBio: "🌱 Certifié Bio",
    sansGluten: "🌾 Sans Gluten",
    veganFriendly: "🥑 Convient aux Végans",
    resetFilters: "Réinitialiser les Filtres",
    foundProducts: "Nous avons trouvé {count} articles premium",
    sortBy: "Trier par :",
    popularity: "Popularité & Ventes",
    priceLowHigh: "Prix : du - cher au + cher",
    priceHighLow: "Prix : du + cher au - cher",
    bestRated: "Mieux notés",
    noMatch: "Aucun article ne correspond",
    noMatchDesc: "Modifiez vos critères de recherche ou de rayons pour voir d'autres produits.",
    viewAllCatalog: "Voir tout le catalogue",
    
    chefsBundles: "CHEF'S BUNDLES",
    gourmetRecipeKits: "Paniers Recettes Gourmets",
    recipeSubtitle: "Profitez de recettes inspirées par des chefs, rendues faciles. Sélectionnez les ingrédients dont vous avez besoin et ajoutez le panier complet avec une réduction spéciale.",
    savePercent: "Économisez {discount}%",
    mins: "20-30 min",
    easyPrep: "Préparation Facile",
    selectIngredients: "Sélectionnez les Ingrédients Requis :",
    instructionsPreview: "Aperçu des Instructions :",
    moreSteps: "...et {count} étapes de plus (fournies sur la fiche recette)",
    kitSavings: "Vous économisez €{savings}",
    addItems: "Ajouter {count} articles",
    kitAdded: "Panier ajouté ✓",
    
    organicBadge: "Bio",
    outOfStockBadge: "Rupture de Stock",
    quickView: "Aperçu Rapide",
    addBtn: "Ajouter",
    addedBtn: "Ajouté ✓",
    allergens: "Allergènes",
    origin: "Origine",
    stock: "Stock",
    description: "Description",
    unitsAvailable: "{count} unités disponibles",
    reviewsCount: "{count} avis clients",
    nutritionalFacts: "Valeurs Nutritionnelles (Pour 100g)",
    caloriesLabel: "Calories",
    proteinLabel: "Protéines",
    carbsLabel: "Glucides",
    fatsLabel: "Lipides",
    addedToCart: "Ajouté au Panier ✓",
    addToCartPrice: "Ajouter au Panier - €{price}",
    notifyRestocked: "M'avertir du Retour en Stock",
    soldOutAlert: "Cet article est actuellement épuisé. Cliquez ci-dessous pour recevoir une notification lors du réapprovisionnement.",
    qualityAssuranceText: "Sourced under Food City quality regulations. Code de traçabilité bio certifié.",
    
    deliveryScheduling: "Planification de la Livraison",
    securePayment: "Paiement Sécurisé",
    emptyCheckoutTitle: "Votre Panier est Vide",
    emptyCheckoutDesc: "Vous ne pouvez pas passer commande avec un panier vide.",
    returnToShop: "Retourner à la Boutique",
    whereDeliver: "Où devons-nous livrer ?",
    streetAddress: "Adresse",
    cityLabel: "Ville",
    zipCode: "Code Postal",
    selectDeliverySpeed: "Sélectionnez la Vitesse & le Créneau",
    oneHourExpress: "Livraison Express en 1h",
    expressDesc: "Notre coursier part immédiatement avec des sacs isothermes. Arrivée sous 60 minutes.",
    scheduledSlot: "Créneau de Livraison Planifié",
    scheduledDesc: "Choisissez un créneau horaire aujourd'hui ou demain. S'adapte à votre emploi du temps.",
    selectDeliveryWindow: "Sélectionnez le créneau de livraison :",
    continueToPayment: "Continuer vers le Paiement",
    secureCardPayment: "Paiement Sécurisé par Carte",
    cardholder: "TITULAIRE DE CARTE",
    expires: "EXPIRE FIN",
    cvv: "CVV",
    cardExpiryLabel: "Date d'Expiration",
    cardCvvLabel: "Code CVV",
    cardholderName: "Nom du Titulaire",
    cardNumber: "Numéro de Carte",
    encryptNote: "Vos coordonnées sont cryptées. Transaction avec sécurité bancaire 256 bits.",
    backBtn: "Retour",
    authorizeOrder: "Autoriser & Passer Commande - €{price}",
    orderSummary: "Récapitulatif de la Commande",
    itemsSubtotal: "Sous-total des Articles",
    deliveryFeeLabel: "Frais de Livraison",
    totalAmount: "Montant Total",
    loyaltyEarnNote: "Passer cette commande vous permet de cumuler {points} points de fidélité.",
    
    epicureClub: "CLUB EPICURE",
    redeemBalance: "SOLDE DE POINTS UTILISABLES",
    vipBenefits: "Vos Avantages VIP Actifs :",
    vipBenefitDiscount: "{discount}% de réduction appliquée sur tout le site",
    vipBenefitUpgrade: "Réductions applicables lors du passage au niveau supérieur",
    vipBenefitDelivery: "Livraison Express gratuite dès €50 d'achats",
    vipBenefitBooking: "Réservation prioritaire sur les nouveautés de saison",
    redeemVouchersHeader: "Échanger vos Points de Fidélité",
    voucherCodeActive: "Actif : {code}",
    pointsLabel: "Coûte {points} points • Code : ",
    redeemBtn: "Échanger",
    liveTracking: "SUIVI D'EXPÉDITION EN DIRECT",
    trackOrderHeader: "Suivre la Commande #{id}",
    closeTracker: "Fermer le Suivi",
    devTip: "Developer Tip: Allez sur le Dashboard Admin, cliquez sur Commandes Clients, puis sur Avancer le Statut. Regardez la timeline de suivi se mettre à jour en direct !",
    purchaseHistory: "Votre Historique d'Achats ({count})",
    emptyOrders: "Vous n'avez pas encore passé de commande. Ajoutez des articles et passez à la caisse.",
    orderIdLabel: "N° de Commande :",
    deliveredTo: "Livré au {address} ({type})",
    trackStatusBtn: "Suivre le Statut",
    reorderBtn: "Recommander les Articles",
    allAddedAlert: "Tous les articles de cette commande ont été ajoutés à votre panier !",
    
    backendPortal: "PORTAIL BACKEND",
    adminDashboardTitle: "Epicure Store Administrator Dashboard",
    overviewStats: "Vue d'ensemble & Stats",
    productInventory: "Inventaire des Produits",
    customerOrders: "Commandes Clients ({count})",
    totalSalesRevenue: "CHIFFRE D'AFFAIRES TOTAL",
    calculatedFromOrders: "Calculé à partir de {count} commandes simulées",
    activeOrders: "COMMANDES ACTIVES",
    packagingDeliveryPipeline: "En préparation ou en cours de livraison",
    stockAlertWarnings: "ALERTES DE STOCKS FAIBLES",
    itemsBelowStock: "Articles avec stock inférieur à 15 unités",
    weeklyRevenuePerformance: "Performance Chiffre d'Affaires Hebdomadaire",
    mockChartBreakdown: "Répartition fictive des revenus par segment de rayons :",
    dairyCheese: "Laitages & Fromages",
    meatSeafood: "Viandes & Poissons",
    fruitsVeg: "Fruits & Légumes",
    bakeryPastry: "Boulangerie & Pâtisserie",
    organicWellness: "Bio & Bien-être",
    supermarketCatalogItems: "Articles du Catalogue ({count})",
    addNewProduct: "Ajouter un Produit",
    createNewProductHeader: "Créer un nouvel Article de Catalogue",
    editProductHeader: "Édition de : {name}",
    saveChanges: "Enregistrer les modifications",
    cancel: "Annuler",
    saveProduct: "Enregistrer le Produit",
    thumbnail: "Vignette",
    productDetails: "Détails du Produit",
    actions: "Actions",
    units: "{count} unités",
    ordersProcessingPipeline: "Pipeline de traitement des commandes ({count})",
    advanceStatusTip: "Faites progresser les statuts des commandes clients pour simuler la préparation et la livraison.",
    noOrdersPlaced: "Aucune commande client n'a encore été passée dans cette session.",
    deliverToAdmin: "Livrer à :",
    totalPaidAdmin: "Total Payé :",
    paymentAdmin: "Paiement :",
    startPreparingItems: "Commencer la préparation",
    markOutDelivery: "Expédier & Mettre en Livraison",
    completeDeliver: "Livrer la Commande",
    orderDeliveredLabel: "Commande préparée et livrée avec succès ✓",
    organicCertified: "🌱 Certifié Bio",
    glutenFree: "🌾 Sans Gluten",
    veganFriendlyForm: "🥑 Convient aux Végans"
  },
  ta: {
    expressDeliveryBanner: "✨ எக்ஸ்பிரஸ் 1-மணிநேர டெலிவரி கிடைக்கும் • €50க்கு மேல் இலவசம்",
    loyaltyBannerDiscount: "அனைத்திற்கும் தள்ளுபடி பயன்படுத்தப்பட்டது",
    loyaltyBannerEarn: "விஐபி தள்ளுபடிகளுக்கு புள்ளிகளைப் பெறுங்கள்",
    searchPlaceholder: "வெண்ணெய், ரொட்டி, சீஸ் போன்றவற்றைத் தேடுங்கள்...",
    matchingProducts: "பொருந்தும் தயாரிப்புகள்",
    pressEnterResults: "அனைத்து முடிவுகளையும் காண Enter அழுத்தவும்...",
    home: "முகப்பு",
    shop: "கடை",
    myOrders: "எனது ஆர்டர்கள்",
    administration: "நிர்வாகம்",
    changeTheme: "தீம் மாற்றவும்",
    clientSummary: "வாடிக்கையாளர்",
    pointsToNextLevel: "அடுத்த நிலைக்கு புள்ளிகள்",
    orderHistoryTracking: "ஆர்டர் வரலாறு & கண்காணிப்பு",
    loyaltyVouchers: "நம்பிக்கை வவுச்சர்கள்",
    inventoryProductAdmin: "சரக்கு & தயாரிப்பு நிர்வாகம்",
    estimatedTotal: "மதிப்பிடப்பட்ட மொத்தம்",
    proceedToCheckout: "பணம் செலுத்த செல்லுங்கள்",
    
    yourBasket: "உங்கள் கூடை ({count})",
    addMoreForFree: "இலவச எக்ஸ்பிரஸ் டெலிவரிக்கு இன்னும் €{amount} சேர்க்கவும்",
    unlockedFree: "✨ உங்களுக்கு இலவச 1-மணிநேர டெலிவரி கிடைத்துள்ளது!",
    basketEmpty: "உங்கள் கூடை காலியாக உள்ளது",
    exploreCatalog: "புதிய இயற்கை தயாரிப்புகள் மற்றும் சுவையான உணவுகளைச் சேர்க்க எங்கள் கடையை ஆராயுங்கள்.",
    startShopping: "ஷாப்பிங் செய்ய தொடங்குங்கள்",
    subtotal: "துணைத் தொகை",
    vipDiscount: "விஐபி தள்ளுபடி",
    deliveryFee: "1-மணிநேர எக்ஸ்பிரஸ் டெலிவரி",
    free: "இலவசம்",
    orderEarnsLoyalty: "இந்த ஆர்டர் {points} புள்ளிகளைப் பெற்றுத் தரும்",
    secureCheckoutHint: "பாதுகாப்பான கட்டணம். சுற்றுசூழல் நட்பு பேக்கேஜிங் சேர்க்கப்பட்டுள்ளது.",
    
    featuredSelection: "சிறப்புத் தேர்வு",
    featuredTitle: "வாரத்தின் சிறப்பு சலுகைகள்",
    featuredSubtitle: "உள்ளூர் வெண்ணெய், சூடான ரொட்டிகள் மற்றும் புதிய பருவகால பழங்களின் புத்துணர்ச்சியைக் கண்டறியவும்.",
    viewAllShop: "அனைத்து பொருட்களையும் காண்க ({count} பொருட்கள்)",
    freshnessPromise: "புட் சிட்டி புத்துணர்ச்சி வாக்குறுதி",
    freshnessDesc: "எங்கள் ஏ.ஓ.பி. சீஸ்கள், பிரசிடென்ட் பால் பொருட்கள் மற்றும் பருவகால காய்கறிகள் அனைத்தும் சுற்றுசூழல் நட்பு தெர்மல் பைகளில் பாதுகாப்பாக வந்து சேரும் என உறுதியளிக்கிறோம். புத்துணர்ச்சியில் 100% திருப்தி இல்லை எனில் உடனடியாக மாற்றித் தரப்படும் அல்லது பணம் திருப்பித் தரப்படும்.",
    originGuaranteed: "🇫🇷 பிரான்ஸ் தயாரிப்பு உறுதி",
    respectColdChain: "❄️ குளிர் சங்கிலி பாதுகாப்பு",
    easyReplacement: "🤝 எளிய & விரைவான மாற்றம்",
    developedWith: "React, Vite மற்றும் Vanilla CSS கொண்டு உருவாக்கப்பட்டது",
    allRightsReserved: "புட் சிட்டி பிரான்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    
    supermarketAisles: "பொருட்கள் பிரிவுகள்",
    allAisles: "அனைத்து பிரிவுகளும்",
    budgetMax: "அதிகபட்ச பட்ஜெட்",
    dietsLabels: "உணவு முறைகள் & லேபிள்கள்",
    certifiedBio: "🌱 சான்றளிக்கப்பட்ட இயற்கை",
    sansGluten: "🌾 பசையம் இல்லாதது",
    veganFriendly: "🥑 சைவ உணவு",
    resetFilters: "வடிகட்டிகளை மீட்டமை",
    foundProducts: "{count} பிரீமியம் பொருட்கள் கண்டறியப்பட்டன",
    sortBy: "வரிசைப்படுத்துக:",
    popularity: "பிரபலம் & விற்பனை",
    priceLowHigh: "விலை: குறைந்ததிலிருந்து அதிகம்",
    priceHighLow: "விலை: அதிகத்திலிருந்து குறைவு",
    bestRated: "சிறந்த மதிப்பீடு",
    noMatch: "பொருந்தும் பொருட்கள் ஏதுமில்லை",
    noMatchDesc: "மற்ற பொருட்களை ஆராய தேடல் சொற்கள் அல்லது வடிகட்டிகளை மாற்றவும்.",
    viewAllCatalog: "முழு பட்டியலையும் காண்க",
    
    chefsBundles: "செஃப் சிறப்பு தொகுப்பு",
    gourmetRecipeKits: "ருசியான சமையல் தொகுப்புகள்",
    recipeSubtitle: "செஃப் உருவாக்கிய சமையல் குறிப்புகள் இப்போது எளிதாக. உங்களுக்கு தேவையான பொருட்களை தேர்ந்தெடுத்து, சிறப்பு தள்ளுபடியுடன் சேர்த்து வாங்குங்கள்.",
    savePercent: "{discount}% சேமிக்கவும்",
    mins: "20-30 நிமிடங்கள்",
    easyPrep: "எளிதான தயாரிப்பு",
    selectIngredients: "தேவையான பொருட்களைத் தேர்ந்தெடுக்கவும்:",
    instructionsPreview: "செய்முறை விளக்கம்:",
    moreSteps: "...மற்றும் மேலும் {count} வழிமுறைகள் (செய்முறை அட்டையில் உள்ளது)",
    kitSavings: "நீங்கள் சேமிப்பது €{savings}",
    addItems: "{count} பொருட்களைச் சேர்",
    kitAdded: "சமையல் தொகுப்பு சேர்க்கப்பட்டது ✓",
    
    organicBadge: "இயற்கை",
    outOfStockBadge: "இருப்பு இல்லை",
    quickView: "விரைவு பார்வை",
    addBtn: "சேர்",
    addedBtn: "சேர்க்கப்பட்டது ✓",
    allergens: "ஒவ்வாமைப் பொருட்கள்",
    origin: "தயாரிப்பு இடம்",
    stock: "இருப்பு",
    description: "விளக்கம்",
    unitsAvailable: "{count} பொருட்கள் கைவசம் உள்ளன",
    reviewsCount: "{count} வாடிக்கையாளர் மதிப்புரைகள்",
    nutritionalFacts: "ஊட்டச்சத்து விவரங்கள் (100 கிராம் அளவில்)",
    caloriesLabel: "கலோரிகள்",
    proteinLabel: "புரதம்",
    carbsLabel: "கார்போஹைட்ரேட்",
    fatsLabel: "கொழுப்பு",
    addedToCart: "கூடையில் சேர்க்கப்பட்டது ✓",
    addToCartPrice: "கூடையில் சேர் - €{price}",
    notifyRestocked: "இருப்பு வந்ததும் எனக்குத் தெரிவிக்கவும்",
    soldOutAlert: "இந்த பொருள் தற்போது கைவசம் இல்லை. மீண்டும் இருப்பு வரும்போது அறிவிக்க கீழே கிளிக் செய்யவும்.",
    qualityAssuranceText: "புட் சிட்டி தர விதிமுறைகளின் கீழ் பெறப்பட்டது. சான்றளிக்கப்பட்ட இயற்கை தயாரிப்பு.",
    
    deliveryScheduling: "டெலிவரி அட்டவணை",
    securePayment: "பாதுகாப்பான கட்டணம்",
    emptyCheckoutTitle: "உங்கள் கூடை காலியாக உள்ளது",
    emptyCheckoutDesc: "கூடை காலியாக இருக்கும்போது பணம் செலுத்த முடியாது.",
    returnToShop: "கடைக்குத் திரும்புக",
    whereDeliver: "எங்கு டெலிவரி செய்ய வேண்டும்?",
    streetAddress: "தெரு முகவரி",
    cityLabel: "நகரம்",
    zipCode: "அஞ்சல் குறியீடு",
    selectDeliverySpeed: "டெலிவரி வேகம் மற்றும் நேரத்தைத் தேர்வு செய்க",
    oneHourExpress: "1-மணிநேர எக்ஸ்பிரஸ் டெலிவரி",
    expressDesc: "எங்கள் கூரியர் உடனடியாக தெர்மல் பைகளுடன் புறப்படும். 60 நிமிடங்களுக்குள் வந்து சேரும்.",
    scheduledSlot: "திட்டமிடப்பட்ட டெலிவரி நேரம்",
    scheduledDesc: "இன்று அல்லது நாளைக்கான குறிப்பிட்ட நேரத்தைத் தேர்வு செய்யவும். உங்கள் நேரத்திற்கு ஏற்ப அமையும்.",
    selectDeliveryWindow: "டெலிவரி நேரத்தைத் தேர்ந்தெடுக்கவும்:",
    continueToPayment: "கட்டணப் பகுதிக்குச் செல்க",
    secureCardPayment: "பாதுகாப்பான அட்டை கட்டணம்",
    cardholder: "அட்டைதாரர் பெயர்",
    expires: "காலாவதி",
    cvv: "சிவிவி",
    cardExpiryLabel: "காலாவதி தேதி",
    cardCvvLabel: "சிவிவி குறியீடு",
    cardholderName: "அட்டைதாரர் பெயர்",
    cardNumber: "அட்டை எண்",
    encryptNote: "உங்கள் விவரங்கள் குறியாக்கம் செய்யப்பட்டுள்ளன. 256-பிட் வங்கி தர பாதுகாப்பு பரிவர்த்தனை.",
    backBtn: "பின்செல்",
    authorizeOrder: "அங்கீகரித்து ஆர்டர் செய்க - €{price}",
    orderSummary: "ஆர்டர் சுருக்கம்",
    itemsSubtotal: "பொருட்களின் துணைத் தொகை",
    deliveryFeeLabel: "டெலிவரி கட்டணம்",
    totalAmount: "மொத்த தொகை",
    loyaltyEarnNote: "இந்த ஆர்டரைச் செய்வதன் மூலம் நீங்கள் {points} விசுவாசப் புள்ளிகளைப் பெறுவீர்கள்.",
    
    epicureClub: "விசுவாச கிளப்",
    redeemBalance: "பயன்படுத்தக்கூடிய புள்ளிகள் இருப்பு",
    vipBenefits: "செயலில் உள்ள விஐபி நன்மைகள்:",
    vipBenefitDiscount: "அனைத்து பொருட்களுக்கும் {discount}% தள்ளுபடி பயன்படுத்தப்படுகிறது",
    vipBenefitUpgrade: "நிலையை உயர்த்தும்போது தள்ளுபடிகள் பொருந்தும்",
    vipBenefitDelivery: "€50க்கு மேல் இலவச 1-மணிநேர எக்ஸ்பிரஸ் டெலிவரி",
    vipBenefitBooking: "பருவகால புதிய பொருட்களுக்கு முன்னுரிமை முன்பதிவு",
    redeemVouchersHeader: "புள்ளிகளைப் பயன்படுத்தி கூப்பன்களைப் பெறுங்கள்",
    voucherCodeActive: "செயலில் உள்ளது: {code}",
    pointsLabel: "{points} புள்ளிகள் தேவை • குறியீடு: ",
    redeemBtn: "பெறுக",
    liveTracking: "நேரடி ஆர்டர் கண்காணிப்பு",
    trackOrderHeader: "ஆர்டரைக் கண்காணிக்கவும் #{id}",
    closeTracker: "கண்காணிப்பை மூடு",
    devTip: "Developer Tip: நிர்வாகப் பகுதிக்குச் சென்று, வாடிக்கையாளர் ஆர்டர்களைக் கிளிக் செய்து, ஆர்டர் நிலையை உயர்த்தவும். இங்குக் கண்காணிப்பு நிகழ்நேரத்தில் மாறுவதைக் காணலாம்!",
    purchaseHistory: "உங்கள் வாங்குதல் வரலாறு ({count})",
    emptyOrders: "நீங்கள் இன்னும் எந்த ஆர்டரும் செய்யவில்லை. கூடையில் பொருட்களைச் சேர்த்து ஆர்டர் செய்யவும்.",
    orderIdLabel: "ஆர்டர் எண்:",
    deliveredTo: "டெலிவரி செய்யப்பட்ட இடம்: {address} ({type})",
    trackStatusBtn: "நிலையைக் கண்காணி",
    reorderBtn: "மீண்டும் ஆர்டர் செய்",
    allAddedAlert: "இந்த ஆர்டரின் அனைத்து பொருட்களும் உங்கள் கூடையில் சேர்க்கப்பட்டுள்ளன!",
    
    backendPortal: "நிர்வாகப் பகுதி",
    adminDashboardTitle: "Epicure அங்காடி நிர்வாகக் குழு",
    overviewStats: "கண்ணோட்டம் & புள்ளிவிவரங்கள்",
    productInventory: "தயாரிப்பு இருப்பு விபரம்",
    customerOrders: "வாடிக்கையாளர் ஆர்டர்கள் ({count})",
    totalSalesRevenue: "மொத்த விற்பனை வருவாய்",
    calculatedFromOrders: "சிமுலேட் செய்யப்பட்ட {count} ஆர்டர்களில் இருந்து கணக்கிடப்பட்டது",
    activeOrders: "செயலில் உள்ள ஆர்டர்கள்",
    packagingDeliveryPipeline: "பேக்கிங் அல்லது டெலிவரியில் உள்ளது",
    stockAlertWarnings: "இருப்பு குறைவு எச்சரிக்கைகள்",
    itemsBelowStock: "15க்கும் குறைவான எண்ணிக்கையில் உள்ள பொருட்கள்",
    weeklyRevenuePerformance: "வாராந்திர வருவாய் செயல்திறன்",
    mockChartBreakdown: "பிரிவுகள் வாரியாக மதிப்பிடப்பட்ட வருவாய் விபரம்:",
    dairyCheese: "பால் & சீஸ்",
    meatSeafood: "இறைச்சி & கடல் உணவு",
    fruitsVeg: "பழங்கள் & காய்",
    bakeryPastry: "ரொட்டி & பேஸ்ட்ரி",
    organicWellness: "இயற்கை/ஆரோக்கியம்",
    supermarketCatalogItems: "அங்காடி பொருட்கள் விபரம் ({count})",
    addNewProduct: "புதிய தயாரிப்பைச் சேர்",
    createNewProductHeader: "புதிய தயாரிப்பை உருவாக்கவும்",
    editProductHeader: "திருத்துக: {name}",
    saveChanges: "மாற்றங்களைச் சேமி",
    cancel: "ரத்து செய்",
    saveProduct: "தயாரிப்பைச் சேமி",
    thumbnail: "படம்",
    productDetails: "தயாரிப்பு விபரம்",
    actions: "செயல்கள்",
    units: "{count} பொருட்கள்",
    ordersProcessingPipeline: "வாடிக்கையாளர் ஆர்டர்கள் செயலாக்கக் குழு ({count})",
    advanceStatusTip: "ஆர்டர் நிலைகளை மாற்றி டெலிவரி செயல்முறையை சிமுலேட் செய்யவும்.",
    noOrdersPlaced: "இந்த அமர்வில் இன்னும் எந்த ஆர்டரும் செய்யப்படவில்லை.",
    deliverToAdmin: "டெலிவரி முகவரி:",
    totalPaidAdmin: "மொத்த கட்டணம்:",
    paymentAdmin: "பணம் செலுத்திய முறை:",
    startPreparingItems: "தயாரிப்பைத் தொடங்கு",
    markOutDelivery: "டெலிவரிக்கு அனுப்பு",
    completeDeliver: "டெலிவரி செய்து முடி",
    orderDeliveredLabel: "ஆர்டர் வெற்றிகரமாக டெலிவரி செய்யப்பட்டது ✓",
    organicCertified: "🌱 சான்றளிக்கப்பட்ட இயற்கை",
    glutenFree: "🌾 பசையம் இல்லாதது",
    veganFriendlyForm: "🥑 சைவ உணவு"
  }
};

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('epicure_lang') || 'en';
  });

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

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('epicure_lang', language);
  }, [language]);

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

  const lp = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[language] || field['en'] || '';
  };

  const t = (key, params = {}) => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    let translation = dict[key] || TRANSLATIONS.en[key] || key;
    Object.keys(params).forEach(pKey => {
      translation = translation.replace(new RegExp(`{${pKey}}`, 'g'), params[pKey]);
    });
    return translation;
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
    if (loyaltyPoints >= 500) return { name: language === 'fr' ? 'VIP Platine' : (language === 'ta' ? 'பிளாட்டினம் விஐபி' : 'Platinum VIP'), discount: 0.10, color: '#E5E4E2', pointsToNext: 0 };
    if (loyaltyPoints >= 200) return { name: language === 'fr' ? 'Club Or' : (language === 'ta' ? 'தங்க கிளப்' : 'Gold Club'), discount: 0.05, color: '#D4AF37', pointsToNext: 500 - loyaltyPoints };
    return { name: language === 'fr' ? 'Membre Argent' : (language === 'ta' ? 'வெள்ளி உறுப்பினர்' : 'Silver Member'), discount: 0.00, color: '#C0C0C0', pointsToNext: 200 - loyaltyPoints };
  };

  const placeOrder = (deliveryDetails, paymentDetails, totals) => {
    const defaultSteps = [
      { label: t('orderPlaced'), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
      { label: t('preparingFreshItems'), time: '', completed: false },
      { label: t('outForDelivery'), time: '', completed: false },
      { label: t('delivered'), time: '', completed: false }
    ];

    const newOrder = {
      id: 'EP-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString(language === 'fr' ? 'fr-FR' : (language === 'ta' ? 'ta-IN' : 'en-US'), {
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
      statusTimeline: defaultSteps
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
      language,
      setLanguage,
      t,
      lp,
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
