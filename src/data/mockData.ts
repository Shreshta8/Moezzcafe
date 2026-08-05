import { MenuItem, ExperienceItem, GalleryItem, CateringPackage, Testimonial, FAQItem } from '../types';

// High-resolution warm editorial cafe and food photography assets
const heroCoffeeImg = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop";
const aboutInteriorImg = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2000&auto=format&fit=crop";
const ps5LoungeImg = "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop";
const signatureChaiImg = "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1000&auto=format&fit=crop";
const chessBoardgamesImg = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=1000&auto=format&fit=crop";

export const HERO_ASSETS = {
  heroBg: heroCoffeeImg,
  aboutInterior: aboutInteriorImg,
  ps5Lounge: ps5LoungeImg,
  signatureChai: signatureChaiImg,
  chessBoardgames: chessBoardgamesImg,
};

export const MENU_ITEMS: MenuItem[] = [
  // CHAI
  {
    id: 'chai-1',
    name: "Saffron Elaichi Chai",
    category: 'chai',
    price: '₹180',
    description: "Slow-brewed whole milk infused with authentic Kashmiri saffron, organic green cardamom, and golden caramelized sugar crust.",
    image: signatureChaiImg,
    tags: ["Chef's Signature", "Best Seller", "Clay Kulhad"],
    isSignature: true,
    isVeg: true,
    calories: "160 kcal",
    ingredients: ["Kashmiri Saffron", "Cardamom", "Caramelized Sugar", "Whole Milk", "Single-Estate Assam Tea"]
  },
  {
    id: 'chai-2',
    name: "Hyderabadi Dum Irani Chai",
    category: 'chai',
    price: '₹140',
    description: "Authentic double-boiled condensed tea reduction served with a pair of freshly baked Osmania biscuits.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=1000&auto=format&fit=crop",
    tags: ["Heritage Classic", "Includes Osmania Biscuits"],
    isSignature: true,
    isVeg: true,
    calories: "190 kcal",
    ingredients: ["Condensed Whole Milk", "Assam CTC Tea", "Cardamom", "Osmania Biscuit"]
  },
  {
    id: 'chai-3',
    name: "Rose & Cardamom Kulhad Chai",
    category: 'chai',
    price: '₹160',
    description: "Aromatic black tea simmered with sun-dried Kannauj rose petals and green cardamom in unglazed clay pottery.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1000&auto=format&fit=crop",
    tags: ["Aromatic", "Clay Pot"],
    isVeg: true,
    calories: "150 kcal",
    ingredients: ["Kannauj Rose Petals", "Green Cardamom", "Assam Tea", "Whole Milk"]
  },

  // HOT DRINKS
  {
    id: 'hot-1',
    name: "Golden Turmeric Saffron Latte",
    category: 'hot-drinks',
    price: '₹210',
    description: "Velvety warm almond milk steamed with organic Lakadong turmeric, saffron threads, ginger, and raw wildflower honey.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=1000&auto=format&fit=crop",
    tags: ["Wellness Brew", "Caffeine-Free"],
    isVeg: true,
    calories: "140 kcal",
    ingredients: ["Lakadong Turmeric", "Kashmiri Saffron", "Almond Milk", "Ginger", "Wildflower Honey"]
  },
  {
    id: 'hot-2',
    name: "Artisanal Spiced Hot Chocolate",
    category: 'hot-drinks',
    price: '₹240',
    description: "Melted 70% dark Belgian chocolate whisked with steamed whole milk, a pinch of Ceylon cinnamon, and toasted marshmallow.",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=1000&auto=format&fit=crop",
    tags: ["Decadent", "Warm Comfort"],
    isSignature: true,
    isVeg: true,
    calories: "310 kcal",
    ingredients: ["70% Belgian Dark Chocolate", "Ceylon Cinnamon", "Steamed Milk", "Toasted Marshmallow"]
  },

  // COFFEE
  {
    id: 'coffee-1',
    name: "Single-Origin Pour Over",
    category: 'coffee',
    price: '₹210',
    description: "Hand-poured Chikmagalur Arabica with clear notes of jasmine, stone fruit, and dark cocoa finish.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop",
    tags: ["Manual Brew", "Specialty Coffee"],
    isVeg: true,
    calories: "10 kcal",
    ingredients: ["100% Chikmagalur Arabica Beans", "Filtered Mineral Water"]
  },
  {
    id: 'coffee-2',
    name: "Spanish Saffron Cortado",
    category: 'coffee',
    price: '₹230',
    description: "Double espresso shot cut with silky condensed milk and a pinch of Spanish saffron threads.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=1000&auto=format&fit=crop",
    tags: ["Signature Coffee", "Rich & Silky"],
    isSignature: true,
    isVeg: true,
    calories: "160 kcal",
    ingredients: ["Double Espresso", "Condensed Milk", "Spanish Saffron", "Textured Whole Milk"]
  },
  {
    id: 'coffee-3',
    name: "Artisanal Hazelnut Cold Coffee",
    category: 'coffee',
    price: '₹220',
    description: "Single-origin Arabica espresso poured over chilled whole milk with hazelnut undertones and dark cocoa dust.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1000&auto=format&fit=crop",
    tags: ["Cold Brew", "Best Seller"],
    isSignature: true,
    isVeg: true,
    calories: "180 kcal",
    ingredients: ["100% Arabica Espresso", "Whole Milk", "Hazelnut Essence", "Dark Cocoa Dust"]
  },

  // COLD DRINKS
  {
    id: 'cold-1',
    name: "Smoked Vanilla Nitro Cold Brew",
    category: 'cold-drinks',
    price: '₹240',
    description: "18-hour cold steeped Arabica coffee infused with pure nitrogen for a cascading velvet crema, vanilla bean syrup, and ice.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1000&auto=format&fit=crop",
    tags: ["Nitro Infused", "Super Smooth"],
    isVeg: true,
    calories: "90 kcal",
    ingredients: ["18-Hour Cold Brew Coffee", "Nitrogen Gas", "Vanilla Bean Syrup"]
  },
  {
    id: 'cold-2',
    name: "Belgian Chocolate Velvet Shake",
    category: 'cold-drinks',
    price: '₹250',
    description: "Ultra-thick blend of 70% dark Belgian chocolate, whole cream, and vanilla bean gelato, topped with whipped cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1000&auto=format&fit=crop",
    tags: ["Indulgent", "Kid Friendly"],
    isVeg: true,
    calories: "420 kcal",
    ingredients: ["Belgian Dark Chocolate", "Vanilla Gelato", "Whole Milk", "Whipped Cream"]
  },

  // MOCKTAILS
  {
    id: 'mocktail-1',
    name: "Sparkling Mint & Lime Mojito",
    category: 'mocktails',
    price: '₹190',
    description: "Fresh spearmint leaves muddled with key lime juice, raw cane sugar syrup, and fizzy soda over crystal crushed ice.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop",
    tags: ["Refreshing", "Zero Proof"],
    isVeg: true,
    calories: "120 kcal",
    ingredients: ["Spearmint", "Key Lime Juice", "Cane Sugar", "Sparkling Water"]
  },
  {
    id: 'mocktail-2',
    name: "Saffron Passionfruit Spritz",
    category: 'mocktails',
    price: '₹220',
    description: "Tropical passionfruit pulp shaken with saffron syrup, fresh lemon, and sparkling tonic water garnished with rosemary.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=1000&auto=format&fit=crop",
    tags: ["Artisanal Spritz", "Signature"],
    isSignature: true,
    isVeg: true,
    calories: "130 kcal",
    ingredients: ["Passionfruit Pulp", "Saffron Syrup", "Lemon Juice", "Tonic Water", "Fresh Rosemary"]
  },

  // SNACKS
  {
    id: 'snack-1',
    name: "Crispy Peri Peri Fries",
    category: 'snacks',
    price: '₹210',
    description: "Golden hand-cut potato fries tossed in fiery African peri-peri spice dust, served hot with house-made garlic herb aioli.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop",
    tags: ["Spiced", "Popular Snack"],
    isVeg: true,
    calories: "320 kcal",
    ingredients: ["Russet Potatoes", "Peri Peri Seasoning", "Garlic Aioli"]
  },
  {
    id: 'snack-2',
    name: "Moe'Z Loaded Cheese Nachos",
    category: 'snacks',
    price: '₹320',
    description: "Crispy yellow corn tortilla chips drenched in melted 3-cheese queso, pickled jalapeños, fresh avocado mash, and salsa.",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=1000&auto=format&fit=crop",
    tags: ["Great for Sharing", "Gamers Favorite"],
    isSignature: true,
    isVeg: true,
    calories: "520 kcal",
    ingredients: ["Corn Tortillas", "Queso Blanco", "Jalapeños", "Avocado", "Pico De Gallo"]
  },
  {
    id: 'snack-3',
    name: "Special Masala Cheese Maggi",
    category: 'snacks',
    price: '₹180',
    description: "Steaming bowl of 7-spice masala Maggi noodles cooked with butter, topped with melted cheddar cheese and fresh herbs.",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=1000&auto=format&fit=crop",
    tags: ["Comfort Classic"],
    isVeg: true,
    calories: "310 kcal",
    ingredients: ["Noodles", "Special Spice Blend", "Cheddar Cheese", "Amul Butter"]
  },

  // FOOD
  {
    id: 'food-1',
    name: "Smoked Chicken Brioche Burger",
    category: 'food',
    price: '₹340',
    description: "Hickory-pulled chicken, caramelized onion jam, melted sharp cheddar, and truffle aioli tucked inside toasted golden brioche.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    tags: ["Gourmet Burger"],
    isSignature: true,
    isVeg: false,
    calories: "490 kcal",
    ingredients: ["Pulled Chicken", "Brioche Bun", "Truffle Aioli", "Caramelized Onion", "Cheddar"]
  },
  {
    id: 'food-2',
    name: "Truffle Mushroom Sourdough Sandwich",
    category: 'food',
    price: '₹310',
    description: "Wild cremini mushrooms sautéed in herb butter, whipped ricotta, and white truffle oil on charred sourdough.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1000&auto=format&fit=crop",
    tags: ["Vegetarian", "Artisanal"],
    isVeg: true,
    calories: "390 kcal",
    ingredients: ["Sourdough Bread", "Whipped Ricotta", "Cremini Mushrooms", "White Truffle Oil"]
  },
  {
    id: 'food-3',
    name: "Creamy Alfredo Penne Pasta",
    category: 'food',
    price: '₹330',
    description: "Al dente penne folded in a rich garlic butter parmesan cream sauce, finished with cracked black pepper and fresh basil.",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281292?q=80&w=1000&auto=format&fit=crop",
    tags: ["Italian Classic"],
    isVeg: true,
    calories: "450 kcal",
    ingredients: ["Penne Pasta", "Heavy Cream", "Parmesan Cheese", "Garlic Butter", "Fresh Basil"]
  },

  // DESSERTS
  {
    id: 'dessert-1',
    name: "Lotus Biscoff Baked Cheesecake",
    category: 'desserts',
    price: '₹290',
    description: "Rich baked New York style cheesecake layered with warm caramelized Lotus Biscoff spread and crushed spiced cookie crumble.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1000&auto=format&fit=crop",
    tags: ["Decadent", "Best Seller"],
    isSignature: true,
    isVeg: true,
    calories: "380 kcal",
    ingredients: ["Lotus Biscoff Spread", "Cream Cheese", "Spiced Cookie Crust", "Vanilla Bean"]
  },
  {
    id: 'dessert-2',
    name: "Double Chocolate Skillet Cookie",
    category: 'desserts',
    price: '₹270',
    description: "Gooey warm 70% dark chocolate chip cookie baked fresh in a cast iron skillet, topped with Madagascar vanilla bean gelato.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop",
    tags: ["Served Hot", "Cast Iron Special"],
    isSignature: true,
    isVeg: true,
    calories: "430 kcal",
    ingredients: ["70% Dark Chocolate", "Butter", "Vanilla Bean Gelato", "Sea Salt Flakes"]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: "Artisanal Chai & Single-Origin Coffee",
    subtitle: "Brewed to Perfection with Saffron & Cardamom",
    description: "Our chai isn't rushed; it is slow-simmered in small batches with single-estate black teas, hand-pounded spices, and authentic saffron. Accompanied by manual pour-overs for coffee purists.",
    image: signatureChaiImg,
    features: [
      "Royal Kashmiri Saffron Irani Chai",
      "Traditional Terracotta Kulhad Vessels",
      "Specialty Chikmagalur Arabica Roast",
      "Custom Dairy & Vegan Oat Milk Choices"
    ],
    badge: "The Flavor Anchor",
    ctaText: "Explore Beverage Collection",
    actionType: 'menu'
  },
  {
    id: 'exp-2',
    title: "Next-Gen PS5 Gaming Lounge",
    subtitle: "4K HDR Displays & DualSense Comfort",
    description: "Step into our private soundproof lounge booths engineered for epic battle sessions. Play the latest AAA titles on Sony PS5 consoles with ultra-responsive OLED screens and leather recliners.",
    image: ps5LoungeImg,
    features: [
      "Sony PlayStation 5 Slim Consoles",
      "55\" 120Hz 4K OLED Gaming Displays",
      "100+ Digital Titles (FC25, Tekken, Spider-Man)",
      "High-speed Fiber & Tournament Setup"
    ],
    badge: "Exclusive Lounge",
    ctaText: "Book Gaming Booth",
    actionType: 'gaming'
  },
  {
    id: 'exp-3',
    title: "Grandmaster Chess & Strategy Nook",
    subtitle: "Tactile Wood Boards & Warm Ambient Glow",
    description: "Unplug from screens and challenge friends or fellow regulars to a classic battle of minds on hand-carved mahogany chess tables surrounded by ambient warmth and soft jazz playlists.",
    image: chessBoardgamesImg,
    features: [
      "Tournament-Grade Wooden Chess Sets",
      "Quiet Corner Tables with Task Lighting",
      "Weekly Casual Blitz Tournaments",
      "Special Chess & Chai Combo Specials"
    ],
    badge: "Mindful Lounge",
    ctaText: "Reserve Chess Nook",
    actionType: 'reserve'
  },
  {
    id: 'exp-4',
    title: "Curated Board Game Vault & Carrom",
    subtitle: "Over 100+ Classic & Indie Titles",
    description: "From intense strategy games like Catan and Ticket to Ride to lively party games and smooth polished wooden Carrom boards, we have the ultimate tabletop collection for groups.",
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=1000&auto=format&fit=crop",
    features: [
      "Dedicated Board Game Hosts to Explain Rules",
      "Classic Smooth Rosewood Carrom Boards",
      "Games for Couples, Friends & Families",
      "Spill-proof Gaming Table Surfaces"
    ],
    badge: "Social Hub",
    ctaText: "Explore Game List",
    actionType: 'gaming'
  },
  {
    id: 'exp-5',
    title: "Comfort Gourmet & Fusion Bites",
    subtitle: "Artisanal Toasts, Sliders & Indulgence",
    description: "Designed for easy snacking during games or conversations. Crafted with fresh local sourdough, rich brioche, melted artisanal cheeses, and aromatic fusion spices.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1000&auto=format&fit=crop",
    features: [
      "Smoked Pulled Chicken Brioche Sliders",
      "Truffle Mushroom Sourdough Toasts",
      "House-melted 3-Cheese Queso Nachos",
      "Handcrafted Saffron Desserts"
    ],
    badge: "Culinary Craft",
    ctaText: "Preview Gourmet Menu",
    actionType: 'menu'
  },
  {
    id: 'exp-6',
    title: "Remote Work & Cozy Community Nooks",
    subtitle: "High-Speed Fiber, Power Outlets & Smooth Vibes",
    description: "Need to finish a design layout, write code, or host a casual client coffee meeting? Our ergonomic seating, abundant warm natural light, and quiet spots make productivity effortless.",
    image: aboutInteriorImg,
    features: [
      "Dedicated Fiber Wi-Fi (300 Mbps)",
      "Universal Power Outlets at Every Booth",
      "Ergonomic Plush Leather Seating",
      "Workday Coffee Refill Discounts"
    ],
    badge: "Daytime Haven",
    ctaText: "Reserve Work Booth",
    actionType: 'reserve'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // COFFEE & CHAI RITUALS
  {
    id: 'gal-1',
    title: "Pouring Royal Saffron Dum Chai",
    category: 'Coffee & Chai',
    image: signatureChaiImg,
    caption: "The golden stream of saffron-infused tea poured into traditional hand-molded clay kulhads.",
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-2',
    title: "Artisanal Latte Art Precision",
    category: 'Coffee & Chai',
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=1000&auto=format&fit=crop",
    caption: "Silky oat milk microfoam poured into single-origin dark roast ristretto espresso.",
    aspectRatio: 'square'
  },
  {
    id: 'gal-3',
    title: "Chikmagalur Single-Origin Pour-Over",
    category: 'Coffee & Chai',
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop",
    caption: "Slow drip pour-over highlighting delicate floral notes and smooth hazelnut undertones.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-4',
    title: "Copper Samovar & Fresh Spices",
    category: 'Coffee & Chai',
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1000&auto=format&fit=crop",
    caption: "Whole green cardamom pods, crushed saffron threads, and steaming ginger brewing slowly.",
    aspectRatio: 'square'
  },

  // FOOD & SIGNATURE DISHES
  {
    id: 'gal-5',
    title: "Smoked Chicken Brioche Sliders",
    category: 'Food',
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    caption: "Freshly griddled brioche sliders overflowing with smoked pulled chicken and house truffle aioli.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-6',
    title: "Truffle Mushroom Sourdough Toast",
    category: 'Food',
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1000&auto=format&fit=crop",
    caption: "Wild forest mushrooms sauteed in thyme butter on toasted artisanal sourdough.",
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-7',
    title: "Skillet Nutella Cookie & Vanilla Bean Gelato",
    category: 'Food',
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop",
    caption: "Warm cast-iron skillet cookie topped with fresh Madagascar vanilla gelato.",
    aspectRatio: 'square'
  },
  {
    id: 'gal-8',
    title: "Berry Hibiscus Craft Mocktail",
    category: 'Food',
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop",
    caption: "Cold brewed hibiscus tea with wild raspberry reduction and fresh mint sprigs.",
    aspectRatio: 'portrait'
  },

  // CAFÉ SANCTUARY & INTERIORS
  {
    id: 'gal-9',
    title: "Golden Hour Leather Nook",
    category: 'Interior',
    image: aboutInteriorImg,
    caption: "Warm afternoon light bathing our plush leather armchairs and dark walnut reading tables.",
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-10',
    title: "The Quiet Reading Corner",
    category: 'Interior',
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop",
    caption: "Subtle brass accent lamps, curated design books, and acoustic warmth in Jubilee Hills.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-11',
    title: "Artisanal Timber Counter & Clay Vessels",
    category: 'Interior',
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1000&auto=format&fit=crop",
    caption: "Handcrafted ceramics, earthy terracotta vessels, and aromatic coffee bean urns.",
    aspectRatio: 'square'
  },

  // MINDFUL PLAY & GAMING
  {
    id: 'gal-12',
    title: "Hand-Carved Walnut Chess Showdown",
    category: 'Gaming',
    image: chessBoardgamesImg,
    caption: "Intense mid-game chess strategy over steaming cups of Saffron Elaichi Chai.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-13',
    title: "PS5 VIP Gaming Suite",
    category: 'Gaming',
    image: ps5LoungeImg,
    caption: "Soundproof VIP gaming lounge equipped with 4K OLED screens and dual-sense wireless controllers.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-14',
    title: "Smooth Carrom Board Duels",
    category: 'Gaming',
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=1000&auto=format&fit=crop",
    caption: "Smooth wooden carrom board strikes under warm overhead brass pendant lighting.",
    aspectRatio: 'square'
  },

  // COMMUNITY & MOMENTS
  {
    id: 'gal-15',
    title: "Lively Group Board Game Night",
    category: 'Community',
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop",
    caption: "Friends celebrating an unexpected Catan victory amidst late-night chai rounds.",
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-16',
    title: "Shared Smiles & Evening Coffee",
    category: 'Community',
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop",
    caption: "Unfiltered conversations and genuine warmth that define life at Moe'Z Café.",
    aspectRatio: 'portrait'
  }
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'cat-1',
    name: "The Ultimate Birthday Bash & PS5 Gaming Party",
    tagline: "Unlimited Chai, PS5 Battles & Gourmet finger foods",
    guestRange: "10 - 35 Guests",
    pricePerPerson: "₹799 / guest",
    image: ps5LoungeImg,
    highlights: [
      "Exclusive access to PS5 Gaming Lounge for 3 hours",
      "Unlimited Signature Dum Chai & Cold Coffees",
      "Gourmet Finger Platter (Sliders, Nachos & sourdough bites)",
      "Customized Birthday Cake & Dedicated Host"
    ],
    idealFor: ["Birthdays", "Gaming Tournaments", "Friend Reunions"]
  },
  {
    id: 'cat-2',
    name: "Corporate Team Unwind & Board Game Mixer",
    tagline: "Chai & Chill evening for high-performing teams",
    guestRange: "15 - 50 Guests",
    pricePerPerson: "₹899 / guest",
    image: chessBoardgamesImg,
    highlights: [
      "Reserved Private Section with Board Game Facilitators",
      "Artisanal Coffee & Saffron Chai Station",
      "Multi-course Fusion Appetizers & Desserts",
      "High-speed Wi-Fi, AV Screen & Presentation Setup"
    ],
    idealFor: ["Corporate Outings", "Product Launches", "Team Milestones"]
  },
  {
    id: 'cat-3',
    name: "Private Celebration & Custom Event Buyout",
    tagline: "Entire Moe'Z Café Sanctuary reserved exclusively for you",
    guestRange: "30 - 80 Guests",
    pricePerPerson: "Custom Quote",
    image: aboutInteriorImg,
    highlights: [
      "Full venue buyout including PS5 lounge, main dining & outdoor patio",
      "Customized Live Chai Bar & Chef-curated Tasting Menu",
      "Personalized acoustic music lighting ambiance",
      "Dedicated Event Manager & Service Staff"
    ],
    idealFor: ["Anniversaries", "Private Parties", "Special Celebrations"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "Moe'Z isn't just a coffee shop—it's where our group meets every Friday night. The Royal Saffron Chai is legitimately life-changing, and the PS5 lounge setup feels like a private luxury club.",
    author: "Zayn R.",
    role: "Software Architect & Gaming Enthusiast",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    badge: "Weekly Regular"
  },
  {
    id: 't-2',
    quote: "The atmosphere is unmatched in the city. Soft ambient warm lighting, incredible truffle sourdough toasts, and hand-carved chess sets. You can actually hear yourselves talk while sipping world-class chai.",
    author: "Ananya S.",
    role: "UX Strategist & Design Lead",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    badge: "Coffee Connoisseur"
  },
  {
    id: 't-3',
    quote: "We hosted our team's annual product launch milestone at Moe'Z. The catering was flawless, the board game host kept everyone engaged, and the saffron tres leches dessert was talked about for days!",
    author: "Vikramaditya K.",
    role: "Founder, TechScale Studio",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    badge: "Corporate Event Host"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: "Do I need to book the PS5 Gaming Lounge in advance?",
    answer: "While walk-ins are welcomed subject to availability, we strongly recommend reserving your PS5 gaming station or VIP booth online via our Reservation widget to ensure zero wait time during peak evening hours (6 PM - Midnight).",
    category: "Gaming"
  },
  {
    id: 'faq-2',
    question: "What are Moe'Z Café's opening hours?",
    answer: "We are open Monday through Thursday from 10:00 AM to 11:30 PM, and Friday through Sunday from 10:00 AM to 1:30 AM for late-night Chai & Chill vibes.",
    category: "General"
  },
  {
    id: 'faq-3',
    question: "Are board games and chess free to play for café guests?",
    answer: "Yes! All our 100+ board games, chess sets, and carrom boards are completely complimentary for all guests enjoying beverages or food at Moe'Z Café.",
    category: "Gaming"
  },
  {
    id: 'faq-4',
    question: "Can I host a birthday party or corporate event at Moe'Z?",
    answer: "Absolutely! We offer customized event packages including PS5 lounge access, live chai bars, gourmet appetizers, and full venue buyouts. You can submit an enquiry in our Catering section or book directly.",
    category: "Catering"
  },
  {
    id: 'faq-5',
    question: "Do you have vegan and gluten-free options on the menu?",
    answer: "Yes, we offer organic oat milk for all our chais and specialty coffees, along with fresh sourdough vegan toasts and gluten-sensitive salad and rice bowls.",
    category: "Menu"
  }
];
