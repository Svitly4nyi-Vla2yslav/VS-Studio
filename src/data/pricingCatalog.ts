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
    websiteAboChangeMinutes: 60,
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
    websiteAboChangeMinutes: 60,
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
  const plus = WEBSITE_PRICING_PACKAGES.business;
  const business = WEBSITE_PRICING_PACKAGES.pro;
  const music = AI_MUSIC_PACKAGES;

  if (language === 'uk') {
    return [
      `Купівля сайту (разово): START ${starter.priceFrom} €, односторінковий сайт з контактною формою, прайсом і галереєю; PLUS ${plus.priceFrom} €, до 5 сторінок; BUSINESS ${business.priceFrom} €, до 10 сторінок і прості інтеграції за погодженим обсягом.`,
      `Альтернатива: Website-Abo зі створенням сайту, стандартним хостингом, однією доступною .de-доменом, технічною підтримкою та до ${starter.websiteAboChangeMinutes} хвилин оновлення контенту ЩОМІСЯЦЯ для кожного тарифу: START ${starter.websiteAboMonthly} €/міс. + ${starter.websiteAboSetup} € запуск; PLUS ${plus.websiteAboMonthly} €/міс. + ${plus.websiteAboSetup} € запуск; BUSINESS ${business.websiteAboMonthly} €/міс. + ${business.websiteAboSetup} € запуск. Мінімум ${WEBSITE_ABO_MIN_MONTHS} місяців, потім можна відмовитися. При припиненні підписки хостинг і підтримка закінчуються; домен можна передати клієнту. Складні API, магазини, зовнішні ліцензії та додаткові витрати погоджуються окремо.`,
      `Для купленого сайту хостинг і підтримка необов'язкові: ${starter.supportMonthly}/${plus.supportMonthly}/${business.supportMonthly} €/місяць залежно від тарифу, або клієнт оплачує власні домен і хостинг сам.`,
      `AI-музика: Short AI Jingle ${music.basic.price} €, Business Promo Song ${music.standard.price} €, Full Brand Music Pack ${music.premium.price} €. Реклама, повноцінний AI-чатбот і складні автоматизації не входять автоматично в ціни стандартних сайтів, оцінюються окремо.`,
    ].join(' ');
  }

  if (language === 'en') {
    return [
      `One-time website purchase: START €${starter.priceFrom} for a one-page site with contact form, prices and gallery; PLUS €${plus.priceFrom} for up to 5 pages; BUSINESS €${business.priceFrom} for up to 10 pages with simple agreed integrations.`,
      `Alternatively, Website-Abo includes website creation, standard hosting, one available .de domain, technical maintenance and up to ${starter.websiteAboChangeMinutes} minutes of content updates EACH MONTH on every plan: START €${starter.websiteAboMonthly}/month + €${starter.websiteAboSetup} setup; PLUS €${plus.websiteAboMonthly}/month + €${plus.websiteAboSetup} setup; BUSINESS €${business.websiteAboMonthly}/month + €${business.websiteAboSetup} setup. Minimum term ${WEBSITE_ABO_MIN_MONTHS} months, cancellable afterwards. Hosting and maintenance stop when the subscription ends; the domain can be transferred to the customer. Complex APIs, shops, third-party licences and extras are quoted separately.`,
      `After one-time purchase, managed hosting and maintenance are optional: €${starter.supportMonthly}/€${plus.supportMonthly}/€${business.supportMonthly} per month according to scope, or the customer pays for their own domain and hosting directly.`,
      `AI music: Short AI Jingle €${music.basic.price}, Business Promo Song €${music.standard.price}, Full Brand Music Pack €${music.premium.price}. Ads campaigns, full AI chatbots and complex automations are not automatically included in website packages and require separate estimates.`,
    ].join(' ');
  }

  return [
    `Website einmalig kaufen: START ${starter.priceFrom} € (Onepager mit Kontaktformular, Preisen und Galerie), PLUS ${plus.priceFrom} € (bis 5 Seiten), BUSINESS ${business.priceFrom} € (bis 10 Seiten und einfache vereinbarte Integrationen).`,
    `Alternativ: Website-Abo mit Erstellung, Standard-Hosting, einer verfügbaren .de-Domain, technischer Pflege und bis zu ${starter.websiteAboChangeMinutes} Minuten Inhaltsänderungen PRO MONAT in jedem Paket. START ${starter.websiteAboMonthly} €/Monat + ${starter.websiteAboSetup} € Einrichtung; PLUS ${plus.websiteAboMonthly} €/Monat + ${plus.websiteAboSetup} € Einrichtung; BUSINESS ${business.websiteAboMonthly} €/Monat + ${business.websiteAboSetup} € Einrichtung. Mindestlaufzeit ${WEBSITE_ABO_MIN_MONTHS} Monate, danach kündbar. Nach Vertragsende enden Hosting und Pflege, die Domain kann an den Kunden übertragen werden. Komplexe APIs, Shops, Drittanbieter-Lizenzen und Zusatzleistungen werden gesondert angeboten.`,
    `Nach dem Einmalkauf ist Hosting & Pflege optional: ${starter.supportMonthly}/${plus.supportMonthly}/${business.supportMonthly} € pro Monat je nach Umfang; Domain und Hosting können Kunden selbst bezahlen.`,
    `KI-Musik: Short AI Jingle ${music.basic.price} €, Business Promo Song ${music.standard.price} €, Full Brand Music Pack ${music.premium.price} €. Werbekampagnen, umfassende KI-Chatbots und komplexe Automationen sind nicht pauschal in den Website-Paketen enthalten und werden individuell angeboten.`,
  ].join(' ');
};
