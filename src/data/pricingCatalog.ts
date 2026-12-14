export type WebsitePricingPackageKey = 'starter' | 'business' | 'pro';
export type AiMusicPackageKey = 'basic' | 'standard' | 'premium';
export type AiMusicDurationKey = '15' | '30' | '45' | 'custom';

export const WEBSITE_PRICING_PACKAGES = {
  starter: {
    name: 'START',
    priceFrom: 269,
    rangeFrom: 269,
    rangeTo: 269,
    supportMonthly: 16,
    supportYearly: 192,
    websiteAboMonthly: 29,
    websiteAboSetup: 149,
    websiteAboChangeMinutes: 15,
  },
  business: {
    name: 'PLUS',
    priceFrom: 469,
    rangeFrom: 469,
    rangeTo: 469,
    supportMonthly: 33,
    supportYearly: 396,
    websiteAboMonthly: 59,
    websiteAboSetup: 69,
    websiteAboChangeMinutes: 30,
  },
  pro: {
    name: 'BUSINESS',
    priceFrom: 769,
    rangeFrom: 769,
    rangeTo: 769,
    supportMonthly: 59,
    supportYearly: 708,
    websiteAboMonthly: 85,
    websiteAboSetup: 149,
    websiteAboChangeMinutes: 60,
  },
} as const;

export const WEBSITE_ABO_MIN_MONTHS = 12;

export const AI_MUSIC_PACKAGES = {
  basic: {
    name: 'Short AI Jingle',
    price: 35,
    durationSeconds: 15,
    revisions: 1,
  },
  standard: {
    name: 'Business Promo Song',
    price: 79,
    durationSeconds: 30,
    revisions: 2,
  },
  premium: {
    name: 'Full Brand Music Pack',
    price: 149,
    durationSeconds: 45,
    revisions: 3,
  },
} as const;

export const AI_MUSIC_PRICING = {
  baseByDuration: {
    '15': AI_MUSIC_PACKAGES.basic.price,
    '30': AI_MUSIC_PACKAGES.standard.price,
    '45': AI_MUSIC_PACKAGES.premium.price,
    custom: AI_MUSIC_PACKAGES.premium.price,
  },
  additional15Seconds: 30,
  extraRevision: 15,
  additionalLanguageVersion: 35,
  socialMediaCut: 25,
  expressDelivery: 30,
} as const;

export const CONFIGURATOR_PRICING = {
  launchMin: WEBSITE_PRICING_PACKAGES.starter.priceFrom,
  launchMax: WEBSITE_PRICING_PACKAGES.pro.priceFrom,
  launchTiers: [
    WEBSITE_PRICING_PACKAGES.starter.priceFrom,
    WEBSITE_PRICING_PACKAGES.business.priceFrom,
    WEBSITE_PRICING_PACKAGES.pro.priceFrom,
  ],
  launchScale: 0.29,
  starterSupportMonthly: WEBSITE_PRICING_PACKAGES.starter.supportMonthly,
  businessSupportMonthly: WEBSITE_PRICING_PACKAGES.business.supportMonthly,
  proSupportMonthly: WEBSITE_PRICING_PACKAGES.pro.supportMonthly,
} as const;

export const getPackageRange = (key: WebsitePricingPackageKey) => {
  const pack = WEBSITE_PRICING_PACKAGES[key];
  return {
    from: pack.rangeFrom,
    to: pack.rangeTo,
  };
};

export const getWebsitePricingReference = (language: 'de' | 'en' | 'uk') => {
  const starter = WEBSITE_PRICING_PACKAGES.starter;
  const business = WEBSITE_PRICING_PACKAGES.business;
  const pro = WEBSITE_PRICING_PACKAGES.pro;
  const music = AI_MUSIC_PACKAGES;

  if (language === 'uk') {
    return [
      `Пакети: START ${starter.priceFrom} EUR, PLUS ${business.priceFrom} EUR, BUSINESS ${pro.priceFrom} EUR (створення сайту).`,
      `Configurator після вибору параметрів показує стартовий діапазон EUR ${CONFIGURATOR_PRICING.launchMin}-${CONFIGURATOR_PRICING.launchMax}.`,
      `Окрема підтримка: ${starter.supportMonthly}/${business.supportMonthly}/${pro.supportMonthly} EUR/міс. Website-Abo: ${starter.websiteAboMonthly}/${business.websiteAboMonthly}/${pro.websiteAboMonthly} EUR/міс. плюс запуск ${starter.websiteAboSetup}/${business.websiteAboSetup}/${pro.websiteAboSetup} EUR; мінімум ${WEBSITE_ABO_MIN_MONTHS} місяців.`,
    ].join(' ');
  }

  if (language === 'en') {
    return [
      `Website purchase: START EUR ${starter.priceFrom}, PLUS EUR ${business.priceFrom}, BUSINESS EUR ${pro.priceFrom}.`,
      `After selecting project parameters, the Configurator shows a launch range of EUR ${CONFIGURATOR_PRICING.launchMin}-${CONFIGURATOR_PRICING.launchMax}.`,
      `Optional maintenance: EUR ${starter.supportMonthly}/${business.supportMonthly}/${pro.supportMonthly} per month. Website subscription: EUR ${starter.websiteAboMonthly}/${business.websiteAboMonthly}/${pro.websiteAboMonthly} per month plus setup EUR ${starter.websiteAboSetup}/${business.websiteAboSetup}/${pro.websiteAboSetup}; minimum ${WEBSITE_ABO_MIN_MONTHS} months.`,
      `AI Songs & Jingles packages: Short AI Jingle EUR ${music.basic.price}, Business Promo Song EUR ${music.standard.price}, Full Brand Music Pack EUR ${music.premium.price}. Extras: additional 15 seconds EUR ${AI_MUSIC_PRICING.additional15Seconds}, extra revision EUR ${AI_MUSIC_PRICING.extraRevision}, additional language version EUR ${AI_MUSIC_PRICING.additionalLanguageVersion}, social media cut EUR ${AI_MUSIC_PRICING.socialMediaCut}, express delivery EUR ${AI_MUSIC_PRICING.expressDelivery}.`,
    ].join(' ');
  }

  return [
    `Website-Kauf: START EUR ${starter.priceFrom}, PLUS EUR ${business.priceFrom}, BUSINESS EUR ${pro.priceFrom}.`,
    `Nach Auswahl der Projektparameter zeigt der Configurator einen Startbereich von EUR ${CONFIGURATOR_PRICING.launchMin}-${CONFIGURATOR_PRICING.launchMax}.`,
    `Optionale Pflege: ${starter.supportMonthly}/${business.supportMonthly}/${pro.supportMonthly} EUR/Monat. Website-Abo: ${starter.websiteAboMonthly}/${business.websiteAboMonthly}/${pro.websiteAboMonthly} EUR/Monat zzgl. Einrichtung ${starter.websiteAboSetup}/${business.websiteAboSetup}/${pro.websiteAboSetup} EUR; Mindestlaufzeit ${WEBSITE_ABO_MIN_MONTHS} Monate.`,
    `KI-Songs & Jingles Pakete: Short AI Jingle EUR ${music.basic.price}, Business Promo Song EUR ${music.standard.price}, Full Brand Music Pack EUR ${music.premium.price}. Extras: weitere 15 Sekunden EUR ${AI_MUSIC_PRICING.additional15Seconds}, Extra-Revision EUR ${AI_MUSIC_PRICING.extraRevision}, zusaetzliche Sprachversion EUR ${AI_MUSIC_PRICING.additionalLanguageVersion}, Social-Media-Cut EUR ${AI_MUSIC_PRICING.socialMediaCut}, Express-Lieferung EUR ${AI_MUSIC_PRICING.expressDelivery}.`,
  ].join(' ');
};
