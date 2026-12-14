import type { AssistantService } from '../../features/ai-assistant/types';
import { CONFIGURATOR_PRICING, WEBSITE_PRICING_PACKAGES, getPackageRange, getWebsitePricingReference } from '../pricingCatalog';

export const servicesUk: AssistantService[] = [
  {
    id: 'website',
    title: 'Створення сайту',
    shortDescription:
      'Швидкий і зрозумілий сайт з акцентом на довіру, заявки та вимірювані точки контакту.',
    businessValue:
      'Підійде бізнесу, який хоче виглядати професійно онлайн та стабільно отримувати якісні звернення.',
    pricingFrom: `від EUR ${WEBSITE_PRICING_PACKAGES.starter.priceFrom}`,
    pricingNumericFrom: WEBSITE_PRICING_PACKAGES.starter.priceFrom,
    pricingModel: 'one_time',
    estimateRange: getPackageRange('starter'),
    timeline: 'приблизно 2-4 тижні',
    estimateHint: getWebsitePricingReference('uk'),
    keywords: ['сайт', 'вебсайт', 'сторінка', 'лендинг', 'створити', 'новий сайт'],
  },
  {
    id: 'redesign',
    title: 'Редизайн',
    shortDescription:
      'Оновлення існуючого сайту зі зрозумілішою структурою, сильнішою довірою та кращими шляхами до заявки.',
    businessValue:
      'Корисно, коли трафік уже є, але сайт виглядає застаріло або слабко конвертує.',
    pricingFrom: "Ціна за індивідуальним кошторисом",
    pricingNumericFrom: 0,
    pricingModel: 'one_time',
    timeline: 'приблизно 1-3 тижні',
    estimateHint: "Оновлення існуючого сайту оцінюється окремо за обсягом робіт. Новий стандартний односторінковий сайт коштує 269 €, інші зміни — за кошторисом.",
    keywords: ['редизайн', 'оновити сайт', 'оновити', 'поточний сайт', 'існуючий сайт', 'оновлення сайту', 'перезапуск', 'покращити сайт'],
  },
  {
    id: 'ads',
    title: 'Реклама',
    shortDescription:
      'Google Ads, Meta Ads або локальні кампанії з коректним трекінгом і фокусом на якісних лідах.',
    businessValue:
      'Добрий варіант, коли потрібно отримувати прогнозований попит або прискорити поточну воронку.',
    pricingFrom: "Ціна за індивідуальним кошторисом",
    pricingNumericFrom: 0,
    pricingModel: 'one_time',
    timeline: 'запуск зазвичай 5-10 робочих днів',
    estimateHint: "Рекламні кампанії та рекламний бюджет не входять у пакети сайтів. Налаштування й витрати на сторонні сервіси оцінюються окремо.",
    keywords: ['реклама', 'ads', 'google ads', 'meta ads', 'кампанія', 'кампанії'],
  },
  {
    id: 'ai-chatbot',
    title: 'AI-чатбот',
    shortDescription:
      'AI-асистент для питань на сайті, кваліфікації лідів, запитів на дзвінок і первинного збору заявки.',
    businessValue:
      'Особливо корисно, коли потенційні клієнти мають отримувати швидку відповідь і наступний крок навіть поза робочим часом.',
    pricingFrom: "Ціна за індивідуальним кошторисом",
    pricingNumericFrom: 0,
    pricingModel: 'one_time',
    timeline: 'приблизно 2-5 тижнів',
    estimateHint: "Повноцінний AI-чатбот з інтеграціями оцінюється окремо і не входить у пакет BUSINESS.",
    keywords: ['ai', 'чатбот', 'асистент', 'автоматизація', 'ліди'],
  },
  {
    id: 'tracking',
    title: 'Трекінг',
    shortDescription:
      'Коректний event-tracking для форм, дзвінків, бронювань і оцінки кампаній.',
    businessValue:
      'Важливо, коли рішення мають базуватися не на відчуттях, а на зрозумілих даних.',
    pricingFrom: "Ціна за індивідуальним кошторисом",
    pricingNumericFrom: 0,
    pricingModel: 'one_time',
    timeline: 'приблизно 3-7 робочих днів',
    estimateHint: "Розширена аналітика і трекінг оцінюються окремо; базове SEO й контактна форма входять у стандартні пакети.",
    keywords: ['трекінг', 'аналітика', 'ga4', 'піксель', 'події', 'вимірювання'],
  },
  {
    id: 'support',
    title: 'Підтримка',
    shortDescription:
      'Постійний супровід для дрібних змін, технічного догляду, моніторингу й пріоритетних оновлень.',
    businessValue:
      'Підходить, коли сайт має залишатися актуальним, а зміни потрібно вносити без затримок.',
    pricingFrom: `від EUR ${WEBSITE_PRICING_PACKAGES.starter.supportMonthly}/місяць`,
    pricingNumericFrom: WEBSITE_PRICING_PACKAGES.starter.supportMonthly,
    pricingModel: 'monthly',
    estimateRange: {
      from: WEBSITE_PRICING_PACKAGES.starter.supportMonthly,
      to: WEBSITE_PRICING_PACKAGES.pro.supportMonthly,
    },
    timeline: 'постійно',
    estimateHint: "Хостинг і підтримка після одноразової купівлі: START 16 €, PLUS 33 €, BUSINESS 59 € на місяць (необов'язково, щомісячне скасування). Година щомісячної роботи входить лише до річного Website-Abo.",
    keywords: ['підтримка', 'підтримку', 'постійна підтримка', 'шукаю підтримку', 'супровід', 'догляд', 'оновлення', 'допомога'],
  },
];
