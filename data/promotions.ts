import type { Promotion, PromotionsSettings } from "@/types";

/**
 * ============================================================
 *  АКЦІЇ (модальне вікно при вході на сайт)
 *  Усі тексти, картинки та вимикачі редагуються ТІЛЬКИ тут.
 * ============================================================
 */

export const promotionsSettings: PromotionsSettings = {
  // Головний вимикач: true — вікно з акціями показується, false — не показується взагалі.
  enabled: true,

  // Через скільки мілісекунд після завантаження сторінки з'являється вікно (1000 = 1 секунда).
  showDelayMs: 800,

  // Через скільки годин вікно знову з'явиться тому, хто його закрив.
  // 0 — показувати при кожному заході / оновленні сторінки.
  reshowAfterHours: 0,
};

/**
 * Список акцій. Якщо активних акцій кілька — вони показуються одна під одною
 * в одному вікні. Щоб прибрати акцію — постав `enabled: false` (або видали її).
 *
 * Зображення (`src`): шлях до файлу в папці public (наприклад "/images/promo/tablet.png")
 * або повне посилання "https://...". Поки що стоять заглушки — заміни на свої URL.
 *
 * Дати (необов'язково): `startsAt` / `endsAt` у форматі "2026-12-01" або
 * "2026-12-31T23:59:59". Поза цим періодом акція не показується.
 *
 * Переклади (необов'язково): блок `translations` для ru / pl. Якщо його немає —
 * для цієї мови показується український текст.
 */
export const promotions: Promotion[] = [
  {
    id: "tablet-holder-gift",
    enabled: true,
    // startsAt: "2026-12-01",
    // endsAt: "2027-02-15T23:59:59",

    badge: "Акція",
    title: "Тримач у подарунок до будь-якого планшета",
    description:
      "Купуйте будь-який планшет Samsung Galaxy Tab і отримуйте кріплення-тримач для кабіни абсолютно безкоштовно.",
    conditions: [
      "Діє до 25 січня2027 року на всі моделі планшетів",
      "Тримач додається до замовлення в подарунок",
      "Планшет приїздить налаштованим, з усіма програмами",
    ],

    // Картинки показуються в такому порядку через «+». Додай або прибери елементи за потреби.
    images: [
      {
        src: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQjV2sMyoUhWycwLFnXA0xZe-GkHIysTmXxB5pu_B_ZRrzvXHprTpoLXKOkFrgDmEN8iebU1KHF76qiUtegIsUZNiDy-KMMSco_1JeogzLRtJyA4lc1vn1MANI8X4yQUec3XJ0izQ&usqp=CAc", // TODO: заміни на URL фото планшета
        alt: "Планшет Samsung Galaxy Tab",
        caption: "Планшет Samsung Galaxy Tab",
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRHFHHqLG6O33Bt6zd8-V9lVap2p3RrEbnnptY2ORX6Q&s=10", // TODO: заміни на URL фото тримача
        alt: "Тримач для планшета в кабіну",
        caption: "Тримач для кабіни",
        badge: "Подарунок",
      },
    ],

    ctaText: "Обрати планшет",
    ctaHref: "#products",

    translations: {
      ru: {
        badge: "Акция",
        title: "Держатель в подарок к любому планшету",
        description:
          "Покупайте любой планшет Samsung Galaxy Tab и получайте крепление-держатель для кабины абсолютно бесплатно.",
        conditions: [
          "Действует на все модели планшетов",
          "Держатель добавляется к заказу в подарок",
          "Планшет приезжает настроенным, со всеми программами",
        ],
        imageCaptions: ["Планшет Samsung Galaxy Tab", "Держатель для кабины"],
        imageBadges: ["", "Подарок"],
        ctaText: "Выбрать планшет",
      },
      pl: {
        badge: "Promocja",
        title: "Uchwyt gratis do każdego tabletu",
        description:
          "Kup dowolny tablet Samsung Galaxy Tab i odbierz uchwyt do kabiny zupełnie za darmo.",
        conditions: [
          "Dotyczy wszystkich modeli tabletów",
          "Uchwyt dodajemy do zamówienia w prezencie",
          "Tablet dostarczamy skonfigurowany, ze wszystkimi aplikacjami",
        ],
        imageCaptions: ["Tablet Samsung Galaxy Tab", "Uchwyt do kabiny"],
        imageBadges: ["", "Prezent"],
        ctaText: "Wybierz tablet",
      },
    },
  },
];
