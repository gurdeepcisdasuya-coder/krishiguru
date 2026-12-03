export type Locale = 'en' | 'hi' | 'pa' | 'te' | 'ta' | 'mr';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  hi: 'हिन्दी',
  pa: 'ਪੰਜਾਬੀ',
  te: 'తెలుగు',
  ta: 'தமிழ்',
  mr: 'मराठी',
};

interface TranslationSet {
  appName: string;
  tagline: string;
  nav: { home: string; crops: string; doctor: string; planner: string; academy: string };
  common: { search: string; filter: string; learnMore: string; back: string; save: string; remove: string; bookmarked: string };
}

const enTranslations: TranslationSet = {
  appName: 'KrishiGuru',
  tagline: 'Your Digital Farming Companion',
  nav: { home: 'Home', crops: 'Crop Encyclopedia', doctor: 'Plant Doctor', planner: 'Farm Planner', academy: 'Academy' },
  common: { search: 'Search', filter: 'Filter', learnMore: 'Learn More', back: 'Back', save: 'Save', remove: 'Remove', bookmarked: 'Bookmarked' },
};

const hiTranslations: TranslationSet = {
  appName: 'कृषिगुरु',
  tagline: 'आपका डिजिटल कृषि साथी',
  nav: { home: 'होम', crops: 'फसल विश्वकोश', doctor: 'पौध चिकित्सक', planner: 'फार्म योजना', academy: 'अकादमी' },
  common: { search: 'खोजें', filter: 'फ़िल्टर', learnMore: 'और जानें', back: 'वापस', save: 'सहेजें', remove: 'हटाएं', bookmarked: 'बुकमार्क किया गया' },
};

export const translations: Record<Locale, TranslationSet> = {
  en: enTranslations,
  hi: hiTranslations,
  pa: enTranslations, // Placeholder - replace with Punjabi translations later
  te: enTranslations, // Placeholder - replace with Telugu translations later
  ta: enTranslations, // Placeholder - replace with Tamil translations later
  mr: enTranslations, // Placeholder - replace with Marathi translations later
};
