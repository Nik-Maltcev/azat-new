/**
 * Каталог запчастей и готовых трансмиссионных карданных валов.
 * Структура полностью соответствует шаблону из 03_brif_i_shablon_kataloga.md.
 * После получения Excel/CSV от клиента этот массив заменяется выгрузкой 1-в-1.
 */
window.CATALOG_CATEGORIES = [
  { id: "all", label: "Все категории" },
  { id: "krestoviny", label: "Крестовины" },
  { id: "podvesnye", label: "Подвесные подшипники" },
  { id: "shlicevye", label: "Шлицевые пары" },
  { id: "vilki", label: "Вилки карданные" },
  { id: "flancy", label: "Фланцы" },
  { id: "truby", label: "Трубы карданные" },
  { id: "shrus", label: "ШРУСы и пыльники" },
  { id: "valy", label: "Готовые валы" }
];

window.CATALOG_ITEMS = [
  // Крестовины
  {
    id: 1,
    sku: "KP-KR-24074",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина карданного вала 24×74.5 (кернение)",
    brand: "INA",
    oem: ["A9064100231", "U728", "GUIS-66", "24x74.5"],
    vehicleTypes: ["legkovye", "kommercheskie"],
    applicability: "Mercedes Sprinter W906, VW Crafter, Nissan X-Trail, Renault Duster",
    price: 2150,
    inStock: true,
    stockQty: 34,
    specs: {
      "Диаметр чашки (D)": "24 мм",
      "Длина (L)": "74.5 мм",
      "Тип фиксации": "Под кернение",
      "Пресс-маслёнка": "Нет (необслуживаемая)"
    },
    filterD: "24",
    filterL: "74.5"
  },
  {
    id: 2,
    sku: "KP-KR-27081",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина карданного вала 27×81.75 со стопорными кольцами",
    brand: "GMB",
    oem: ["GUT-24", "04371-60070", "U167", "27x81.75"],
    vehicleTypes: ["legkovye", "kommercheskie"],
    applicability: "Toyota Land Cruiser, Hilux, Mitsubishi Pajero, ГАЗель Бизнес",
    price: 1690,
    inStock: true,
    stockQty: 48,
    specs: {
      "Диаметр чашки (D)": "27 мм",
      "Длина (L)": "81.75 мм",
      "Тип фиксации": "Внешние стопорные кольца",
      "Пресс-маслёнка": "Да (в теле крестовины)"
    },
    filterD: "27",
    filterL: "81.75"
  },
  {
    id: 3,
    sku: "KP-KR-30088",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина усиленная 30×88 со стопорными кольцами",
    brand: "Tirsan",
    oem: ["A9014100231", "U122", "30x88", "2201-2201025"],
    vehicleTypes: ["kommercheskie", "legkovye"],
    applicability: "Mercedes Sprinter Classic, Ford Transit, ГАЗель Next, УАЗ Патриот",
    price: 1950,
    inStock: true,
    stockQty: 62,
    specs: {
      "Диаметр чашки (D)": "30 мм",
      "Длина (L)": "88 мм",
      "Тип фиксации": "Внешние стопорные кольца",
      "Пресс-маслёнка": "Да"
    },
    filterD: "30",
    filterL: "88"
  },
  {
    id: 4,
    sku: "KP-KR-50155",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина грузового кардана 50×155 (с крышками)",
    brand: "Белкард",
    oem: ["53205-2205025", "4310-2205025", "50x155"],
    vehicleTypes: ["gruzovye"],
    applicability: "КАМАЗ-53205, 65115, 43118, УРАЛ, МАЗ",
    price: 3850,
    inStock: true,
    stockQty: 26,
    specs: {
      "Диаметр чашки (D)": "50 мм",
      "Длина (L)": "155 мм",
      "Тип фиксации": "Крышки на болтах",
      "Пресс-маслёнка": "Да (усиленное уплотнение)"
    },
    filterD: "50",
    filterL: "155"
  },
  {
    id: 5,
    sku: "KP-KR-57152",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина магистрального тягача 57×152 HD",
    brand: "Tirsan",
    oem: ["81.39126.6012", "1521941", "57x152", "U957"],
    vehicleTypes: ["gruzovye", "spectehnika"],
    applicability: "MAN TGX/TGS, Scania R/G, Volvo FH, DAF XF, SITRAK C7H",
    price: 6900,
    inStock: true,
    stockQty: 14,
    specs: {
      "Диаметр чашки (D)": "57 мм",
      "Длина (L)": "152 мм",
      "Тип фиксации": "Стопорные кольца",
      "Пресс-маслёнка": "Да (центральная)"
    },
    filterD: "57",
    filterL: "152"
  },
  {
    id: 6,
    sku: "KP-KR-35106",
    category: "krestoviny",
    categoryLabel: "Крестовины",
    name: "Крестовина спецтехники 35×106.3 (Heavy Duty)",
    brand: "Spicer / Dana",
    oem: ["5-160X", "35x106.3", "914/56401", "JCB-3CX"],
    vehicleTypes: ["spectehnika", "gruzovye"],
    applicability: "JCB 3CX / 4CX, CAT, Komatsu, погрузчики и экскаваторы",
    price: 3450,
    inStock: true,
    stockQty: 19,
    specs: {
      "Диаметр чашки (D)": "35 мм",
      "Длина (L)": "106.3 мм",
      "Тип фиксации": "Стопорные кольца",
      "Пресс-маслёнка": "Да"
    },
    filterD: "35",
    filterL: "106.3"
  },

  // Подвесные подшипники
  {
    id: 7,
    sku: "KP-PP-4501",
    category: "podvesnye",
    categoryLabel: "Подвесные подшипники",
    name: "Подвесной подшипник в сборе d=45 мм (Sprinter / Crafter)",
    brand: "FAG / OE",
    oem: ["A9064100381", "2E0598351B", "30926"],
    vehicleTypes: ["kommercheskie"],
    applicability: "Mercedes-Benz Sprinter W906, Volkswagen Crafter",
    price: 3600,
    inStock: true,
    stockQty: 22,
    specs: {
      "Внутренний диаметр (d)": "45 мм",
      "Межцентровое крепление": "160 мм",
      "Подшипник": "Шариковый закрытый 2RS",
      "Обойма": "Усиленная резина + сталь"
    },
    filterD: "45",
    filterL: ""
  },
  {
    id: 8,
    sku: "KP-PP-3002",
    category: "podvesnye",
    categoryLabel: "Подвесные подшипники",
    name: "Опора промежуточная кардана d=30 мм (Touareg / Cayenne / Q7)",
    brand: "Febi / Bilstein",
    oem: ["7L0521102B", "95542102015", "7L6521102G"],
    vehicleTypes: ["legkovye"],
    applicability: "VW Touareg, Porsche Cayenne, Audi Q7",
    price: 4900,
    inStock: true,
    stockQty: 15,
    specs: {
      "Внутренний диаметр (d)": "30 мм",
      "Тип": "С демпфером и пыльниками",
      "Комплектация": "Опора + хомуты + крепёж",
      "Гарантия": "12 месяцев"
    },
    filterD: "30",
    filterL: ""
  },
  {
    id: 9,
    sku: "KP-PP-6005",
    category: "podvesnye",
    categoryLabel: "Подвесные подшипники",
    name: "Подвесной подшипник грузовой d=60 мм усиленный",
    brand: "SKF",
    oem: ["81.39410.6022", "1401964", "A0084110112"],
    vehicleTypes: ["gruzovye"],
    applicability: "MAN TGA/TGS/TGX, Mercedes Actros, Scania, Shacman",
    price: 7800,
    inStock: true,
    stockQty: 11,
    specs: {
      "Внутренний диаметр (d)": "60 мм",
      "Межцентровое крепление": "212 мм",
      "Исполнение": "Heavy Duty для магистральных нагрузок",
      "Защита": "Лабиринтное уплотнение"
    },
    filterD: "60",
    filterL: ""
  },

  // Шлицевые пары
  {
    id: 10,
    sku: "KP-SH-1650",
    category: "shlicevye",
    categoryLabel: "Шлицевые пары",
    name: "Шлицевое соединение под приварку 16 шлицев (труба 76×2.0)",
    brand: "Tirsan",
    oem: ["TIR-SL-76", "A906-SLIP"],
    vehicleTypes: ["kommercheskie", "legkovye"],
    applicability: "Mercedes Sprinter, Ford Transit, ГАЗель Next, Ивеко Дейли",
    price: 7400,
    inStock: true,
    stockQty: 18,
    specs: {
      "Количество шлицев": "16",
      "Под диаметр трубы": "76 × 2.0 мм",
      "Покрытие шлицев": "Рильсан (антифрикционное)",
      "Комплект": "Вал + втулка + пыльник"
    },
    filterD: "76",
    filterL: ""
  },
  {
    id: 11,
    sku: "KP-SH-2090",
    category: "shlicevye",
    categoryLabel: "Шлицевые пары",
    name: "Шлицевая пара грузовая 20 шлицев (под трубу 100×4.5)",
    brand: "Tirsan",
    oem: ["TIR-HD-100", "20-SPLINE-100"],
    vehicleTypes: ["gruzovye", "spectehnika"],
    applicability: "MAN, Volvo, Scania, КАМАЗ-6520, Shacman X3000",
    price: 14500,
    inStock: true,
    stockQty: 9,
    specs: {
      "Количество шлицев": "20",
      "Под диаметр трубы": "100 × 4.5 мм",
      "Рабочий ход": "110 мм",
      "Смазка": "Пресс-маслёнка в сборе"
    },
    filterD: "100",
    filterL: ""
  },

  // Вилки карданные
  {
    id: 12,
    sku: "KP-VL-3088",
    category: "vilki",
    categoryLabel: "Вилки карданные",
    name: "Вилка приварная под крестовину 30×88 (труба 76×2.0)",
    brand: "Tirsan",
    oem: ["WY-3088-76", "TIR-WY76"],
    vehicleTypes: ["kommercheskie", "legkovye"],
    applicability: "Коммерческий транспорт, Sprinter, Transit, ГАЗель",
    price: 3200,
    inStock: true,
    stockQty: 27,
    specs: {
      "Тип вилки": "Приварная",
      "Под крестовину": "30 × 88 мм",
      "Посадка под трубу": "72 мм (под трубу 76×2.0)",
      "Сталь": "Кованая 40Х"
    },
    filterD: "30",
    filterL: "88"
  },
  {
    id: 13,
    sku: "KP-VL-57152",
    category: "vilki",
    categoryLabel: "Вилки карданные",
    name: "Вилка приварная грузовая под крестовину 57×152 (труба 120×4)",
    brand: "Tirsan",
    oem: ["WY-57152-120", "GKN-68735"],
    vehicleTypes: ["gruzovye"],
    applicability: "MAN TGX, Scania, Volvo FH, DAF XF, SITRAK",
    price: 8900,
    inStock: true,
    stockQty: 8,
    specs: {
      "Тип вилки": "Приварная HD",
      "Под крестовину": "57 × 152 мм",
      "Под трубу": "120 × 4.0 мм",
      "Сталь": "Легированная кованая"
    },
    filterD: "57",
    filterL: "152"
  },

  // Фланцы
  {
    id: 14,
    sku: "KP-FL-KV180",
    category: "flancy",
    categoryLabel: "Фланцы",
    name: "Фланец-вилка KV 180 (4 зубчатых паза, под крестовину 57×152)",
    brand: "Tirsan",
    oem: ["KV180-57152", "81.39115.0124"],
    vehicleTypes: ["gruzovye"],
    applicability: "MAN, Mercedes Actros, Volvo, Scania, SITRAK, HOWO",
    price: 11200,
    inStock: true,
    stockQty: 7,
    specs: {
      "Стандарт фланца": "KV 180 (торцевые зубья)",
      "Наружный диаметр": "180 мм",
      "Отверстия": "4 × М14",
      "Под крестовину": "57 × 152 мм"
    },
    filterD: "57",
    filterL: "152"
  },
  {
    id: 15,
    sku: "KP-FL-DIN120",
    category: "flancy",
    categoryLabel: "Фланцы",
    name: "Фланец-вилка DIN 120 (8 отверстий Ø10, под крестовину 35×106)",
    brand: "Edscha",
    oem: ["DIN120-8-35", "FL-120-8"],
    vehicleTypes: ["gruzovye", "spectehnika"],
    applicability: "Среднетоннажные грузовики, спецтехника, JCB, Hyundai HD78",
    price: 5400,
    inStock: true,
    stockQty: 16,
    specs: {
      "Стандарт фланца": "DIN 120",
      "Диаметр по центрам": "101.5 мм",
      "Замок (центрирование)": "75 мм",
      "Отверстия": "8 × Ø10.2 мм"
    },
    filterD: "35",
    filterL: "106.3"
  },

  // Трубы карданные
  {
    id: 16,
    sku: "KP-TR-7620",
    category: "truby",
    categoryLabel: "Трубы карданные",
    name: "Труба карданная бесшовная 76 × 2.0 мм (цена за 1 пог. м)",
    brand: "Европа (ST52)",
    oem: ["TUBE-76-20"],
    vehicleTypes: ["legkovye", "kommercheskie"],
    applicability: "Легковые авто, Sprinter, Transit, ГАЗель, удлинение/замена трубы",
    price: 2900,
    inStock: true,
    stockQty: 45,
    specs: {
      "Наружный диаметр": "76 мм",
      "Толщина стенки": "2.0 мм",
      "Марка стали": "ST52 / E355 (прецизионная)",
      "Биение": "Не более 0.2 мм/м"
    },
    filterD: "76",
    filterL: ""
  },
  {
    id: 17,
    sku: "KP-TR-10045",
    category: "truby",
    categoryLabel: "Трубы карданные",
    name: "Труба карданная грузовая 100 × 4.5 мм (цена за 1 пог. м)",
    brand: "Европа (ST52)",
    oem: ["TUBE-100-45"],
    vehicleTypes: ["gruzovye", "spectehnika"],
    applicability: "Грузовые авто, самосвалы, спецтехника",
    price: 5600,
    inStock: true,
    stockQty: 28,
    specs: {
      "Наружный диаметр": "100 мм",
      "Толщина стенки": "4.5 мм",
      "Марка стали": "ST52 бесшовная холоднотянутая",
      "Резка в размер": "Да, на ленточнопильном станке"
    },
    filterD: "100",
    filterL: ""
  },

  // ШРУСы и пыльники
  {
    id: 18,
    sku: "KP-CV-1006",
    category: "shrus",
    categoryLabel: "ШРУСы и пыльники",
    name: "ШРУС карданного вала в сборе Ø100 мм (6 болтов, 28 шлицев)",
    brand: "GKN / Lobro",
    oem: ["302238", "7L0521102-CV", "26117526611"],
    vehicleTypes: ["legkovye"],
    applicability: "VW Touareg, Audi Q7, Porsche Cayenne, BMW X5 E53/E70, Ford Explorer",
    price: 6400,
    inStock: true,
    stockQty: 17,
    specs: {
      "Наружный диаметр": "100 мм",
      "Количество шлицев": "28",
      "Крепление": "6 отверстий М8",
      "Комплектация": "ШРУС, пыльник, смазка, стопор, болты"
    },
    filterD: "100",
    filterL: ""
  },
  {
    id: 19,
    sku: "KP-CV-BOOT",
    category: "shrus",
    categoryLabel: "ШРУСы и пыльники",
    name: "Пыльник ШРУСа карданного вала усиленный (термоэластопласт)",
    brand: "OEM / Аналог",
    oem: ["CV-BOOT-100", "7L0521102-BOOT"],
    vehicleTypes: ["legkovye", "kommercheskie"],
    applicability: "VW Touareg, BMW X5/X3, Land Rover, Mercedes ML/GL",
    price: 1850,
    inStock: true,
    stockQty: 40,
    specs: {
      "Материал": "Термостойкий ТЭП (-45°C...+130°C)",
      "Посадочный Ø": "100 мм",
      "Комплект": "Пыльник + крышка + хомуты + смазка",
      "Установка в цехе": "От 1 500 ₽"
    },
    filterD: "100",
    filterL: ""
  },

  // Готовые карданные валы
  {
    id: 20,
    sku: "KP-VL-SPR906",
    category: "valy",
    categoryLabel: "Готовые валы",
    name: "Карданный вал в сборе Mercedes Sprinter W906 (3-опорный, обслуж.)",
    brand: "КАРДАН ПРОМ (Сборка)",
    oem: ["A9064101616", "A9064102316"],
    vehicleTypes: ["kommercheskie"],
    applicability: "Mercedes-Benz Sprinter W906 (база 3665 / 4325)",
    price: 46500,
    inStock: true,
    stockQty: 4,
    specs: {
      "Исполнение": "Обслуживаемые крестовины на стопорных кольцах",
      "Балансировка": "Выполнена, акт в комплекте",
      "Комплектация": "В сборе с 2 подвесными опорами",
      "Гарантия": "12 месяцев без ограничения пробега"
    },
    filterD: "30",
    filterL: "88"
  },
  {
    id: 21,
    sku: "KP-VL-DUST",
    category: "valy",
    categoryLabel: "Готовые валы",
    name: "Карданный вал задний Renault Duster 4×4 (обслуживаемый)",
    brand: "КАРДАН ПРОМ (Сборка)",
    oem: ["370002820R", "8200945335"],
    vehicleTypes: ["legkovye"],
    applicability: "Renault Duster 4×4, Nissan Terrano III, Renault Kaptur",
    price: 22900,
    inStock: true,
    stockQty: 6,
    specs: {
      "Крестовины": "INA 24×74.5 (заменены под стопорные кольца)",
      "Подвесной": "Усиленный в комплекте",
      "Балансировка": "Высокоскоростная до 3500 об/мин",
      "Гарантия": "12 месяцев"
    },
    filterD: "24",
    filterL: "74.5"
  },
  {
    id: 22,
    sku: "KP-VL-KAMAZ",
    category: "valy",
    categoryLabel: "Готовые валы",
    name: "Вал карданный основной КАМАЗ-6520 (L=1412 мм, фланец KV 180)",
    brand: "Белкард / Tirsan",
    oem: ["6520-2205011-20", "6520-2205011"],
    vehicleTypes: ["gruzovye"],
    applicability: "КАМАЗ-6520, 65201, 6522 (КПП ZF16)",
    price: 39800,
    inStock: true,
    stockQty: 5,
    specs: {
      "Длина L min": "1412 мм",
      "Фланец": "Торцевые шлицы KV 180 (4 отв.)",
      "Крестовина": "57 × 152 мм усиленная",
      "Протокол балансировки": "Прилагается"
    },
    filterD: "57",
    filterL: "152"
  }
];
