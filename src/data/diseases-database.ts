export type DiseaseCause = 'Fungal' | 'Bacterial' | 'Viral' | 'Nematode' | 'Nutrient' | 'Pest';
export type AffectedPart = 'Leaf' | 'Stem' | 'Root' | 'Fruit' | 'Flower' | 'Whole Plant';
export type Symptom = 'Spots' | 'Wilting' | 'Discoloration' | 'Holes' | 'Powdery Coating' | 'Rot' | 'Galls' | 'Curling' | 'Stunted Growth';

export interface Disease {
  slug: string;
  name: string;
  affectedCrops: string[];
  cause: DiseaseCause;
  pathogen?: string;
  affectedParts: AffectedPart[];
  symptoms: Symptom[];
  earlyWarningSigns: string[];
  description: string;
  imagePlaceholder: string;
  organicRemedies: { title: string; recipe: string; application: string }[];
  chemicalRemedies: { product: string; dosage: string; timing: string; safetyGear: string[]; precautions: string }[];
  prevention: string[];
}

export const diseasesDatabase: Disease[] = [
  {
    slug: 'leaf-rust',
    name: 'Leaf Rust (Wheat)',
    affectedCrops: ['wheat'],
    cause: 'Fungal',
    pathogen: 'Puccinia triticina',
    affectedParts: ['Leaf'],
    symptoms: ['Spots', 'Discoloration'],
    earlyWarningSigns: [
      'Small orange-brown pustules on lower leaves',
      'Pustules rupture releasing powdery spores',
      'Appears during warm, humid weather',
    ],
    description:
      'Leaf rust is the most common wheat disease. Orange-brown pustules appear on leaves, reducing photosynthetic area and causing significant yield loss if uncontrolled.',
    imagePlaceholder: '🟠 Orange-brown pustules on wheat leaves',
    organicRemedies: [
      { title: 'Neem Oil Spray', recipe: '5 ml neem oil + 1 ml liquid soap in 1 L water', application: 'Spray every 7 days at first sign' },
      { title: 'Cow Urine Ferment', recipe: 'Aged cow urine diluted 1:5 with water', application: 'Foliar spray weekly' },
    ],
    chemicalRemedies: [
      { product: 'Propiconazole 25% EC', dosage: '1 ml/L', timing: 'At first pustule appearance, repeat after 15 days', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Stop 15 days before harvest. Do not spray during flowering.' },
      { product: 'Tebuconazole 25.9% EC', dosage: '0.1%', timing: 'Preventive at jointing', safetyGear: ['Mask', 'Gloves'], precautions: 'Rotate with other triazoles.' },
    ],
    prevention: [
      'Use resistant varieties (e.g., HD-3086, PBW-343)',
      'Timely sowing (first week of November)',
      'Avoid late irrigation during flowering',
      'Destroy volunteer wheat plants',
    ],
  },
  {
    slug: 'powdery-mildew',
    name: 'Powdery Mildew',
    affectedCrops: ['wheat', 'mustard', 'chickpea'],
    cause: 'Fungal',
    pathogen: 'Blumeria graminis',
    affectedParts: ['Leaf', 'Stem'],
    symptoms: ['Powdery Coating', 'Discoloration'],
    earlyWarningSigns: [
      'White powdery patches on upper leaf surface',
      'Patches expand and turn grayish',
      'Common in cool, dry weather',
    ],
    description:
      'Powdery mildew appears as white powdery fungal growth on leaves and stems. Severely affected leaves turn yellow and dry prematurely.',
    imagePlaceholder: '⚪ White powdery coating on leaves',
    organicRemedies: [
      { title: 'Milk Spray', recipe: '1 part milk + 9 parts water', application: 'Spray every 7–10 days' },
      { title: 'Baking Soda Spray', recipe: '5 g baking soda + 2 ml soap in 1 L water', application: 'Weekly' },
    ],
    chemicalRemedies: [
      { product: 'Carbendazim 50% WP', dosage: '1 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves'], precautions: 'Stop 15 days before harvest.' },
      { product: 'Sulphur 80% WDG', dosage: '2 g/L', timing: 'Preventive', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Do not spray above 30°C.' },
    ],
    prevention: [
      'Adequate plant spacing for air circulation',
      'Avoid excess nitrogen',
      'Use resistant varieties',
      'Remove crop debris after harvest',
    ],
  },
  {
    slug: 'root-rot',
    name: 'Root Rot',
    affectedCrops: ['wheat', 'chickpea', 'tomato'],
    cause: 'Fungal',
    pathogen: 'Rhizoctonia solani / Fusarium spp.',
    affectedParts: ['Root', 'Stem', 'Whole Plant'],
    symptoms: ['Wilting', 'Rot', 'Discoloration', 'Stunted Growth'],
    earlyWarningSigns: [
      'Yellowing of lower leaves',
      'Plants wilt during hot hours, recover at night',
      'Brown, rotten roots on uprooting',
    ],
    description:
      'Root rot is a soil-borne disease causing decay of root system. Plants show wilting, stunting, and eventual death. Favored by waterlogged soils.',
    imagePlaceholder: '🟤 Brown rotten roots, yellowing plant',
    organicRemedies: [
      { title: 'Trichoderma viride', recipe: '5 g/L + FYM', application: 'Soil drench at base, 0.5 L/plant' },
      { title: 'Pseudomonas fluorescens', recipe: '10 g/L', application: 'Root dip at transplanting + soil drench' },
    ],
    chemicalRemedies: [
      { product: 'Carbendazim', dosage: '1 g/L', timing: 'Soil drench at first symptom', safetyGear: ['Mask', 'Gloves', 'Boots'], precautions: 'Drench 0.5 L/plant. Avoid waterlogging.' },
      { product: 'Metalaxyl + Mancozeb', dosage: '2.5 g/L', timing: 'Preventive', safetyGear: ['Full PPE'], precautions: 'Effective against oomycete root rots.' },
    ],
    prevention: [
      'Ensure proper drainage',
      'Crop rotation with non-host crops (3-year cycle)',
      'Seed treatment with fungicides',
      'Use bioagents (Trichoderma) in soil',
      'Avoid waterlogging',
    ],
  },
  {
    slug: 'early-blight',
    name: 'Early Blight',
    affectedCrops: ['tomato', 'potato'],
    cause: 'Fungal',
    pathogen: 'Alternaria solani',
    affectedParts: ['Leaf', 'Stem', 'Fruit'],
    symptoms: ['Spots', 'Discoloration'],
    earlyWarningSigns: [
      'Small dark brown spots on older leaves',
      'Spots show concentric rings (target board appearance)',
      'Leaves yellow and drop from bottom up',
    ],
    description:
      'Early blight is a common fungal disease of solanaceous crops. Target-board spots on leaves, stem lesions, and fruit rot cause significant losses.',
    imagePlaceholder: '🟤 Target-board spots on tomato leaves',
    organicRemedies: [
      { title: 'Bordeaux Mixture', recipe: '1% (1 kg CuSO4 + 1 kg lime in 100 L)', application: 'Preventive spray every 10–15 days' },
      { title: 'Pseudomonas', recipe: '5 g/L', application: 'Weekly foliar spray' },
    ],
    chemicalRemedies: [
      { product: 'Mancozeb 75% WP', dosage: '2.5 g/L', timing: 'Preventive from 30 DAS', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Stop 7 days before harvest.' },
      { product: 'Chlorothalonil', dosage: '2 g/L', timing: 'Every 10 days', safetyGear: ['Mask', 'Gloves'], precautions: 'Rotate with systemic fungicides.' },
    ],
    prevention: [
      'Use disease-free seeds/transplants',
      'Stake plants for air circulation',
      'Mulch to prevent soil splash',
      'Remove infected leaves immediately',
      '3-year crop rotation',
    ],
  },
  {
    slug: 'late-blight',
    name: 'Late Blight',
    affectedCrops: ['potato', 'tomato'],
    cause: 'Fungal',
    pathogen: 'Phytophthora infestans',
    affectedParts: ['Leaf', 'Stem', 'Fruit'],
    symptoms: ['Spots', 'Rot', 'Discoloration', 'Wilting'],
    earlyWarningSigns: [
      'Water-soaked pale green patches on leaf tips',
      'White cottony growth on underside in humid weather',
      'Rapid spread during cool, wet weather',
    ],
    description:
      'Late blight is the most destructive potato disease. Can destroy entire crop in 10–15 days under favorable conditions. Caused famous Irish potato famine.',
    imagePlaceholder: '🟢 Water-soaked lesions with white mold',
    organicRemedies: [
      { title: 'Bordeaux Mixture', recipe: '1%', application: 'Preventive every 7–10 days' },
      { title: 'Trichoderma + Pseudomonas mix', recipe: '5 g/L each', application: 'Weekly' },
    ],
    chemicalRemedies: [
      { product: 'Mancozeb + Metalaxyl', dosage: '2.5 + 1 g/L', timing: 'Preventive from 30 DAS, every 7 days in wet weather', safetyGear: ['Full PPE'], precautions: 'MOST CRITICAL. Spray before rain if possible.' },
      { product: 'Cymoxanil + Mancozeb', dosage: '3 g/L', timing: 'Curative at first symptom', safetyGear: ['Full PPE'], precautions: 'Has systemic action.' },
    ],
    prevention: [
      'Use certified disease-free seed tubers',
      'Hill up soil around plants',
      'Avoid overhead irrigation',
      'Destroy volunteer potato plants',
      'Harvest promptly at maturity',
    ],
  },
  {
    slug: 'rice-blast',
    name: 'Rice Blast',
    affectedCrops: ['rice'],
    cause: 'Fungal',
    pathogen: 'Magnaporthe oryzae',
    affectedParts: ['Leaf', 'Stem', 'Flower'],
    symptoms: ['Spots', 'Wilting'],
    earlyWarningSigns: [
      'Diamond-shaped spots with gray center and brown border',
      'Node blast causes stem breakage',
      'Favored by cool nights, high humidity',
    ],
    description:
      'Rice blast is the most devastating rice disease worldwide. Diamond-shaped leaf spots, node blast, and neck blast can cause 50–100% yield loss.',
    imagePlaceholder: '💎 Diamond-shaped spots on rice leaves',
    organicRemedies: [
      { title: 'Pseudomonas fluorescens', recipe: '10 g/L', application: 'Spray at tillering and panicle initiation' },
      { title: 'Trichoderma', recipe: '5 g/L', application: 'Seed treatment + foliar' },
    ],
    chemicalRemedies: [
      { product: 'Tricyclazole 75% WP', dosage: '0.6 g/L', timing: 'At first symptom, repeat after 15 days', safetyGear: ['Mask', 'Gloves', 'Apron'], precautions: 'Stop 20 days before harvest.' },
      { product: 'Isoprothiolane', dosage: '1.5 ml/L', timing: 'Preventive at PI stage', safetyGear: ['Full PPE'], precautions: 'Systemic action.' },
    ],
    prevention: [
      'Use resistant varieties',
      'Balanced fertilization (avoid excess N)',
      'Maintain proper water depth',
      'Seed treatment with fungicides',
      'Destroy crop residues',
    ],
  },
  {
    slug: 'bacterial-blight',
    name: 'Bacterial Blight (Rice)',
    affectedCrops: ['rice'],
    cause: 'Bacterial',
    pathogen: 'Xanthomonas oryzae',
    affectedParts: ['Leaf'],
    symptoms: ['Discoloration', 'Wilting'],
    earlyWarningSigns: [
      'Water-soaked stripes on leaf margins',
      'Yellow to white wilting (kresek) in seedlings',
      'Bacterial ooze visible in morning dew',
    ],
    description:
      'Bacterial blight causes leaf wilting and yellowing. Kresek phase in seedlings is most destructive. Favored by high nitrogen, humid weather.',
    imagePlaceholder: '🟡 Yellow striped leaves with wilting',
    organicRemedies: [
      { title: 'Copper hydroxide (organic-approved)', recipe: '2 g/L', application: 'Preventive spray' },
      { title: 'Neem + Pseudomonas', recipe: '3 ml + 5 g/L', application: 'Weekly' },
    ],
    chemicalRemedies: [
      { product: 'Streptocycline + Copper oxychloride', dosage: '0.5 g + 2 g/L', timing: 'At first symptom, repeat 10 days', safetyGear: ['Mask', 'Gloves'], precautions: 'Most effective combination.' },
      { product: 'Copper hydroxide', dosage: '2 g/L', timing: 'Preventive', safetyGear: ['Mask', 'Gloves'], precautions: 'Phytotoxic at high doses.' },
    ],
    prevention: [
      'Use certified disease-free seeds',
      'Avoid excess nitrogen',
      'Proper field drainage',
      'Resistant varieties',
      'Destroy infected stubble',
    ],
  },
  {
    slug: 'bacterial-wilt',
    name: 'Bacterial Wilt (Tomato)',
    affectedCrops: ['tomato', 'potato'],
    cause: 'Bacterial',
    pathogen: 'Ralstonia solanacearum',
    affectedParts: ['Root', 'Stem', 'Whole Plant'],
    symptoms: ['Wilting', 'Rot', 'Discoloration'],
    earlyWarningSigns: [
      'Sudden wilting of upper leaves while lower remain green',
      'Brown streaks inside stem when cut',
      'Milky ooze in water test (positive diagnosis)',
    ],
    description:
      'Bacterial wilt is a soil-borne disease causing sudden wilting and death. Bacteria block water-conducting vessels. Very difficult to control once established.',
    imagePlaceholder: '🥀 Sudden wilting, brown stem interior',
    organicRemedies: [
      { title: 'Trichoderma + Pseudomonas', recipe: '10 g/L each', application: 'Soil drench at transplanting' },
      { title: 'Neem cake', recipe: '500 kg/acre', application: 'Basal application' },
    ],
    chemicalRemedies: [
      { product: 'Copper oxychloride', dosage: '3 g/L', timing: 'Soil drench at first symptom', safetyGear: ['Full PPE'], precautions: 'Limited efficacy. Remove infected plants.' },
      { product: 'Streptomycin sulphate', dosage: '0.5 g/L', timing: 'Soil drench', safetyGear: ['Full PPE'], precautions: 'Restricted use in many regions.' },
    ],
    prevention: [
      'Long crop rotation (3–4 years)',
      'Use resistant varieties',
      'Solarize nursery beds',
      'Healthy transplants only',
      'Avoid waterlogging',
      'Remove and burn infected plants',
    ],
  },
  {
    slug: 'scab',
    name: 'Potato Scab',
    affectedCrops: ['potato'],
    cause: 'Bacterial',
    pathogen: 'Streptomyces scabies',
    affectedParts: ['Fruit'],
    symptoms: ['Spots', 'Galls'],
    earlyWarningSigns: [
      'Small brown raised spots on young tubers',
      'Spots enlarge and become corky',
      'Favored by alkaline, dry soils',
    ],
    description:
      'Potato scab causes corky, raised lesions on tuber surface. Affects marketability but not edibility. Favored by high pH and dry conditions during tuberization.',
    imagePlaceholder: '🥔 Corky raised spots on potato skin',
    organicRemedies: [
      { title: 'Soil acidification', recipe: 'Apply elemental sulphur to lower pH', application: 'Before planting' },
      { title: 'Green manure', recipe: 'Oat or rye cover crop', application: 'Before potato season' },
    ],
    chemicalRemedies: [
      { product: 'Fluazinam', dosage: 'As per label', timing: 'At tuber initiation', safetyGear: ['Full PPE'], precautions: 'Limited availability.' },
    ],
    prevention: [
      'Maintain soil pH below 5.5',
      'Use scab-resistant varieties',
      'Adequate irrigation during tuberization',
      'Use disease-free seed',
      'Long rotations with non-host crops',
      'Incorporation of green manures',
    ],
  },
  {
    slug: 'bacterial-blight-cotton',
    name: 'Bacterial Leaf Blight (Cotton)',
    affectedCrops: ['cotton'],
    cause: 'Bacterial',
    pathogen: 'Xanthomonas citri pv. malvacearum',
    affectedParts: ['Leaf'],
    symptoms: ['Spots', 'Discoloration'],
    earlyWarningSigns: [
      'Angular water-soaked spots between leaf veins',
      'Spots turn black, leaves appear burnt',
      'Bolls show black water-soaked lesions',
    ],
    description:
      'Cotton bacterial blight causes angular leaf spots and black boll lesions. Favored by warm, humid weather and overhead irrigation.',
    imagePlaceholder: '🍂 Angular black spots on cotton leaves',
    organicRemedies: [
      { title: 'Copper hydroxide', recipe: '2 g/L', application: 'Preventive spray' },
      { title: 'Pseudomonas', recipe: '5 g/L', application: 'Weekly' },
    ],
    chemicalRemedies: [
      { product: 'Streptocycline + Copper', dosage: '0.5 g + 2 g/L', timing: 'At first symptom', safetyGear: ['Full PPE'], precautions: 'Repeat 10 days.' },
    ],
    prevention: [
      'Use disease-free seed',
      'Acid delinting of seed',
      'Resistant varieties',
      'Avoid overhead irrigation',
      'Crop rotation',
    ],
  },
  {
    slug: 'cotton-wilt',
    name: 'Cotton Wilt',
    affectedCrops: ['cotton'],
    cause: 'Fungal',
    pathogen: 'Fusarium oxysporum f.sp. vasinfectum',
    affectedParts: ['Root', 'Stem', 'Whole Plant'],
    symptoms: ['Wilting', 'Discoloration', 'Stunted Growth'],
    earlyWarningSigns: [
      'Yellowing and wilting of lower leaves',
      'Brown discoloration of vascular tissue',
      'One-sided wilting common',
    ],
    description:
      'Fusarium wilt is a soil-borne disease blocking water transport. Causes yellowing, wilting, and death. Persists in soil for years.',
    imagePlaceholder: '🥀 One-sided yellowing, brown vascular tissue',
    organicRemedies: [
      { title: 'Trichoderma viride', recipe: '10 g/kg seed + soil application', application: 'Seed treatment + soil drench' },
      { title: 'Neem cake', recipe: '500 kg/acre', application: 'Basal' },
    ],
    chemicalRemedies: [
      { product: 'Carbendazim', dosage: '1 g/L', timing: 'Soil drench', safetyGear: ['Full PPE'], precautions: 'Limited efficacy.' },
    ],
    prevention: [
      'Resistant varieties (most effective)',
      'Long crop rotation',
      'Healthy seed',
      'Bioagents in soil',
      'Avoid water stress',
    ],
  },
  {
    slug: 'downy-mildew',
    name: 'Downy Mildew (Maize)',
    affectedCrops: ['maize', 'mustard'],
    cause: 'Fungal',
    pathogen: 'Peronosclerospora sorghi',
    affectedParts: ['Leaf', 'Whole Plant'],
    symptoms: ['Discoloration', 'Stunted Growth'],
    earlyWarningSigns: [
      'Yellow streaks along leaf veins',
      'White downy growth on underside',
      'Severely infected plants become barren',
    ],
    description:
      'Downy mildew causes chlorotic streaks and stunting. Systemic infection leads to barren plants. Favored by cool, humid weather.',
    imagePlaceholder: '🌿 Yellow streaks with white downy growth',
    organicRemedies: [
      { title: 'Metalaxyl seed treatment', recipe: '6 g/kg seed', application: 'Before sowing' },
    ],
    chemicalRemedies: [
      { product: 'Metalaxyl + Mancozeb', dosage: '2.5 g/L', timing: 'Preventive', safetyGear: ['Full PPE'], precautions: 'Rogue infected plants.' },
    ],
    prevention: [
      'Resistant hybrids',
      'Seed treatment',
      'Rogue infected plants early',
      'Timely sowing',
      'Crop rotation',
    ],
  },
  {
    slug: 'turcicum-blight',
    name: 'Northern Leaf Blight (Maize)',
    affectedCrops: ['maize'],
    cause: 'Fungal',
    pathogen: 'Exserohilum turcicum',
    affectedParts: ['Leaf'],
    symptoms: ['Spots', 'Discoloration'],
    earlyWarningSigns: [
      'Long elliptical gray-green lesions (5–15 cm)',
      'Lesions turn tan with dark borders',
      'Starts on lower leaves, moves up',
    ],
    description:
      'Northern leaf blight causes long cigar-shaped lesions. Severe infection reduces photosynthetic area and yield.',
    imagePlaceholder: '🌽 Long elliptical tan lesions on maize',
    organicRemedies: [
      { title: 'Trichoderma', recipe: '5 g/L', application: 'Preventive spray' },
    ],
    chemicalRemedies: [
      { product: 'Mancozeb', dosage: '2.5 g/L', timing: 'Preventive at V6-V8', safetyGear: ['Mask', 'Gloves'], precautions: 'Repeat 10–15 days.' },
      { product: 'Propiconazole', dosage: '1 ml/L', timing: 'At first symptom', safetyGear: ['Full PPE'], precautions: 'Systemic.' },
    ],
    prevention: [
      'Resistant hybrids',
      'Crop rotation',
      'Tillage to bury residues',
      'Balanced nutrition',
    ],
  },
  {
    slug: 'wilt',
    name: 'Chickpea Wilt',
    affectedCrops: ['chickpea'],
    cause: 'Fungal',
    pathogen: 'Fusarium udum',
    affectedParts: ['Root', 'Stem', 'Whole Plant'],
    symptoms: ['Wilting', 'Discoloration', 'Stunted Growth'],
    earlyWarningSigns: [
      'Yellowing from top downward',
      'Brown discoloration of roots',
      'Plants pull easily from soil',
    ],
    description:
      'Chickpea wilt is a major soil-borne disease. Causes yellowing, wilting, and plant death. Severe in poorly drained soils.',
    imagePlaceholder: '🥀 Yellowing chickpea plant, brown roots',
    organicRemedies: [
      { title: 'Trichoderma viride', recipe: '5 g/kg seed treatment', application: 'Seed treatment + soil application' },
      { title: 'Pseudomonas', recipe: '10 g/L', application: 'Soil drench' },
    ],
    chemicalRemedies: [
      { product: 'Carbendazim', dosage: '1 g/L', timing: 'Soil drench at first symptom', safetyGear: ['Full PPE'], precautions: '0.5 L/plant.' },
    ],
    prevention: [
      'Resistant varieties',
      'Seed treatment with bioagents',
      'Crop rotation (3 years)',
      'Good drainage',
      'Timely sowing',
    ],
  },
  {
    slug: 'ascochyta-blight',
    name: 'Ascochyta Blight',
    affectedCrops: ['chickpea'],
    cause: 'Fungal',
    pathogen: 'Ascochyta rabiei',
    affectedParts: ['Leaf', 'Stem'],
    symptoms: ['Spots', 'Wilting'],
    earlyWarningSigns: [
      'Circular light brown spots on leaves',
      'Stem lesions girdle stem causing collapse',
      'Seedling blight phase',
    ],
    description:
      'Ascochyta blight affects all above-ground parts. Seedling blight, leaf spot, and stem canker phases. Severe in cool, wet weather.',
    imagePlaceholder: '🟤 Circular spots on chickpea leaves',
    organicRemedies: [
      { title: 'Trichoderma', recipe: '5 g/kg seed', application: 'Seed treatment' },
    ],
    chemicalRemedies: [
      { product: 'Carbendazim', dosage: '1 g/L', timing: 'At first symptom, repeat 15 days', safetyGear: ['Full PPE'], precautions: 'Most effective.' },
      { product: 'Mancozeb', dosage: '2.5 g/L', timing: 'Preventive', safetyGear: ['Mask', 'Gloves'], precautions: 'Rotate with systemic.' },
    ],
    prevention: [
      'Use disease-free seed',
      'Seed treatment mandatory',
      'Resistant varieties',
      'Late sowing to avoid early wet weather',
      'Crop rotation',
    ],
  },
  {
    slug: 'white-rust',
    name: 'White Rust (Mustard)',
    affectedCrops: ['mustard'],
    cause: 'Fungal',
    pathogen: 'Albugo candida',
    affectedParts: ['Leaf', 'Stem', 'Flower'],
    symptoms: ['Spots', 'Galls'],
    earlyWarningSigns: [
      'White blister-like pustules on underside of leaves',
      'Corresponding yellow patches on upper surface',
      'Swollen, distorted stems (green ear in crucifers)',
    ],
    description:
      'White rust causes white blister-like pustules. Swollen stems and distorted flowers reduce seed set significantly.',
    imagePlaceholder: '⚪ White blisters under mustard leaves',
    organicRemedies: [
      { title: 'Neem oil', recipe: '5 ml/L', application: 'Preventive weekly' },
    ],
    chemicalRemedies: [
      { product: 'Metalaxyl + Mancozeb', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Full PPE'], precautions: 'Most effective.' },
      { product: 'Cymoxanil + Mancozeb', dosage: '3 g/L', timing: 'Curative', safetyGear: ['Full PPE'], precautions: 'Systemic action.' },
    ],
    prevention: [
      'Resistant varieties',
      'Timely sowing',
      'Avoid excess nitrogen',
      'Crop rotation',
      'Destroy crop debris',
    ],
  },
  {
    slug: 'alternaria-blight',
    name: 'Alternaria Blight (Mustard)',
    affectedCrops: ['mustard'],
    cause: 'Fungal',
    pathogen: 'Alternaria brassicae',
    affectedParts: ['Leaf', 'Stem'],
    symptoms: ['Spots', 'Discoloration'],
    earlyWarningSigns: [
      'Small brown spots with concentric rings',
      'Spots coalesce, leaves dry',
      'Black spots on pods',
    ],
    description:
      'Alternaria blight causes concentric ring spots. Severe infection defoliates plants and blackens pods, reducing yield and oil quality.',
    imagePlaceholder: '🟤 Concentric ring spots on mustard',
    organicRemedies: [
      { title: 'Pseudomonas', recipe: '5 g/L', application: 'Weekly spray' },
    ],
    chemicalRemedies: [
      { product: 'Mancozeb', dosage: '2.5 g/L', timing: 'Preventive from 30 DAS', safetyGear: ['Mask', 'Gloves'], precautions: 'Repeat 10–15 days.' },
      { product: 'Carbendazim', dosage: '1 g/L', timing: 'At first symptom', safetyGear: ['Full PPE'], precautions: 'Systemic.' },
    ],
    prevention: [
      'Disease-free seed',
      'Seed treatment',
      'Crop rotation',
      'Balanced fertilization',
      'Timely sowing',
    ],
  },
];

export const allSymptoms: Symptom[] = [
  'Spots', 'Wilting', 'Discoloration', 'Holes', 'Powdery Coating', 'Rot', 'Galls', 'Curling', 'Stunted Growth',
];

export const allAffectedParts: AffectedPart[] = [
  'Leaf', 'Stem', 'Root', 'Fruit', 'Flower', 'Whole Plant',
];