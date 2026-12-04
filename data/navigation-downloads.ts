export const navigationDownloadPackages = [
  {
    id: "igo-navigation",
    name: "Minimal",
    description:
      "Minimal — мінімальний комплект для комфортних поїздок Європою.",
    image: "/images/iconcard.png",
    imageAlt: "Планшет Samsung Galaxy Tab для навігації TIR",
    price: "50",
    includedApps: [
      "iGO World Next Gen",
      "CamSam Plus-радар",
      "Map2geo-перенос координат",
      "IPTV-Pro-телепередачі",
      "Maps tom-tom 2026 до Igo",
      "Anwap-Movies-фільми",
      "Agama Launcher-лаунчер",
    ],
  },
  {
    id: "sygic-truck",
    name: "Medium",
    description:
      "Medium — оптимальний комплект для комфортних поїздок Європою.",
    image: "/images/iconcard.png",
    imageAlt: "Планшет Samsung Galaxy Tab для навігації TIR",
    price: "100",
    includedApps: [
      "iGO World Next Gen",
      "iGO Avic Next Gen",
      "Sygic truck",
      "CamSam Plus-радар",
      "Map2geo-перенос координат",
      "YouTube Premium без реклами",
      "IPTV-Pro-телепередачі",
      "Allatv-фільми",
      "Maps tom-tom 2026 до Igo",
      "Anwap-Movies-фільми",
      "Agama Launcher-лаунчер",
      "Точки интереса (паркінги,промзони,душ,пралки...)",
    ],
  },
  {
    id: "full-group",
    name: "Full Group",
    description: "Full Group — повний комплект для комфортних поїздок Європою.",
    image: "/images/iconcard.png",
    imageAlt: "Планшет Samsung Galaxy Tab для навігації TIR",
    price: "150",
    includedApps: [
      "TomTom GO Navigation",
      "iGO World Next Gen",
      "iGO Avic Next Gen",
      "Sygic truck",
      "Eurowag-Navigation",
      "CamSam Plus-радар",
      "Map2geo-перенос координат",
      "YouTube Premium без реклами",
      "Zona-фільми",
      "Lift-фільми",
      "HDSpinTV-фільми",
      "IPTV-Pro-телепередачі",
      "Allatv-фільми",
      "Maps tom-tom 2026 до Igo",
      "Anwap-Movies-фільми",
      "Agama Launcher-лаунчер",
      "Точки интереса (паркінги,промзони,душ,пралки...)",
    ],
  },
] as const;

export type NavigationDownloadPackageId =
  (typeof navigationDownloadPackages)[number]["id"];

export const navigationDownloadFaq = [
  {
    question: "Як обрати відповідний пакет?",
    answer:
      "У картці кожного пакета розгорніть «Показати перелік програм», щоб переглянути склад, та порівняйте варіанти перед оплатою.",
  },
  {
    question: "Як отримати код доступу?",
    answer:
      "Оплатіть обраний пакет і вкажіть у призначенні платежу номер телефону, на який надійде код. Після зарахування оплати продавець надішле код на цей номер.",
  },
  {
    question: "Де вводити код і як завантажити пакет?",
    answer:
      "Введіть отриманий код у картці оплаченого пакета й натисніть «Перевірити код». Коли код підтвердиться, стане доступною кнопка «Завантажити».",
  },
  {
    question: "Що робити, якщо код не підходить?",
    answer:
      "Переконайтеся, що вводите код у картці того пакета, для якого його отримали, та перевірте введені символи. Якщо помилка повторюється, зв’яжіться з продавцем через Viber або WhatsApp за номером +48576222842.",
  },
  {
    question: "Які вимоги до планшета?",
    answer:
      "Потрібні ARM 64-bit, Android 14 або новіша, вбудований GPS та щонайменше 4 ГБ RAM. Рекомендовано 64 ГБ вбудованої пам’яті; для Medium і Full — від 128 ГБ.",
  },
  {
    question: "Як встановити завантажений пакет?",
    answer:
      "Після завантаження дотримуйтеся інструкцій встановлення нижче та відеоінструкції в цьому розділі. Відео також доступне у TikTok @tirnavigation.",
  },
] as const;

export type InstallationInstructionStep = {
  title: string;
  description: string;
  image?: string | null;
  imageAlt?: string;
  links?: { label: string; href: string }[];
};

export const installationSteps: InstallationInstructionStep[] = [
  {
    title: "Вибір пакета",
    description:
      "Виберіть потрібний пакет навігаційних програм у картці вище. Попередження вимоги до планшета: процесор ARM 64-bit (ARMv8-A / AArch64). Оперативна пам'ять (RAM): мінімум 4 GB, рекомендовано більше. Внутрішня пам'ять: рекомендовано 64 GB або більше (для medium та full пакетів 128 GB і більше). GPS: обов'язкова наявність вбудованого GPS-модуля. Android: версія 14 або новіша. Особисто я рекомендую Samsung лінійка Tad 11",
    image: null,
    links: [],
  },
  {
    title: "Отримання коду",
    description:
      "Оплатіть вибраний пакет на рахунок 47-1020-4144-0000-6102-0246-6241 (PKO Bank, Польща, валюта PLN; рахунок у EURO: 38-1020-4144-0000-6002-0246-6258) або за номером телефону +48576222842. У призначенні платежу обов’язково вкажіть свій номер телефону Viber або WhatsApp (наприклад, +380XXXXXXXXX - Viber; +380XXXXXXXXX - WhatsApp). Після зарахування оплати власник сайту надішле код доступу до вибраного пакета на вказаний номер телефону.",
    image: null,
    links: [],
  },
  {
    title: "Введення коду",
    description:
      "Введіть код у відповідну картку та натисніть «Перевірити код».",
    image: null,
    links: [],
  },
  {
    title: "Завантаження",
    description:
      "Після успішної перевірки натисніть активну кнопку «Завантажити», щоб перейти до встановлення та завантаження пакета.",
    image: null,
    links: [],
  },
  {
    title: "Встановлення",
    description:
      "Встановіть пакет додатків на свій планшет. Відеоінструкція знаходиться по встановленню пакета нижче, а також у ТікТок відео @tirnavigation власника сайту.",
    image: null,
    links: [],
  },
];

export const installationVideoConfig = {
  youtubeVideoId: "xpFfKJjizi0",
} as const;
