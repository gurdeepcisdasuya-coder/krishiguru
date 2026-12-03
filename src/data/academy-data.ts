export interface VisualPattern {
  title: string;
  description: string;
  asciiArt: string; // Simple visual representation using text/emojis
}

export interface Article {
  slug: string;
  title: string;
  category: 'Soil' | 'Water' | 'Pests' | 'Basics' | 'Safety' | 'Tools';
  emoji: string;
  readTime: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  content: string[];
  youtubeId?: string; // YouTube video ID for embedded tutorial
  visualPatterns?: VisualPattern[]; // Visual guides and diagrams
  faq?: { q: string; a: string }[];
}

export const academyArticles: Article[] = [
  {
    slug: 'soil-testing-basics',
    title: 'Soil Testing: Your First Step to Healthy Crops',
    category: 'Soil',
    emoji: '🧪',
    readTime: '5 min',
    level: 'Beginner',
    summary: 'Why soil testing is the foundation of successful farming and how to collect, send, and interpret a soil sample.',
    youtubeId: 'lNiodJ7ReCo', // Replace with actual agricultural video ID
    visualPatterns: [
      {
        title: 'How to Take a Zig-Zag Soil Sample',
        description: 'Do not take soil from the edges. Walk in a "Z" pattern across your field to get a representative mix.',
        asciiArt: '🌾 🌾 🌾 🌾 🌾\n  📍   📍   📍\n🌾 🌾 🌾 🌾 🌾\n    📍   📍\n🌾 🌾 🌾 🌾 🌾\n📍 = Dig 6-8 inches deep'
      },
      {
        title: 'Understanding Your Soil Health Card',
        description: 'Colors indicate nutrient status: Green = Sufficient, Yellow = Medium, Red = Deficient.',
        asciiArt: '🟢 Nitrogen (N)  : Sufficient\n🟡 Phosphorus (P): Medium\n🔴 Potassium (K) : Deficient (Apply MOP!)'
      }
    ],
    content: [
      'Soil is a living ecosystem. Before you plant a single seed, you must understand what your soil needs.',
      'A basic soil test measures pH, nitrogen (N), phosphorus (P), potassium (K), and organic carbon.',
      'How to collect: Dig 6–8 inches deep in 5–10 spots across your field in a zig-zag pattern. Mix in a clean bucket. Take ~500g to your local Krishi Vigyan Kendra (KVK).',
      'Cost: Usually ₹50–150 per sample at government labs. Soil Health Card is FREE under the Government of India scheme.',
    ],
    faq: [
      { q: 'How often should I test my soil?', a: 'Once every 2 years is ideal. Before every new season for commercial crops.' },
      { q: 'Can I test soil myself?', a: 'Home kits give rough pH only. For NPK, always use a certified lab.' },
    ],
  },
  {
    slug: 'drip-irrigation-basics',
    title: 'Drip Irrigation for Beginners',
    category: 'Water',
    emoji: '💧',
    readTime: '6 min',
    level: 'Beginner',
    summary: 'How drip irrigation saves 40–60% water and boosts yields — and how to set it up.',
    youtubeId: 'FJF49lb23b8', // Replace with actual drip irrigation video ID
    visualPatterns: [
      {
        title: 'Drip Irrigation Layout Pattern',
        description: 'Main pipe runs along the edge, sub-mains divide the field, and laterals with emitters run along crop rows.',
        asciiArt: '🚰 [PUMP + FILTER]\n │\n ╰── 🔵 Main Pipe ────┐\n      │              │\n   ┌─┴─┐          ┌─┴─┐\n   💧 💧 💧       💧 💧 💧 (Emitters)\n   🌱 🌱 🌱       🌱 🌱 🌱 (Plants)'
      }
    ],
    content: [
      'Drip irrigation delivers water directly to the root zone, drop by drop. No wastage, no evaporation.',
      'Components: Pump, filter, main pipe, sub-main, laterals with emitters.',
      'Water savings: 40–60% compared to flood irrigation. Yield increase: 20–40%.',
      'Cost: ₹40,000–60,000 per acre. Government subsidy: 55–90% through PMKSY / state schemes.',
    ],
    faq: [
      { q: 'Can I use drip for wheat?', a: 'Yes, but ROI is lower. Better for high-value crops like vegetables and orchards.' },
      { q: 'What about fertilizer?', a: 'Fertigation (fertilizer through drip) is 30% more efficient. Use water-soluble fertilizers.' },
    ],
  },
  {
    slug: 'safe-pesticide-handling',
    title: 'Safe Pesticide Handling — A Life-Saving Guide',
    category: 'Safety',
    emoji: '⚠️',
    readTime: '7 min',
    level: 'Beginner',
    summary: 'Pesticides save crops but can harm you. Learn the 10 rules every farmer must follow.',
    youtubeId: 'KKlH-et6a_g', // Replace with actual safety video ID
    visualPatterns: [
      {
        title: 'Pesticide Toxicity Color Bands',
        description: 'Always check the colored band on the pesticide label before buying or mixing.',
        asciiArt: '🔴 RED Band   = Highly Toxic (Extreme Caution)\n🟡 YELLOW Band = Moderately Toxic (Caution)\n🔵 BLUE Band  = Slightly Toxic\n🟢 GREEN Band  = Relatively Safe'
      },
      {
        title: 'Proper Spraying Direction',
        description: 'Always walk BACKWARDS and spray with the wind at your back to avoid chemical exposure.',
        asciiArt: '🌬️ Wind Direction --->\n👨‍🌾 Farmer (walking backwards) <--- 🌫️ Spray'
      }
    ],
    content: [
      'Rule 1: ALWAYS read the label. The red band = highly toxic.',
      'Rule 2: Wear full PPE — mask (N95 minimum), gloves (nitrile), goggles, apron, boots.',
      'Rule 3: Mix pesticides OUTDOORS or in well-ventilated area. Never use mouth to clear clogged nozzles.',
      'Rule 4: Spray in EARLY MORNING or LATE EVENING. Avoid midday heat and windy conditions.',
      'Rule 7: Respect Pre-Harvest Interval (PHI) — the days between last spray and harvest.',
    ],
    faq: [
      { q: 'What are poisoning symptoms?', a: 'Dizziness, nausea, blurred vision, sweating, breathing difficulty. STOP spraying immediately.' },
    ],
  },
  {
    slug: 'crop-rotation-explained',
    title: 'Crop Rotation: The Secret to Sustainable Farming',
    category: 'Basics',
    emoji: '🔄',
    readTime: '5 min',
    level: 'Beginner',
    summary: 'Why growing the same crop every year destroys your soil — and what to grow instead.',
    youtubeId: 'vkYEmC5xDDE', // Replace with actual crop rotation video ID
    visualPatterns: [
      {
        title: 'Classic 3-Year Rotation Cycle',
        description: 'Rotate crop families to break pest cycles and balance nutrients naturally.',
        asciiArt: 'Year 1: 🌾 CEREAL (Wheat)  -> Depletes Nitrogen\nYear 2: 🫘 LEGUME (Moong) -> Fixes Nitrogen\nYear 3: 🌼 OILSEED (Mustard)-> Deep roots break hardpan'
      }
    ],
    content: [
      'Monoculture (same crop every year) depletes specific nutrients and builds up pests/diseases.',
      'Crop rotation breaks pest cycles, balances nutrients, and improves soil structure.',
      'Legumes fix atmospheric nitrogen, naturally fertilizing the soil for the next cereal crop.',
      'Plan a 3-year rotation chart. Your KVK can help design one for your region.',
    ],
    faq: [
      { q: 'Can I rotate vegetables?', a: 'Yes! Never follow tomato with potato/brinjal (same family). Rotate with beans or cucurbits.' },
    ],
  },
  {
    slug: 'organic-farming-basics',
    title: "Organic Farming: Complete Beginner's Guide",
    category: 'Basics',
    emoji: '🌱',
    readTime: '8 min',
    level: 'Beginner',
    summary: 'Transition from chemical to organic farming with this comprehensive guide covering composting, bio-fertilizers, and natural pest control.',
    youtubeId: '_AM2fX24vtQ',
    visualPatterns: [
      {
        title: 'Organic vs Chemical Farming Comparison',
        description: 'Understanding the key differences in inputs and practices',
        asciiArt: 'CHEMICAL FARMING:\n Synthetic fertilizers\n☠️ Chemical pesticides\n⚡ Quick results\n\nORGANIC FARMING:\n🌿 Compost/FYM\n Bio-agents\n🌍 Sustainable long-term'
      }
    ],
    content: [
      'Organic farming avoids synthetic chemicals and focuses on natural inputs.',
      'Key principles: Soil health, biodiversity, ecological balance.',
      'Start with composting: Mix green waste (leaves) + brown waste (dry matter) + cow dung in 3:1 ratio.',
      'Use bio-fertilizers: Rhizobium for legumes, Azotobacter for cereals, PSB for phosphorus.',
      'Natural pest control: Neem oil, cow urine spray, trap crops, beneficial insects.',
    ],
    faq: [
      { q: 'How long to convert to organic?', a: '2-3 years transition period. Start with one plot.' },
      { q: 'Will yield decrease?', a: 'Initially 10-20% less, but recovers in 3-4 years with better soil health.' },
    ],
  },
  {
    slug: 'compost-making-guide',
    title: 'How to Make Quality Compost at Home',
    category: 'Soil',
    emoji: '♻️',
    readTime: '6 min',
    level: 'Beginner',
    summary: 'Turn farm waste into black gold! Learn the NADEP pit method and windrow composting techniques.',
    youtubeId: 'swLkA1cHJ4Y',
    visualPatterns: [
      {
        title: 'NADEP Pit Compost Layers',
        description: 'Proper layering for fast decomposition',
        asciiArt: 'LAYER 1: Dry leaves/straw (6 inches)\nLAYER 2: Green waste (6 inches)\nLAYER 3: Cow dung slurry (2 inches)\nLAYER 4: Soil (1 inch)\nREPEAT 4-5 times\nCOVER with soil\nREADY in 90 days!'
      }
    ],
    content: [
      'Compost is decomposed organic matter rich in nutrients.',
      'NADEP method: 10x4x3 ft pit. Layer green waste, dry waste, cow dung.',
      'Turn the pile every 15 days for aeration.',
      'Ready compost is dark brown, crumbly, earthy smell.',
      'Apply 5-10 tonnes/acre before sowing.',
    ],
    faq: [
      { q: 'How to speed up composting?', a: 'Add cow urine, maintain moisture, turn regularly.' },
    ],
  },
  {
    slug: 'water-conservation-techniques',
    title: 'Water Conservation: Every Drop Counts',
    category: 'Water',
    emoji: '💧',
    readTime: '7 min',
    level: 'Intermediate',
    summary: 'Learn mulching, rainwater harvesting, and efficient irrigation scheduling to save 40-60% water.',
    youtubeId: 'j0yjZdCPOSQ',
    visualPatterns: [
      {
        title: 'Mulching Benefits Diagram',
        description: 'How mulch protects soil and saves water',
        asciiArt: 'WITHOUT MULCH:           WITH MULCH (straw):\n☀️ Sun hits soil          ☀️ Sun hits mulch\n💨 Wind erosion          💨 Protected\n💧 Evaporation 60%       💧 Evaporation 20%\n Weed growth          🌱 No weeds'
      }
    ],
    content: [
      'Agriculture uses 80% of freshwater. Conservation is critical.',
      'Mulching: Cover soil with straw/plastic to reduce evaporation.',
      'Rainwater harvesting: Farm ponds, contour bunds, check dams.',
      'Irrigation scheduling: Water at critical growth stages only.',
      'Laser land leveling: Saves 20-25% water in flood irrigation.',
    ],
    faq: [
      { q: 'Best mulch material?', a: 'Paddy straw, wheat straw, or black plastic sheet.' },
    ],
  },
  {
    slug: 'integrated-pest-management',
    title: 'IPM: Smart Pest Control Strategy',
    category: 'Pests',
    emoji: '️',
    readTime: '9 min',
    level: 'Intermediate',
    summary: 'Integrated Pest Management combines biological, cultural, and chemical methods for sustainable control.',
    youtubeId: 'Uo05345F1C8',
    visualPatterns: [
      {
        title: 'IPM Pyramid',
        description: 'Hierarchy of pest control methods',
        asciiArt: '         Chemical (Last resort)\n       /\n      /  Biological (Predators)\n     /\n    /  Cultural (Rotation)\n   /\n  🌱 Prevention (Healthy soil)'
      }
    ],
    content: [
      'IPM uses multiple tactics: prevention, monitoring, intervention.',
      'Economic Threshold Level (ETL): Spray only when pest population justifies cost.',
      'Biological control: Release Trichogramma wasps for borers.',
      'Cultural: Crop rotation, resistant varieties, timely sowing.',
      'Chemical: Last resort, use selective pesticides, rotate molecules.',
    ],
    faq: [
      { q: 'What is ETL?', a: 'Economic Threshold Level - pest density where control cost = crop loss value.' },
    ],
  },
  {
    slug: 'seed-selection-treatment',
    title: 'Seed Selection & Treatment Guide',
    category: 'Basics',
    emoji: '🌰',
    readTime: '5 min',
    level: 'Beginner',
    summary: 'Quality seed is 30% of your yield! Learn to identify, treat, and store seeds properly.',
    youtubeId: 'l5-M7mKccPU',
    visualPatterns: [
      {
        title: 'Seed Quality Check',
        description: 'Simple tests to identify good seeds',
        asciiArt: 'GOOD SEEDS:              POOR SEEDS:\n✅ Uniform size           Mixed sizes\n✅ High germination       Low germination\n✅ Disease-free          ❌ Discolored\n✅ Certified tag         ❌ No tag'
      }
    ],
    content: [
      'Always buy certified seeds with blue/golden tag.',
      'Check germination: Place 100 seeds on wet cloth, count sprouted after 7 days.',
      'Seed treatment: Fungicide (Thiram/Carbendazim) + Bio-agents.',
      'Storage: Keep in gunny bags in dry, cool place. Avoid direct contact with floor.',
      'Never store treated seeds with food grains.',
    ],
    faq: [
      { q: 'Can I save my own seeds?', a: 'Yes for varieties (wheat, rice, pulses). No for hybrids (cotton, maize).' },
    ],
  },
  {
    slug: 'green-manure-crops',
    title: 'Green Manure: Nature\'s Fertilizer',
    category: 'Soil',
    emoji: '🌿',
    readTime: '6 min',
    level: 'Beginner',
    summary: 'Grow crops like Dhaincha and Sunhemp to fix nitrogen and improve soil structure naturally.',
    youtubeId: 'jeI9n_BFvf0',
    visualPatterns: [
      {
        title: 'Green Manure Cycle',
        description: 'How green manure enriches soil',
        asciiArt: 'STEP 1: Sow Dhaincha/Sunhemp\nSTEP 2: Grow 45-60 days\nSTEP 3: Plough into soil (flowering stage)\nSTEP 4: Decomposes in 15 days\nRESULT: +50kg N/acre + Organic matter'
      }
    ],
    content: [
      'Green manure crops fix atmospheric nitrogen (20-40 kg/acre).',
      'Best crops: Dhaincha, Sunhemp, Cowpea, Sesbania.',
      'Sow before main crop, incorporate at flowering stage.',
      'Adds organic matter, improves water holding capacity.',
      'Breaks pest cycles and suppresses weeds.',
    ],
    faq: [
      { q: 'When to incorporate?', a: 'At 50% flowering stage - maximum biomass and nitrogen.' },
    ],
  },
  {
    slug: 'weather-based-farming',
    title: 'Weather-Based Farming Decisions',
    category: 'Basics',
    emoji: '🌤️',
    readTime: '7 min',
    level: 'Intermediate',
    summary: 'Use weather forecasts to plan sowing, irrigation, and spraying for maximum efficiency.',
    youtubeId: 'Et-5OE8q25A',
    visualPatterns: [
      {
        title: 'Weather Decision Matrix',
        description: 'What to do based on forecast',
        asciiArt: 'FORECAST              ACTION\n☀️ Sunny week         Irrigate, spray pesticides\n️ Rain expected       Delay irrigation/spray\n❄️ Frost warning        Irrigate evening before\n🌡️ Heat wave           Mulch, increase irrigation'
      }
    ],
    content: [
      'Check IMD (India Meteorological Department) forecasts daily.',
      'Sowing: Wait for monsoon onset confirmation, not just first rain.',
      'Spraying: Avoid if rain expected within 6 hours.',
      'Frost protection: Light irrigation evening before frost night.',
      'Heat stress: Increase irrigation frequency, mulch soil.',
    ],
    faq: [
      { q: 'Best weather app for farmers?', a: 'Meghdoot app by IMD and ICAR - location-specific forecasts.' },
    ],
  },
  {
    slug: 'post-harvest-management',
    title: 'Post-Harvest Management & Storage',
    category: 'Basics',
    emoji: '🌱',
    readTime: '8 min',
    level: 'Intermediate',
    summary: 'Proper harvesting, threshing, drying, and storage can save 10-15% post-harvest losses.',
    youtubeId: 'hAJnRAiMNuA',
    visualPatterns: [
      {
        title: 'Grain Storage Moisture Levels',
        description: 'Safe moisture content for storage',
        asciiArt: 'CROP          SAFE MOISTURE\nWheat/Rice    12-14%\nPulses        10-12%\nOilseeds       8-10%\n\n⚠️ Above these = Fungal growth\n⚠️ Below = Weight loss'
      }
    ],
    content: [
      'Harvest at physiological maturity, not too early or late.',
      'Thresh immediately after harvest to avoid shattering.',
      'Dry grains to safe moisture level (12-14% for cereals).',
      'Clean grains: Remove dust, stones, broken grains.',
      'Storage: Use hermetic bags (Pusa bags) or silos. fumigate if needed.',
    ],
    faq: [
      { q: 'How to test moisture?', a: 'Use moisture meter or bite test (grain should be hard, not soft).' },
    ],
  },
  {
    slug: 'farm-mechanization',
    title: 'Farm Machinery for Small Farmers',
    category: 'Tools',
    emoji: '🌱',
    readTime: '7 min',
    level: 'Intermediate',
    summary: 'Modern machinery reduces drudgery and increases efficiency. Learn what to buy vs rent.',
    youtubeId: 'vMQiVsZL83M',
    visualPatterns: [
      {
        title: 'Cost-Benefit: Buy vs Rent',
        description: 'When to purchase vs custom hiring',
        asciiArt: 'BUY IF:                  RENT IF:\n>5 acres land           <2 acres land\nDaily use (tractor)      Occasional use\nCan afford maintenance   Limited budget\n\nCustom Hiring Centers: ₹500-800/acre'
      }
    ],
    content: [
      'Power tiller: Ideal for 2-5 acres, ₹60,000-80,000.',
      'Seed drill: Ensures uniform sowing, saves 20% seed.',
      'Sprayers: Knapsack (manual) or battery-operated.',
      'Harvesters: Always rent - too expensive to buy.',
      'Government subsidy: 40-50% on farm machinery.',
    ],
    faq: [
      { q: 'Best first purchase?', a: 'Power tiller or seed drill - highest ROI for small farmers.' },
    ],
  },
  {
    slug: 'government-schemes',
    title: 'Government Schemes for Farmers',
    category: 'Basics',
    emoji: '️',
    readTime: '10 min',
    level: 'Beginner',
    summary: 'Complete guide to PM-KISAN, crop insurance, subsidies, and how to apply.',
    youtubeId: 'Y3JvBB2fqio',
    visualPatterns: [
      {
        title: 'Major Schemes Quick Reference',
        description: 'Key benefits and eligibility',
        asciiArt: 'SCHEME           BENEFIT\nPM-KISAN         ₹6000/year (3 installments)\nCrop Insurance   Premium ₹200/acre max\nDrip Irrigation  55-90% subsidy\nSoil Health Card FREE testing'
      }
    ],
    content: [
      'PM-KISAN: ₹6000/year in 3 installments. All landholding farmers eligible.',
      'PM Fasal Bima Yojana: Crop insurance. Premium: 2% Kharif, 1.5% Rabi.',
      'Soil Health Card: Free testing every 3 years.',
      'Kisan Credit Card: Loan up to ₹3 lakh at 4% interest.',
      'How to apply: Visit CSC center or online at pmkisan.gov.in',
    ],
    faq: [
      { q: 'PM-KISAN eligibility?', a: 'All farmers with cultivable land. Exclude institutional landholders.' },
    ],
  },
  {
    slug: 'market-linkages',
    title: 'Selling Your Produce: Market Guide',
    category: 'Basics',
    emoji: '🌱',
    readTime: '8 min',
    level: 'Intermediate',
    summary: 'Get better prices through e-NAM, direct marketing, and value addition strategies.',
    youtubeId: 'i5xFxalePrY',
    visualPatterns: [
      {
        title: 'Price Comparison: Where to Sell',
        description: 'Different marketing channels',
        asciiArt: 'CHANNEL         PRICE      SPEED\nLocal Mandi     Market     Same day\ne-NAM           Better     2-3 days\nDirect to buyer Highest    Negotiation\nFPO             Good       Weekly'
      }
    ],
    content: [
      'e-NAM (National Agriculture Market): Online trading, transparent prices.',
      'Direct marketing: Sell to retailers, processors, or consumers.',
      'Farmer Producer Organizations (FPOs): Collective bargaining power.',
      'Value addition: Cleaning, grading, packaging increases price 20-30%.',
      'MSP (Minimum Support Price): Government guaranteed price for 23 crops.',
    ],
    faq: [
      { q: 'How to register on e-NAM?', a: 'Visit enam.gov.in or visit your local APMC mandi.' },
    ],
  },
  {
    slug: 'climate-smart-agriculture',
    title: 'Climate-Smart Agriculture Practices',
    category: 'Basics',
    emoji: '🌍',
    readTime: '9 min',
    level: 'Advanced',
    summary: 'Adapt to climate change with drought-resistant crops, conservation agriculture, and carbon farming.',
    youtubeId: 'q7JnJ0oBa94',
    visualPatterns: [
      {
        title: 'Climate Adaptation Strategies',
        description: 'Practices for changing climate',
        asciiArt: 'CHALLENGE         SOLUTION\nLess rainfall     Drought-resistant varieties\nErratic monsoon   Short-duration crops\nHigh temperature  Mulching, shade nets\nSoil degradation  Conservation tillage'
      }
    ],
    content: [
      'Climate-smart agriculture: Productivity + Adaptation + Mitigation.',
      'Conservation agriculture: Minimum tillage, crop residue retention, rotation.',
      'Drought-resistant varieties: Use stress-tolerant seeds.',
      'Carbon farming: Sequester carbon in soil through organic practices.',
      'Diversification: Multiple crops reduce climate risk.',
    ],
    faq: [
      { q: 'What is zero-till farming?', a: 'Sowing without ploughing. Saves fuel, time, improves soil health.' },
    ],
  },
  {
    slug: 'livestock-integration',
    title: 'Crop-Livestock Integration',
    category: 'Basics',
    emoji: '🐄',
    readTime: '7 min',
    level: 'Intermediate',
    summary: 'Combine crops with dairy/poultry for additional income and organic manure.',
    youtubeId: 'oPLGtVkqQ64',
    visualPatterns: [
      {
        title: 'Integrated Farming Cycle',
        description: 'How crops and livestock support each other',
        asciiArt: '🌾 Crop residues → Feed for cattle\n🐄 Cattle dung → Compost/Biogas\n⚡ Biogas → Energy for farm\n🌱 Compost → Fertilizer for crops\n💰 Milk/Meat → Additional income'
      }
    ],
    content: [
      'Integrated farming increases income and sustainability.',
      'Dairy: 2-3 cows provide manure for 2 acres + regular income.',
      'Poultry: 100-200 birds for small farmers. Manure rich in NPK.',
      'Biogas: 1 cow produces enough for cooking fuel.',
      'Crop residues: Wheat/paddy straw as cattle feed (treat with urea).',
    ],
    faq: [
      { q: 'Best breed for small farmers?', a: 'Crossbred cows (HF x Sahiwal) for milk, local breeds for hardiness.' },
    ],
  },
  {
    slug: 'digital-tools-farmers',
    title: 'Digital Tools Every Farmer Should Use',
    category: 'Tools',
    emoji: '📱',
    readTime: '6 min',
    level: 'Beginner',
    summary: 'Mobile apps for weather, market prices, expert advice, and government schemes.',
    youtubeId: 'C5szGQL23pY',
    visualPatterns: [
      {
        title: 'Essential Farming Apps',
        description: 'Must-have apps for modern farmers',
        asciiArt: 'APP              USE\nMeghdoot         5-day weather forecast\nKisan Suvidha    Market prices, schemes\ne-NAM            Online mandi trading\nIFFCO Kisan      Expert advice, tips\nSoil Health Card Test results'
      }
    ],
    content: [
      'Digital agriculture is the future. Start with these apps.',
      'Meghdoot (IMD): Location-specific weather forecasts.',
      'Kisan Suvidha (Govt): Prices, dealers, weather, schemes.',
      'IFFCO Kisan: Crop advisory, expert chat, news.',
      'AgriMarket: Real-time commodity prices across India.',
      'YouTube: Subscribe to agricultural channels for video tutorials.',
    ],
    faq: [
      { q: 'Do I need smartphone?', a: 'Basic phone works for SMS services, but smartphone gives full benefits.' },
    ],
  },
];