export type CropCategory = 'Cereal' | 'Vegetable' | 'Fruit' | 'Legume' | 'Cash Crop' | 'Oilseed' | 'Spice';
export type ClimateZone = 'Tropical' | 'Subtropical' | 'Temperate' | 'Arid';

export interface GrowthStage {
  name: string;
  durationDays: [number, number];
  description: string;
  icon: string;
}

export interface IrrigationEntry {
  stage: string;
  frequency: string;
  volumePerAcre: string;
  criticalWindow?: string;
  notes: string;
}

export interface FertilizerEntry {
  stage: string;
  type: 'Organic' | 'Chemical' | 'Both';
  product: string;
  dosage: string;
  method: string;
  timing?: string;
  precautions: string;
}

export interface SprayEntry {
  purpose: string;
  product: string;
  type: 'Organic' | 'Chemical';
  dosage: string;
  timing: string;
  safetyGear: string[];
  precautions: string;
}

export interface PlantingStep {
  step: number;
  title: string;
  detail: string;
}

export interface Crop {
  slug: string;
  name: string;
  scientificName: string;
  category: CropCategory;
  climate: ClimateZone[];
  emoji: string;
  heroColor: string;
  sowingSeason: string;
  harvestSeason: string;
  idealTemp: string;
  soilType: string;
  soilPH: string;
  seedRate: string;
  spacing: string;
  depth: string;
  lifecycleDays: number;
  summary: string;
  plantingSteps: PlantingStep[];
  growthStages: GrowthStage[];
  irrigation: IrrigationEntry[];
  fertilizers: FertilizerEntry[];
  sprays: SprayEntry[];
  commonDiseases: string[];
}

export const cropsDatabase: Crop[] = [
  {
    slug: 'wheat',
    name: 'Wheat',
    scientificName: 'Species wheat',
    category: 'Cereal',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Mar-Apr',
    idealTemp: '15-24°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Staple rabi cereal requiring moderate rainfall.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['wheat-blight', 'wheat-rot', 'wheat-pest']
  },
  {
    slug: 'rice',
    name: 'Rice',
    scientificName: 'Species rice',
    category: 'Cereal',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Oct-Nov',
    idealTemp: '22-32°C',
    soilType: 'Clayey',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 130,
    summary: 'Kharif staple grown in flooded paddies.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 26], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [26, 69], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [69, 101], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [101, 130], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['rice-blight', 'rice-rot', 'rice-pest']
  },
  {
    slug: 'maize',
    name: 'Maize',
    scientificName: 'Species maize',
    category: 'Cereal',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌽',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Oct-Nov',
    harvestSeason: 'Sep-Dec / Jan-Feb',
    idealTemp: '21-27°C',
    soilType: 'Loamy',
    soilPH: '5.8-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Versatile cereal with high yield potential.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🌽' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['maize-blight', 'maize-rot', 'maize-pest']
  },
  {
    slug: 'barley',
    name: 'Barley',
    scientificName: 'Species barley',
    category: 'Cereal',
    climate: ['Temperate'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Mar-Apr',
    idealTemp: '12-20°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Hardy rabi cereal, tolerant to salinity.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['barley-blight', 'barley-rot', 'barley-pest']
  },
  {
    slug: 'oats',
    name: 'Oats',
    scientificName: 'Species oats',
    category: 'Cereal',
    climate: ['Temperate'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Mar-Apr',
    idealTemp: '10-25°C',
    soilType: 'Loamy',
    soilPH: '5.5-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Cool-season crop used for fodder and grain.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['oats-blight', 'oats-rot', 'oats-pest']
  },
  {
    slug: 'sorghum',
    name: 'Sorghum',
    scientificName: 'Species sorghum',
    category: 'Cereal',
    climate: ['Tropical', 'Arid'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Oct-Nov',
    idealTemp: '25-30°C',
    soilType: 'Black Soil',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 110,
    summary: 'Drought-resistant kharif cereal (Jowar).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 22], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [22, 58], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [58, 85], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [85, 110], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sorghum-blight', 'sorghum-rot', 'sorghum-pest']
  },
  {
    slug: 'pearl-millet',
    name: 'Pearl Millet',
    scientificName: 'Species pearl millet',
    category: 'Cereal',
    climate: ['Tropical', 'Arid'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '25-35°C',
    soilType: 'Sandy',
    soilPH: '6.0-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Highly drought-tolerant (Bajra).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pearl-millet-blight', 'pearl-millet-rot', 'pearl-millet-pest']
  },
  {
    slug: 'finger-millet',
    name: 'Finger Millet',
    scientificName: 'Species finger millet',
    category: 'Cereal',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Oct-Nov',
    harvestSeason: 'Oct-Dec / Feb-Mar',
    idealTemp: '18-27°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Nutrient-rich, drought-hardy (Ragi).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['finger-millet-blight', 'finger-millet-rot', 'finger-millet-pest']
  },
  {
    slug: 'foxtail-millet',
    name: 'Foxtail Millet',
    scientificName: 'Species foxtail millet',
    category: 'Cereal',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Short-duration, low-water requirement.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['foxtail-millet-blight', 'foxtail-millet-rot', 'foxtail-millet-pest']
  },
  {
    slug: 'proso-millet',
    name: 'Proso Millet',
    scientificName: 'Species proso millet',
    category: 'Cereal',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🌾',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '18-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Quick-growing, drought-resistant.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌾' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['proso-millet-blight', 'proso-millet-rot', 'proso-millet-pest']
  },
  {
    slug: 'chickpea',
    name: 'Chickpea',
    scientificName: 'Species chickpea',
    category: 'Legume',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '18-28°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Protein-rich rabi legume, fixes nitrogen.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['chickpea-blight', 'chickpea-rot', 'chickpea-pest']
  },
  {
    slug: 'pigeon-pea',
    name: 'Pigeon Pea',
    scientificName: 'Species pigeon pea',
    category: 'Legume',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Dec-Jan',
    idealTemp: '20-30°C',
    soilType: 'Well-drained',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Deep-rooted, drought-tolerant (Arhar/Toor).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pigeon-pea-blight', 'pigeon-pea-rot', 'pigeon-pea-pest']
  },
  {
    slug: 'mung-bean',
    name: 'Mung Bean',
    scientificName: 'Species mung bean',
    category: 'Legume',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Sep-Oct',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 75,
    summary: 'Short-duration summer/kharif pulse (Moong).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 15], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [15, 40], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [40, 58], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [58, 75], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['mung-bean-blight', 'mung-bean-rot', 'mung-bean-pest']
  },
  {
    slug: 'urad-bean',
    name: 'Urad Bean',
    scientificName: 'Species urad bean',
    category: 'Legume',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Oct-Nov',
    harvestSeason: 'Sep-Oct / Jan-Feb',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 80,
    summary: 'Short-duration black gram.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 16], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [16, 42], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [42, 62], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [62, 80], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['urad-bean-blight', 'urad-bean-rot', 'urad-bean-pest']
  },
  {
    slug: 'lentil',
    name: 'Lentil',
    scientificName: 'Species lentil',
    category: 'Legume',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 110,
    summary: 'Cool-season pulse (Masoor).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 22], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [22, 58], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [58, 85], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [85, 110], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['lentil-blight', 'lentil-rot', 'lentil-pest']
  },
  {
    slug: 'field-pea',
    name: 'Field Pea',
    scientificName: 'Species field pea',
    category: 'Legume',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Rabi pulse, good for crop rotation.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['field-pea-blight', 'field-pea-rot', 'field-pea-pest']
  },
  {
    slug: 'cowpea',
    name: 'Cowpea',
    scientificName: 'Species cowpea',
    category: 'Legume',
    climate: ['Tropical'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '25-35°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Heat-tolerant legume (Lobia).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cowpea-blight', 'cowpea-rot', 'cowpea-pest']
  },
  {
    slug: 'horse-gram',
    name: 'Horse Gram',
    scientificName: 'Species horse gram',
    category: 'Legume',
    climate: ['Tropical', 'Arid'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '20-30°C',
    soilType: 'Red Soil',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Extremely drought and poor-soil tolerant.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['horse-gram-blight', 'horse-gram-rot', 'horse-gram-pest']
  },
  {
    slug: 'moth-bean',
    name: 'Moth Bean',
    scientificName: 'Species moth bean',
    category: 'Legume',
    climate: ['Tropical', 'Arid'],
    emoji: '🫘',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '25-35°C',
    soilType: 'Sandy',
    soilPH: '6.0-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Grown in arid regions, very hardy.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🫘' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['moth-bean-blight', 'moth-bean-rot', 'moth-bean-pest']
  },
  {
    slug: 'soybean',
    name: 'Soybean',
    scientificName: 'Species soybean',
    category: 'Legume',
    climate: ['Subtropical', 'Tropical'],
    emoji: '🫛',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Oct-Nov',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 95,
    summary: "The 'golden bean', excellent for rotation.",
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 19], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [19, 50], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [50, 73], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [73, 95], description: 'Fruit/grain fills and matures.', icon: '🫛' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['soybean-blight', 'soybean-rot', 'soybean-pest']
  },
  {
    slug: 'peanut',
    name: 'Peanut',
    scientificName: 'Species peanut',
    category: 'Legume',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥜',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Feb-Mar',
    harvestSeason: 'Oct-Nov / May-Jun',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 110,
    summary: 'Important oilseed and legume (Groundnut).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 22], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [22, 58], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [58, 85], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [85, 110], description: 'Fruit/grain fills and matures.', icon: '🥜' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['peanut-blight', 'peanut-rot', 'peanut-pest']
  },
  {
    slug: 'mustard',
    name: 'Mustard',
    scientificName: 'Species mustard',
    category: 'Oilseed',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌼',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Major rabi oilseed, low-input crop.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌼' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['mustard-blight', 'mustard-rot', 'mustard-pest']
  },
  {
    slug: 'sunflower',
    name: 'Sunflower',
    scientificName: 'Species sunflower',
    category: 'Oilseed',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌻',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'May-Jun / Sep-Oct',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Short-duration oilseed, drought-tolerant.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🌻' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sunflower-blight', 'sunflower-rot', 'sunflower-pest']
  },
  {
    slug: 'sesame',
    name: 'Sesame',
    scientificName: 'Species sesame',
    category: 'Oilseed',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Feb-Mar',
    harvestSeason: 'Sep-Oct / May-Jun',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Ancient oilseed, highly drought-tolerant (Til).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sesame-blight', 'sesame-rot', 'sesame-pest']
  },
  {
    slug: 'safflower',
    name: 'Safflower',
    scientificName: 'Species safflower',
    category: 'Oilseed',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌼',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 130,
    summary: 'Deep-rooted rabi oilseed (Kardi).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 26], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [26, 69], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [69, 101], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [101, 130], description: 'Fruit/grain fills and matures.', icon: '🌼' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['safflower-blight', 'safflower-rot', 'safflower-pest']
  },
  {
    slug: 'linseed',
    name: 'Linseed',
    scientificName: 'Species linseed',
    category: 'Oilseed',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Clay Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 130,
    summary: 'Rabi oilseed and fiber crop (Flax).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 26], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [26, 69], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [69, 101], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [101, 130], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['linseed-blight', 'linseed-rot', 'linseed-pest']
  },
  {
    slug: 'castor',
    name: 'Castor',
    scientificName: 'Species castor',
    category: 'Oilseed',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Dec-Jan',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Hardy perennial oilseed, drought-tolerant.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['castor-blight', 'castor-rot', 'castor-pest']
  },
  {
    slug: 'niger-seed',
    name: 'Niger Seed',
    scientificName: 'Species niger seed',
    category: 'Oilseed',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Minor rabi oilseed (Ramtil).',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['niger-seed-blight', 'niger-seed-rot', 'niger-seed-pest']
  },
  {
    slug: 'rapeseed',
    name: 'Rapeseed',
    scientificName: 'Species rapeseed',
    category: 'Oilseed',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌼',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Rabi oilseed, similar to mustard.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌼' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['rapeseed-blight', 'rapeseed-rot', 'rapeseed-pest']
  },
  {
    slug: 'coconut',
    name: 'Coconut',
    scientificName: 'Species coconut',
    category: 'Oilseed',
    climate: ['Tropical'],
    emoji: '🥥',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Year-round',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 365,
    summary: 'Perennial plantation crop, versatile.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 365], description: 'Fruit/grain fills and matures.', icon: '🥥' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['coconut-blight', 'coconut-rot', 'coconut-pest']
  },
  {
    slug: 'tomato',
    name: 'Tomato',
    scientificName: 'Species tomato',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍅',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Aug-Sep / Jan-Feb',
    harvestSeason: 'Oct-Dec / Apr-Jun',
    idealTemp: '21-27°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-6.8',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'High-value vegetable, requires staking.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🍅' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['tomato-blight', 'tomato-rot', 'tomato-pest']
  },
  {
    slug: 'potato',
    name: 'Potato',
    scientificName: 'Species potato',
    category: 'Vegetable',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🥔',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Jan-Feb',
    idealTemp: '15-20°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 95,
    summary: 'High-yield rabi crop, earthing up critical.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 19], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [19, 50], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [50, 73], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [73, 95], description: 'Fruit/grain fills and matures.', icon: '🥔' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['potato-blight', 'potato-rot', 'potato-pest']
  },
  {
    slug: 'onion',
    name: 'Onion',
    scientificName: 'Species onion',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🧅',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Oct-Nov',
    harvestSeason: 'Oct-Dec / Feb-Apr',
    idealTemp: '13-24°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Requires high sulfur/potassium for bulbs.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🧅' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['onion-blight', 'onion-rot', 'onion-pest']
  },
  {
    slug: 'brinjal',
    name: 'Brinjal',
    scientificName: 'Species brinjal',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍆',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'May-Jun / Oct-Nov',
    harvestSeason: 'Jul-Sep / Jan-Mar',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Long-harvest vegetable, warm temps needed.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🍆' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['brinjal-blight', 'brinjal-rot', 'brinjal-pest']
  },
  {
    slug: 'cauliflower',
    name: 'Cauliflower',
    scientificName: 'Species cauliflower',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥦',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug / Oct-Nov',
    harvestSeason: 'Oct-Dec / Jan-Mar',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Cool-season crop, sensitive to heat.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🥦' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cauliflower-blight', 'cauliflower-rot', 'cauliflower-pest']
  },
  {
    slug: 'cabbage',
    name: 'Cabbage',
    scientificName: 'Species cabbage',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥬',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug / Oct-Nov',
    harvestSeason: 'Oct-Dec / Jan-Mar',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Cool-season leafy vegetable.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🥬' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cabbage-blight', 'cabbage-rot', 'cabbage-pest']
  },
  {
    slug: 'okra',
    name: 'Okra',
    scientificName: 'Species okra',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Aug-Sep',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-6.8',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Heat-tolerant summer vegetable (Bhindi).',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['okra-blight', 'okra-rot', 'okra-pest']
  },
  {
    slug: 'cucumber',
    name: 'Cucumber',
    scientificName: 'Species cucumber',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥒',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Aug-Sep',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 70,
    summary: 'Short-duration summer crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 14], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [14, 37], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [37, 54], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [54, 70], description: 'Fruit/grain fills and matures.', icon: '🥒' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cucumber-blight', 'cucumber-rot', 'cucumber-pest']
  },
  {
    slug: 'bitter-gourd',
    name: 'Bitter Gourd',
    scientificName: 'Species bitter gourd',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥒',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Aug-Sep',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Summer vine crop, needs trellis (Karela).',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🥒' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['bitter-gourd-blight', 'bitter-gourd-rot', 'bitter-gourd-pest']
  },
  {
    slug: 'bottle-gourd',
    name: 'Bottle Gourd',
    scientificName: 'Species bottle gourd',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍈',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Aug-Sep',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Summer vine crop, high water need (Lauki).',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🍈' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['bottle-gourd-blight', 'bottle-gourd-rot', 'bottle-gourd-pest']
  },
  {
    slug: 'ridge-gourd',
    name: 'Ridge Gourd',
    scientificName: 'Species ridge gourd',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥒',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'Apr-May / Aug-Sep',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Summer vine crop, needs support (Torai).',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🥒' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['ridge-gourd-blight', 'ridge-gourd-rot', 'ridge-gourd-pest']
  },
  {
    slug: 'pumpkin',
    name: 'Pumpkin',
    scientificName: 'Species pumpkin',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🎃',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'May-Jun / Sep-Oct',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Vine crop, heavy feeder.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🎃' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pumpkin-blight', 'pumpkin-rot', 'pumpkin-pest']
  },
  {
    slug: 'watermelon',
    name: 'Watermelon',
    scientificName: 'Species watermelon',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍉',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar',
    harvestSeason: 'May-Jun',
    idealTemp: '25-35°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Summer fruit-vegetable, needs heat.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🍉' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['watermelon-blight', 'watermelon-rot', 'watermelon-pest']
  },
  {
    slug: 'muskmelon',
    name: 'Muskmelon',
    scientificName: 'Species muskmelon',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍈',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar',
    harvestSeason: 'May-Jun',
    idealTemp: '25-35°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Summer fruit-vegetable, sweet.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🍈' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['muskmelon-blight', 'muskmelon-rot', 'muskmelon-pest']
  },
  {
    slug: 'ash-gourd',
    name: 'Ash Gourd',
    scientificName: 'Species ash gourd',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍈',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Jun-Jul',
    harvestSeason: 'May-Jun / Sep-Oct',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Long-duration vine crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🍈' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['ash-gourd-blight', 'ash-gourd-rot', 'ash-gourd-pest']
  },
  {
    slug: 'sweet-potato',
    name: 'Sweet Potato',
    scientificName: 'Species sweet potato',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍠',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov / Feb-Mar',
    harvestSeason: 'Feb-Mar / May-Jun',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Tuber crop, tolerant to poor soils.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🍠' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sweet-potato-blight', 'sweet-potato-rot', 'sweet-potato-pest']
  },
  {
    slug: 'carrot',
    name: 'Carrot',
    scientificName: 'Species carrot',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥕',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Aug-Sep',
    harvestSeason: 'Dec-Jan',
    idealTemp: '15-20°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Root vegetable, needs deep, stone-free soil.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🥕' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['carrot-blight', 'carrot-rot', 'carrot-pest']
  },
  {
    slug: 'radish',
    name: 'Radish',
    scientificName: 'Species radish',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥕',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Dec-Jan',
    idealTemp: '15-20°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 60,
    summary: 'Short-duration rabi root crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 12], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [12, 32], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [32, 47], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [47, 60], description: 'Fruit/grain fills and matures.', icon: '🥕' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['radish-blight', 'radish-rot', 'radish-pest']
  },
  {
    slug: 'beetroot',
    name: 'Beetroot',
    scientificName: 'Species beetroot',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🟣',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Dec-Jan',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Root crop, requires cool weather.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🟣' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['beetroot-blight', 'beetroot-rot', 'beetroot-pest']
  },
  {
    slug: 'turnip',
    name: 'Turnip',
    scientificName: 'Species turnip',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🟣',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Dec-Jan',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 80,
    summary: 'Rabi root and leafy vegetable.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 16], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [16, 42], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [42, 62], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [62, 80], description: 'Fruit/grain fills and matures.', icon: '🟣' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['turnip-blight', 'turnip-rot', 'turnip-pest']
  },
  {
    slug: 'garlic',
    name: 'Garlic',
    scientificName: 'Species garlic',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🧄',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Mar-Apr',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Bulb crop, requires cool weather.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🧄' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['garlic-blight', 'garlic-rot', 'garlic-pest']
  },
  {
    slug: 'ginger',
    name: 'Ginger',
    scientificName: 'Species ginger',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🫚',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Apr-May',
    harvestSeason: 'Dec-Jan',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 240,
    summary: 'Rhizome crop, needs high organic matter.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 240], description: 'Fruit/grain fills and matures.', icon: '🫚' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['ginger-blight', 'ginger-rot', 'ginger-pest']
  },
  {
    slug: 'turmeric',
    name: 'Turmeric',
    scientificName: 'Species turmeric',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🟡',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Feb-Mar',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 270,
    summary: 'Long-duration rhizome crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 270], description: 'Fruit/grain fills and matures.', icon: '🟡' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['turmeric-blight', 'turmeric-rot', 'turmeric-pest']
  },
  {
    slug: 'spinach',
    name: 'Spinach',
    scientificName: 'Species spinach',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🍃',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Nov-Dec',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 50,
    summary: 'Fast-growing leafy green.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 10], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [10, 26], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [26, 38], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [38, 50], description: 'Fruit/grain fills and matures.', icon: '🍃' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['spinach-blight', 'spinach-rot', 'spinach-pest']
  },
  {
    slug: 'coriander',
    name: 'Coriander',
    scientificName: 'Species coriander',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Nov-Dec',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 50,
    summary: 'Leafy herb and spice crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 10], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [10, 26], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [26, 38], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [38, 50], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['coriander-blight', 'coriander-rot', 'coriander-pest']
  },
  {
    slug: 'mint',
    name: 'Mint',
    scientificName: 'Species mint',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Oct-Nov',
    harvestSeason: 'May-Jun / Jan-Feb',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Perennial herb, spreads via runners.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['mint-blight', 'mint-rot', 'mint-pest']
  },
  {
    slug: 'curry-leaf',
    name: 'Curry Leaf',
    scientificName: 'Species curry leaf',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Year-round',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 180,
    summary: 'Perennial shrub, propagated by cuttings.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 180], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['curry-leaf-blight', 'curry-leaf-rot', 'curry-leaf-pest']
  },
  {
    slug: 'green-chilli',
    name: 'Green Chilli',
    scientificName: 'Species green chilli',
    category: 'Vegetable',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌶️',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'May-Jun / Oct-Nov',
    harvestSeason: 'Oct-Dec / Feb-Apr',
    idealTemp: '20-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'High-value spice vegetable.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🌶️' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['green-chilli-blight', 'green-chilli-rot', 'green-chilli-pest']
  },
  {
    slug: 'bell-pepper',
    name: 'Bell Pepper',
    scientificName: 'Species bell pepper',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🫑',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Aug-Sep / Jan-Feb',
    harvestSeason: 'Dec-Feb / Apr-Jun',
    idealTemp: '18-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Protected cultivation preferred.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🫑' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['bell-pepper-blight', 'bell-pepper-rot', 'bell-pepper-pest']
  },
  {
    slug: 'broccoli',
    name: 'Broccoli',
    scientificName: 'Species broccoli',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥦',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Aug-Sep',
    harvestSeason: 'Nov-Dec',
    idealTemp: '15-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 100,
    summary: 'Cool-season, high-nutrient crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 20], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [20, 53], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [53, 78], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [78, 100], description: 'Fruit/grain fills and matures.', icon: '🥦' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['broccoli-blight', 'broccoli-rot', 'broccoli-pest']
  },
  {
    slug: 'lettuce',
    name: 'Lettuce',
    scientificName: 'Species lettuce',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥬',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Nov-Dec',
    idealTemp: '15-20°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 60,
    summary: 'Cool-season salad crop.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 12], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [12, 32], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [32, 47], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [47, 60], description: 'Fruit/grain fills and matures.', icon: '🥬' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['lettuce-blight', 'lettuce-rot', 'lettuce-pest']
  },
  {
    slug: 'french-bean',
    name: 'French Bean',
    scientificName: 'Species french bean',
    category: 'Vegetable',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct / Feb-Mar',
    harvestSeason: 'Dec-Jan / Apr-May',
    idealTemp: '18-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 75,
    summary: 'Cool-season bush or pole bean.',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 15], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [15, 40], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [40, 58], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [58, 75], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['french-bean-blight', 'french-bean-rot', 'french-bean-pest']
  },
  {
    slug: 'cluster-bean',
    name: 'Cluster Bean',
    scientificName: 'Species cluster bean',
    category: 'Vegetable',
    climate: ['Tropical', 'Arid'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Sep-Oct',
    idealTemp: '25-35°C',
    soilType: 'Sandy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 90,
    summary: 'Drought-tolerant summer vegetable (Guar).',
    plantingSteps: [
      { step: 1, title: 'Nursery Raising', detail: 'Sow seeds in raised beds or pro-trays.' },
      { step: 2, title: 'Land Preparation', detail: 'Add well-decomposed FYM and form beds/ridges.' },
      { step: 3, title: 'Transplanting', detail: 'Transplant healthy seedlings at recommended spacing.' },
      { step: 4, title: 'Intercultural Operations', detail: 'Weeding, earthing up, and staking if required.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 18], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [18, 48], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [48, 70], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [70, 90], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cluster-bean-blight', 'cluster-bean-rot', 'cluster-bean-pest']
  },
  {
    slug: 'mango',
    name: 'Mango',
    scientificName: 'Species mango',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥭',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'May-Jul',
    idealTemp: '24-30°C',
    soilType: 'Loamy',
    soilPH: '5.5-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'King of fruits, long-term perennial.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '🥭' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['mango-blight', 'mango-rot', 'mango-pest']
  },
  {
    slug: 'banana',
    name: 'Banana',
    scientificName: 'Species banana',
    category: 'Fruit',
    climate: ['Tropical'],
    emoji: '🍌',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug / Feb-Mar',
    harvestSeason: 'Mar-May / Nov-Jan',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 300,
    summary: 'High-water, heavy-feeding perennial.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 300], description: 'Fruit/grain fills and matures.', icon: '🍌' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['banana-blight', 'banana-rot', 'banana-pest']
  },
  {
    slug: 'papaya',
    name: 'Papaya',
    scientificName: 'Species papaya',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🥭',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul / Oct-Nov',
    harvestSeason: 'Apr-Jun / Aug-Oct',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 270,
    summary: 'Fast-growing, short-duration perennial.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 270], description: 'Fruit/grain fills and matures.', icon: '🥭' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['papaya-blight', 'papaya-rot', 'papaya-pest']
  },
  {
    slug: 'guava',
    name: 'Guava',
    scientificName: 'Species guava',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍏',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'Aug-Dec',
    idealTemp: '15-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 700,
    summary: 'Hardy perennial, tolerant to poor soils.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 700], description: 'Fruit/grain fills and matures.', icon: '🍏' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['guava-blight', 'guava-rot', 'guava-pest']
  },
  {
    slug: 'pomegranate',
    name: 'Pomegranate',
    scientificName: 'Species pomegranate',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍎',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'Dec-Feb',
    idealTemp: '15-35°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Drought-tolerant perennial, high value.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🍎' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pomegranate-blight', 'pomegranate-rot', 'pomegranate-pest']
  },
  {
    slug: 'sweet-lime',
    name: 'Sweet Lime',
    scientificName: 'Species sweet lime',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍊',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'Nov-Jan',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 600,
    summary: 'Citrus fruit, needs frost-free climate.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 600], description: 'Fruit/grain fills and matures.', icon: '🍊' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sweet-lime-blight', 'sweet-lime-rot', 'sweet-lime-pest']
  },
  {
    slug: 'lemon',
    name: 'Lemon',
    scientificName: 'Species lemon',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍋',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'Year-round',
    idealTemp: '18-28°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 600,
    summary: 'Citrus fruit, year-round flowering.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 600], description: 'Fruit/grain fills and matures.', icon: '🍋' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['lemon-blight', 'lemon-rot', 'lemon-pest']
  },
  {
    slug: 'apple',
    name: 'Apple',
    scientificName: 'Species apple',
    category: 'Fruit',
    climate: ['Temperate'],
    emoji: '🍎',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Nov-Dec',
    harvestSeason: 'Jul-Sep',
    idealTemp: '10-20°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Requires high chilling hours.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🍎' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['apple-blight', 'apple-rot', 'apple-pest']
  },
  {
    slug: 'pear',
    name: 'Pear',
    scientificName: 'Species pear',
    category: 'Fruit',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🍐',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Nov-Dec',
    harvestSeason: 'Jul-Aug',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 700,
    summary: 'Temperate fruit, similar to apple.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 700], description: 'Fruit/grain fills and matures.', icon: '🍐' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pear-blight', 'pear-rot', 'pear-pest']
  },
  {
    slug: 'peach',
    name: 'Peach',
    scientificName: 'Species peach',
    category: 'Fruit',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🍑',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Nov-Dec',
    harvestSeason: 'May-Jun',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 600,
    summary: 'Requires moderate chilling hours.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 600], description: 'Fruit/grain fills and matures.', icon: '🍑' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['peach-blight', 'peach-rot', 'peach-pest']
  },
  {
    slug: 'plum',
    name: 'Plum',
    scientificName: 'Species plum',
    category: 'Fruit',
    climate: ['Temperate'],
    emoji: '🍑',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Nov-Dec',
    harvestSeason: 'May-Jun',
    idealTemp: '10-20°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 600,
    summary: 'Temperate stone fruit.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 600], description: 'Fruit/grain fills and matures.', icon: '🍑' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['plum-blight', 'plum-rot', 'plum-pest']
  },
  {
    slug: 'grapes',
    name: 'Grapes',
    scientificName: 'Species grapes',
    category: 'Fruit',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🍇',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Apr',
    idealTemp: '15-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 400,
    summary: 'Vine crop, requires pruning and trellis.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 400], description: 'Fruit/grain fills and matures.', icon: '🍇' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['grapes-blight', 'grapes-rot', 'grapes-pest']
  },
  {
    slug: 'strawberry',
    name: 'Strawberry',
    scientificName: 'Species strawberry',
    category: 'Fruit',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🍓',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Sep-Oct',
    harvestSeason: 'Dec-Feb',
    idealTemp: '15-25°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 150,
    summary: 'Cool-season, high-value berry.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 80], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [80, 117], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [117, 150], description: 'Fruit/grain fills and matures.', icon: '🍓' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['strawberry-blight', 'strawberry-rot', 'strawberry-pest']
  },
  {
    slug: 'pineapple',
    name: 'Pineapple',
    scientificName: 'Species pineapple',
    category: 'Fruit',
    climate: ['Tropical'],
    emoji: '🍍',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Apr-Aug',
    harvestSeason: 'Dec-Apr',
    idealTemp: '25-30°C',
    soilType: 'Sandy Loam',
    soilPH: '4.5-5.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 500,
    summary: 'Acidic soil perennial, drought-tolerant.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 500], description: 'Fruit/grain fills and matures.', icon: '🍍' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['pineapple-blight', 'pineapple-rot', 'pineapple-pest']
  },
  {
    slug: 'jackfruit',
    name: 'Jackfruit',
    scientificName: 'Species jackfruit',
    category: 'Fruit',
    climate: ['Tropical'],
    emoji: '🍈',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Mar-Jun',
    idealTemp: '25-35°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'Largest tree fruit, hardy perennial.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '🍈' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['jackfruit-blight', 'jackfruit-rot', 'jackfruit-pest']
  },
  {
    slug: 'sapota',
    name: 'Sapota',
    scientificName: 'Species sapota',
    category: 'Fruit',
    climate: ['Tropical'],
    emoji: '🥝',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Dec-Mar',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Evergreen perennial (Chiku).',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🥝' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sapota-blight', 'sapota-rot', 'sapota-pest']
  },
  {
    slug: 'custard-apple',
    name: 'Custard Apple',
    scientificName: 'Species custard apple',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍈',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Dec-Feb',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 700,
    summary: 'Hardy perennial, tolerates poor soil.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 700], description: 'Fruit/grain fills and matures.', icon: '🍈' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['custard-apple-blight', 'custard-apple-rot', 'custard-apple-pest']
  },
  {
    slug: 'litchi',
    name: 'Litchi',
    scientificName: 'Species litchi',
    category: 'Fruit',
    climate: ['Subtropical'],
    emoji: '🍒',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'May-Jun',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 600,
    summary: 'Requires cool, dry winter for flowering.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 600], description: 'Fruit/grain fills and matures.', icon: '🍒' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['litchi-blight', 'litchi-rot', 'litchi-pest']
  },
  {
    slug: 'fig',
    name: 'Fig',
    scientificName: 'Species fig',
    category: 'Fruit',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🥭',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Dec-Jan',
    harvestSeason: 'May-Jun',
    idealTemp: '15-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 500,
    summary: 'Drought-tolerant perennial.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 500], description: 'Fruit/grain fills and matures.', icon: '🥭' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['fig-blight', 'fig-rot', 'fig-pest']
  },
  {
    slug: 'amla',
    name: 'Amla',
    scientificName: 'Species amla',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🟢',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jul-Aug',
    harvestSeason: 'Nov-Feb',
    idealTemp: '15-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Indian gooseberry, highly nutritious.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🟢' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['amla-blight', 'amla-rot', 'amla-pest']
  },
  {
    slug: 'jamun',
    name: 'Jamun',
    scientificName: 'Species jamun',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🟣',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Jul',
    harvestSeason: 'Jun-Jul',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Hardy perennial, black plum.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🟣' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['jamun-blight', 'jamun-rot', 'jamun-pest']
  },
  {
    slug: 'dragon-fruit',
    name: 'Dragon Fruit',
    scientificName: 'Species dragon fruit',
    category: 'Fruit',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🐉',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Mar-Apr',
    harvestSeason: 'Jun-Oct',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 400,
    summary: 'Cactus family, needs trellis.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 400], description: 'Fruit/grain fills and matures.', icon: '🐉' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['dragon-fruit-blight', 'dragon-fruit-rot', 'dragon-fruit-pest']
  },
  {
    slug: 'kiwi',
    name: 'Kiwi',
    scientificName: 'Species kiwi',
    category: 'Fruit',
    climate: ['Temperate', 'Subtropical'],
    emoji: '🥝',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Nov-Dec',
    harvestSeason: 'Sep-Oct',
    idealTemp: '10-20°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 700,
    summary: 'Vine crop, requires high chilling.',
    plantingSteps: [
      { step: 1, title: 'Pit Digging', detail: 'Dig 1x1x1 m pits and fill with topsoil + FYM.' },
      { step: 2, title: 'Plant Selection', detail: 'Use certified, disease-free grafted plants.' },
      { step: 3, title: 'Planting', detail: 'Plant at onset of monsoon, keep graft union above ground.' },
      { step: 4, title: 'Training & Pruning', detail: 'Develop a strong canopy structure in early years.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 700], description: 'Fruit/grain fills and matures.', icon: '🥝' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['kiwi-blight', 'kiwi-rot', 'kiwi-pest']
  },
  {
    slug: 'cotton',
    name: 'Cotton',
    scientificName: 'Species cotton',
    category: 'Cash Crop',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Apr-May',
    harvestSeason: 'Oct-Dec',
    idealTemp: '21-30°C',
    soilType: 'Black Soil',
    soilPH: '6.0-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 180,
    summary: 'Long-duration fiber cash crop.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 180], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cotton-blight', 'cotton-rot', 'cotton-pest']
  },
  {
    slug: 'sugarcane',
    name: 'Sugarcane',
    scientificName: 'Species sugarcane',
    category: 'Cash Crop',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🎋',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Feb-Mar / Oct-Nov',
    harvestSeason: 'Dec-Apr',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.5-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 330,
    summary: 'High-input, long-duration cash crop.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 330], description: 'Fruit/grain fills and matures.', icon: '🎋' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['sugarcane-blight', 'sugarcane-rot', 'sugarcane-pest']
  },
  {
    slug: 'tea',
    name: 'Tea',
    scientificName: 'Species tea',
    category: 'Cash Crop',
    climate: ['Tropical', 'Subtropical'],
    emoji: '🍵',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Mar-Apr',
    harvestSeason: 'Year-round',
    idealTemp: '15-30°C',
    soilType: 'Acidic Loam',
    soilPH: '4.5-5.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'Perennial plantation crop, high rainfall.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '🍵' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['tea-blight', 'tea-rot', 'tea-pest']
  },
  {
    slug: 'coffee',
    name: 'Coffee',
    scientificName: 'Species coffee',
    category: 'Cash Crop',
    climate: ['Tropical'],
    emoji: '☕',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'May-Jun',
    harvestSeason: 'Nov-Feb',
    idealTemp: '15-28°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'Shade-loving perennial plantation crop.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '☕' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['coffee-blight', 'coffee-rot', 'coffee-pest']
  },
  {
    slug: 'rubber',
    name: 'Rubber',
    scientificName: 'Species rubber',
    category: 'Cash Crop',
    climate: ['Tropical'],
    emoji: '🌳',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Year-round',
    idealTemp: '25-30°C',
    soilType: 'Laterite',
    soilPH: '5.0-6.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1500,
    summary: 'Long-term perennial for latex.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1500], description: 'Fruit/grain fills and matures.', icon: '🌳' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['rubber-blight', 'rubber-rot', 'rubber-pest']
  },
  {
    slug: 'jute',
    name: 'Jute',
    scientificName: 'Species jute',
    category: 'Cash Crop',
    climate: ['Tropical'],
    emoji: '🌿',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Mar-May',
    harvestSeason: 'Jul-Sep',
    idealTemp: '25-35°C',
    soilType: 'Alluvial',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Golden fiber, needs high humidity.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Deep ploughing and leveling.' },
      { step: 2, title: 'Planting Material Prep', detail: 'Treat seeds/setts with recommended chemicals.' },
      { step: 3, title: 'Planting', detail: 'Plant at recommended spacing and depth.' },
      { step: 4, title: 'Crop Management', detail: 'Regular weeding, earthing up, and pest scouting.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌿' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['jute-blight', 'jute-rot', 'jute-pest']
  },
  {
    slug: 'black-pepper',
    name: 'Black Pepper',
    scientificName: 'Species black pepper',
    category: 'Spice',
    climate: ['Tropical'],
    emoji: '🌶️',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Dec-Feb',
    idealTemp: '25-30°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Vine spice crop, needs support.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🌶️' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['black-pepper-blight', 'black-pepper-rot', 'black-pepper-pest']
  },
  {
    slug: 'cardamom',
    name: 'Cardamom',
    scientificName: 'Species cardamom',
    category: 'Spice',
    climate: ['Tropical'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'May-Jun',
    harvestSeason: 'Oct-Dec',
    idealTemp: '15-30°C',
    soilType: 'Loamy',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 800,
    summary: 'Shade-loving perennial spice.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 800], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cardamom-blight', 'cardamom-rot', 'cardamom-pest']
  },
  {
    slug: 'clove',
    name: 'Clove',
    scientificName: 'Species clove',
    category: 'Spice',
    climate: ['Tropical'],
    emoji: '🌸',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Nov-Feb',
    idealTemp: '20-30°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'Perennial tree spice.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '🌸' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['clove-blight', 'clove-rot', 'clove-pest']
  },
  {
    slug: 'cinnamon',
    name: 'Cinnamon',
    scientificName: 'Species cinnamon',
    category: 'Spice',
    climate: ['Tropical'],
    emoji: '🪵',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Jun-Aug',
    harvestSeason: 'Year-round',
    idealTemp: '20-30°C',
    soilType: 'Sandy Loam',
    soilPH: '5.5-6.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 1000,
    summary: 'Bark spice, perennial tree.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 1000], description: 'Fruit/grain fills and matures.', icon: '🪵' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cinnamon-blight', 'cinnamon-rot', 'cinnamon-pest']
  },
  {
    slug: 'saffron',
    name: 'Saffron',
    scientificName: 'Species saffron',
    category: 'Spice',
    climate: ['Temperate'],
    emoji: '🌸',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Aug-Sep',
    harvestSeason: 'Oct-Nov',
    idealTemp: '10-20°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-8.0',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 200,
    summary: 'High-value bulb spice, needs cold.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 30], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [30, 90], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [90, 130], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [130, 200], description: 'Fruit/grain fills and matures.', icon: '🌸' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['saffron-blight', 'saffron-rot', 'saffron-pest']
  },
  {
    slug: 'cumin',
    name: 'Cumin',
    scientificName: 'Species cumin',
    category: 'Spice',
    climate: ['Subtropical', 'Arid'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Sandy Loam',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Rabi spice crop, drought-tolerant.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['cumin-blight', 'cumin-rot', 'cumin-pest']
  },
  {
    slug: 'fennel',
    name: 'Fennel',
    scientificName: 'Species fennel',
    category: 'Spice',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 130,
    summary: 'Rabi spice and medicinal crop.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 26], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [26, 69], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [69, 101], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [101, 130], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['fennel-blight', 'fennel-rot', 'fennel-pest']
  },
  {
    slug: 'ajwain',
    name: 'Ajwain',
    scientificName: 'Species ajwain',
    category: 'Spice',
    climate: ['Subtropical', 'Temperate'],
    emoji: '🌱',
    heroColor: 'from-leaf-200 via-amber-100 to-leaf-100',
    sowingSeason: 'Oct-Nov',
    harvestSeason: 'Feb-Mar',
    idealTemp: '15-25°C',
    soilType: 'Loamy',
    soilPH: '6.0-7.5',
    seedRate: 'As per local recommendation',
    spacing: 'As per crop norm',
    depth: '2-5 cm',
    lifecycleDays: 120,
    summary: 'Rabi spice, carom seeds.',
    plantingSteps: [
      { step: 1, title: 'Land Preparation', detail: 'Plough 2-3 times to achieve fine tilth.' },
      { step: 2, title: 'Seed Treatment', detail: 'Treat seeds with recommended fungicide/bio-agent.' },
      { step: 3, title: 'Sowing', detail: 'Sow at recommended depth and spacing.' },
      { step: 4, title: 'Weed Management', detail: 'Apply pre-emergence herbicide or hand weed.' }
    ],
    growthStages: [
      { name: 'Germination/Establishment', durationDays: [7, 24], description: 'Seed sprouts or plant establishes.', icon: '🌱' },
      { name: 'Vegetative Growth', durationDays: [24, 64], description: 'Rapid leaf and stem development.', icon: '🌿' },
      { name: 'Flowering/Reproductive', durationDays: [64, 94], description: 'Flowers emerge, critical for yield.', icon: '🌼' },
      { name: 'Maturity/Harvest', durationDays: [94, 120], description: 'Fruit/grain fills and matures.', icon: '🌱' }
    ],
    irrigation: [
      { stage: 'Sowing/Transplanting', frequency: 'Immediate light irrigation', volumePerAcre: '1-2 inch', criticalWindow: 'Day 0', notes: 'Essential for establishment.' },
      { stage: 'Vegetative', frequency: 'Every 7-10 days', volumePerAcre: '2 inch', notes: 'Maintain soil moisture for growth.' },
      { stage: 'Flowering/Fruiting', frequency: 'Every 5-7 days', volumePerAcre: '2-3 inch', criticalWindow: 'Flowering/Fruiting', notes: 'MOST CRITICAL. Stress causes severe yield loss.' },
      { stage: 'Pre-Harvest', frequency: 'Stop 10-15 days before', volumePerAcre: '—', notes: 'Allows maturation and prevents rot.' }
    ],
    fertilizers: [
      { stage: 'Basal', type: 'Chemical', product: 'DAP + MOP', dosage: '50 + 30 kg/acre', method: 'At sowing/planting', precautions: 'Keep away from direct seed contact.' },
      { stage: 'Top Dressing', type: 'Chemical', product: 'Urea', dosage: '40-50 kg/acre', method: 'Side dressing', timing: '30-45 days', precautions: 'Apply before irrigation.' },
      { stage: 'Organic Alternative', type: 'Organic', product: 'FYM / Vermicompost', dosage: '5-10 tonnes/acre', method: 'Basal incorporation', precautions: 'Must be fully decomposed.' }
    ],
    sprays: [
      { purpose: 'General Pest Control', product: 'Neem Oil 10000 ppm', type: 'Organic', dosage: '3 ml/L', timing: 'Preventive, evening', safetyGear: ['Gloves'], precautions: 'Safe for beneficial insects.' },
      { purpose: 'Fungal Disease', product: 'Mancozeb 75% WP', type: 'Chemical', dosage: '2.5 g/L', timing: 'At first symptom', safetyGear: ['Mask', 'Gloves', 'Goggles'], precautions: 'Observe Pre-Harvest Interval (PHI).' }
    ],
    commonDiseases: ['ajwain-blight', 'ajwain-rot', 'ajwain-pest']
  }
];

export const cropCategories: CropCategory[] = [
  'Cereal', 'Vegetable', 'Fruit', 'Legume', 'Cash Crop', 'Oilseed', 'Spice',
];
