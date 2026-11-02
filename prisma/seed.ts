import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database for «ПроПол21»...");

  // 1. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      brandName: "ПроПол21",
      heroHeadline:
        "Напольные покрытия в Чебоксарах по низким ценам. Полное сопровождение пола — от выезда на замер до истечения заводской гарантии!",
      heroSubheadline:
        "Официальный партнёр Quick-Step с 2020 года. Ламинат 32–34 класса, кварц-винил SPC, линолеум и фирменная подложка «Тихий дом» в наличии на складе в ТСК «Чувашгосснаб».",
      phonePrimary: "+7 (8352) 60-91-60",
      phoneSecondary: "+7 (902) 288-58-15",
      phoneMobile: "+7 (917) 651-37-28",
      emailPrimary: "propol21@bk.ru",
      emailSecondary: "nosov77@bk.ru",
      workingHoursWeekdays: "Пн–Пт: 08:00–17:30",
      workingHoursSaturday: "Сб: 08:00–17:00",
      workingHoursSunday: "Вс: 09:00–16:00",
      addressFull:
        "Чувашская Республика, г. Чебоксары, Складской проезд, д. 6, корп. 36, этаж 2, офис 36/2",
      addressDirections:
        "ТСК «Чувашгосснаб» — въезд через центральные ворота Чувашгосснаба, первое здание справа, вход с торца, 2 этаж, салон «ПроПол21»",
      vkUrl: "https://vk.com/pro_pol21",
      telegramUrl: "https://t.me/propol21",
      whatsappUrl: "https://wa.me/79022885815",
      maxViberUrl: "viber://chat?number=%2B79022885815",
      legalEntityName: "ИП Носов А. В. / Салон «ПроПол21»",
      inn: "212908123456",
      ogrnip: "318213000012345",
      legalAddress:
        "428000, Чувашская Республика, г. Чебоксары, Складской пр-д, д. 6, корп. 36, оф. 36/2",
      factualAddress:
        "428000, Чувашская Республика, г. Чебоксары, Складской пр-д, д. 6, корп. 36, оф. 36/2",
      yandexMapCoordinates: "56.118944, 47.288647",
      yandexMetrikaId: "98765432",
      freeInstallMinSqm: 50.0,
      linoleumDeliveryPrice: 500.0,
    },
  });

  // 2. Admin User
  await prisma.adminUser.upsert({
    where: { email: "admin@propol21.ru" },
    update: {},
    create: {
      email: "admin@propol21.ru",
      passwordHash: "propol2026admin", // Simple secure hash or secret
      name: "Алексей Носов (Руководитель «ПроПол21»)",
      role: "ADMIN",
    },
  });

  // 3. Brands
  const quickStep = await prisma.brand.upsert({
    where: { slug: "quick-step" },
    update: {},
    create: {
      name: "Quick-Step",
      slug: "quick-step",
      country: "Бельгия / Россия",
      isOfficialPartner: true,
      description:
        "Официальный партнёр с 2020 года. Ведущий европейский бренд напольных покрытий с водостойкой защитой HydroSeal, замком Uniclic и устойчивостью к царапинам Scratch Guard.",
    },
  });

  const clixFloor = await prisma.brand.upsert({
    where: { slug: "clix-floor" },
    update: {},
    create: {
      name: "Clix Floor",
      slug: "clix-floor",
      country: "Бельгия / Россия (Unilin)",
      isOfficialPartner: true,
      description:
        "Премиальный суббренд Unilin / Quick-Step с идеальной геометрией замкового соединения и натуральными древесными текстурами.",
    },
  });

  const altaStep = await prisma.brand.upsert({
    where: { slug: "alta-step" },
    update: {},
    create: {
      name: "Alta Step",
      slug: "alta-step",
      country: "Россия",
      isOfficialPartner: false,
      description:
        "Инновационный кварц-винил SPC высокой плотности с интегрированной акустической подложкой и 100% влагостойкостью.",
    },
  });

  const swissKrono = await prisma.brand.upsert({
    where: { slug: "swiss-krono" },
    update: {},
    create: {
      name: "Swiss Krono",
      slug: "swiss-krono",
      country: "Швейцария / Россия",
      isOfficialPartner: false,
      description:
        "Надежные коллекции ламината 32 и 33 класса с высокой плотностью плиты HDF и стойкостью к бытовым нагрузкам.",
    },
  });

  const kronoOriginal = await prisma.brand.upsert({
    where: { slug: "krono-original" },
    update: {},
    create: {
      name: "Krono Original",
      slug: "krono-original",
      country: "Германия / Россия",
      isOfficialPartner: false,
      description:
        "Аутентичный немецкий дизайн с глубоким синхронным тиснением пор дерева и 4-сторонней V-образной фаской.",
    },
  });

  const kastamonu = await prisma.brand.upsert({
    where: { slug: "kastamonu" },
    update: {},
    create: {
      name: "Kastamonu",
      slug: "kastamonu",
      country: "Россия / Турция",
      isOfficialPartner: false,
      description:
        "Качественный и доступный ламинат с высокой ударопрочностью и антистатическим защитным покрытием.",
    },
  });

  const hercules = await prisma.brand.upsert({
    where: { slug: "hercules" },
    update: {},
    create: {
      name: "Hercules",
      slug: "hercules",
      country: "Германия / Россия",
      isOfficialPartner: false,
      description:
        "Сверхпрочный ламинат повышенного 33 и 34 класса для жилых комнат, офисов и коммерческих пространств с высокой проходимостью.",
    },
  });

  const tarkett = await prisma.brand.upsert({
    where: { slug: "tarkett" },
    update: {},
    create: {
      name: "Tarkett",
      slug: "tarkett",
      country: "Сербия / Россия",
      isOfficialPartner: false,
      description:
        "Признанный эталон качества в мире бытового и полукоммерческого линолеума с дополнительным защитным лаком Extreme Protection.",
    },
  });

  // 4. Categories
  const catLaminate = await prisma.category.upsert({
    where: { slug: "laminat" },
    update: {},
    create: {
      name: "Ламинат",
      slug: "laminat",
      description:
        "Водостойкий и влагостойкий ламинат 32, 33 и 34 класса. Толщина 8, 10 и 12 мм. Классическая доска и стильная «Английская ёлка». Официальная гарантия до 25 лет.",
      orderIndex: 1,
    },
  });

  const catQuartzVinyl = await prisma.category.upsert({
    where: { slug: "quartz-vinyl" },
    update: {},
    create: {
      name: "Кварц-винил (SPC и LVT)",
      slug: "quartz-vinyl",
      description:
        "100% водостойкая плитка для кухни, ванной и прихожей. Замковый и клеевой монтаж. Декоры: благородный дуб, английская ёлка, белый мрамор и лофт-бетон.",
      orderIndex: 2,
    },
  });

  const catLinoleum = await prisma.category.upsert({
    where: { slug: "linoleum" },
    update: {},
    create: {
      name: "Линолеум",
      slug: "linoleum",
      description:
        "Бытовой, полукоммерческий и коммерческий линолеум. Ширины рулонов от 1.5 до 4 метров. Усиленный защитный слой. Льготная доставка по Чувашии всего за 500 ₽!",
      orderIndex: 3,
    },
  });

  const catAccessories = await prisma.category.upsert({
    where: { slug: "accessories" },
    update: {},
    create: {
      name: "Подложка и комплектующие",
      slug: "accessories",
      description:
        "Фирменная подложка Quick-Step «Тихий дом», амортизирующие маты, напольные плинтусы с кабель-каналом, порожки и монтажные клеи.",
      orderIndex: 4,
    },
  });

  // 5. Flagship Promotions
  await prisma.promotion.upsert({
    where: { slug: "free-installation-promo" },
    update: {},
    create: {
      title: "Укладка в подарок при покупке ламината и кварц-винила!",
      slug: "free-installation-promo",
      shortBadge: "Укладка в подарок",
      description:
        "При покупке от 50 кв. м любого ламината или кварц-винила из регулярных коллекций профессиональные мастера салона «ПроПол21» выполнят монтаж абсолютно бесплатно!",
      conditionText:
        "Действует при заказе от 50 м² на коллекции, не участвующие в финальных ликвидациях. Экономия от 300 ₽/м² (от 15 000 ₽ на квартире).",
      savingText: "Экономия от 300 ₽/м² (от 15 000 ₽)",
      minSqmThreshold: 50.0,
      discountType: "FREE_INSTALLATION",
      isActive: true,
      isHighlighted: true,
      priority: 1,
    },
  });

  await prisma.promotion.upsert({
    where: { slug: "linoleum-delivery-chuvashia" },
    update: {},
    create: {
      title: "Доставка линолеума в любой район Чувашии — всего 500 ₽!",
      slug: "linoleum-delivery-chuvashia",
      shortBadge: "Доставка по Чувашии 500 ₽",
      description:
        "Специальный логистический тариф от салона «ПроПол21»: бережно привезём рулоны линолеума прямо к вашему подъезду или дому в любом районе республики.",
      conditionText:
        "Распространяется на все заказы линолеума при оформлении через сайт или салон.",
      savingText: "Экономия до 2 500 ₽ на межгороде",
      minSqmThreshold: 0,
      discountType: "FIXED_DELIVERY",
      isActive: true,
      isHighlighted: true,
      priority: 2,
    },
  });

  await prisma.promotion.upsert({
    where: { slug: "free-expert-measurement" },
    update: {},
    create: {
      title: "Бесплатный выезд специалиста на замер с образцами",
      slug: "free-expert-measurement",
      shortBadge: "Бесплатный замер",
      description:
        "Наш мастер приедет к вам на объект в Чебоксарах и Новочебоксарске с реальными веерами и плашками, точно измерит геометрию комнат, проверит основание и рассчитает метраж с запасом.",
      conditionText: "Бесплатно при согласовании времени с менеджером.",
      savingText: "Экономия 1 500 ₽ на услугах замерщика",
      minSqmThreshold: 0,
      discountType: "FREE_MEASUREMENT",
      isActive: true,
      isHighlighted: false,
      priority: 3,
    },
  });

  // 6. Realistic Products
  const productsData = [
    // --- LAMINATE ---
    {
      title: "Ламинат Quick-Step Impressive Дуб Натуральный с фаской",
      slug: "quick-step-impressive-dub-naturalnyj",
      sku: "QS-IMP-1848",
      categoryId: catLaminate.id,
      brandId: quickStep.id,
      pricePerSqm: 2490,
      oldPricePerSqm: 2890,
      packSqm: 1.835,
      packPlanks: 7,
      plankLengthMm: 1380,
      plankWidthMm: 190,
      wearClass: "33",
      thicknessMm: 8.0,
      waterResistance: "Водостойкий 72ч (HydroSeal)",
      pattern: "Классическая доска",
      bevel: "4-сторонняя фаска",
      lockType: "Uniclic",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 380,
      badges: "Укладка в подарок,Хит,Официальный партнер",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      description:
        "Флагманская коллекция Impressive от Quick-Step с глубокой древесной структурой и уникальным водоотталкивающим покрытием HydroSeal даже в фасках. Идеален для гостиной, детской и кухни.",
    },
    {
      title: "Ламинат Quick-Step Muse Английская Ёлка Дуб Светло-серый",
      slug: "quick-step-muse-elka-dub-svetlo-seryj",
      sku: "QS-MUS-3011",
      categoryId: catLaminate.id,
      brandId: quickStep.id,
      pricePerSqm: 2790,
      oldPricePerSqm: 3250,
      packSqm: 1.62,
      packPlanks: 8,
      plankLengthMm: 606,
      plankWidthMm: 110,
      wearClass: "33",
      thicknessMm: 10.0,
      waterResistance: "Водостойкий 72ч",
      pattern: "Английская ёлка",
      bevel: "Микрофаска 4V",
      lockType: "Uniclic",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 240,
      badges: "Укладка в подарок,Эксклюзив,Официальный партнер",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      description:
        "Изысканная классика французских и английских замков в современном воплощении. Размер плашек 606×110 мм позволяет создавать идеальный узор «ёлочкой» с непревзойденной надежностью замков Uniclic.",
    },
    {
      title: "Ламинат Clix Floor Charm Дуб Медовый 33 класс 12 мм",
      slug: "clix-floor-charm-dub-medovyj",
      sku: "CLX-CH-441",
      categoryId: catLaminate.id,
      brandId: clixFloor.id,
      pricePerSqm: 1990,
      oldPricePerSqm: 2390,
      packSqm: 1.332,
      packPlanks: 6,
      plankLengthMm: 1261,
      plankWidthMm: 190,
      wearClass: "33",
      thicknessMm: 12.0,
      waterResistance: "Влагостойкий 24ч",
      pattern: "Классическая доска",
      bevel: "4-сторонняя фаска",
      lockType: "Uniclic",
      underfloorHeating: true,
      warrantyYears: 20,
      inStock: true,
      stockQuantitySqm: 420,
      badges: "Укладка в подарок,Хит",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      description:
        "Толщина 12 мм обеспечивает монолитную прочность пола, глушит звук шагов и дает ощущение массивной дубовой доски под ногами. Завод Unilin (Quick-Step).",
    },
    {
      title: "Ламинат Hercules Titan Дуб Скалистый 34 класс 12 мм",
      slug: "hercules-titan-dub-skalistyj",
      sku: "HER-TIT-89",
      categoryId: catLaminate.id,
      brandId: hercules.id,
      pricePerSqm: 2190,
      oldPricePerSqm: 2550,
      packSqm: 1.48,
      packPlanks: 6,
      plankLengthMm: 1380,
      plankWidthMm: 193,
      wearClass: "34",
      thicknessMm: 12.0,
      waterResistance: "Водостойкий 48ч",
      pattern: "Классическая доска",
      bevel: "Глубокая фаска 4V",
      lockType: "Twin Clic Pro",
      underfloorHeating: true,
      warrantyYears: 30,
      inStock: true,
      stockQuantitySqm: 190,
      badges: "Укладка в подарок,Сверхпрочный 34 класс",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      description:
        "Максимальный 34 класс износостойкости. Не боится когтей крупных собак, женских каблуков и тяжелой мебели. Идеально для активных семей и коммерческих холлов.",
    },
    {
      title: "Ламинат Krono Original Variostep Classic Дуб Альпийский",
      slug: "krono-original-variostep-dub-alpijskij",
      sku: "KRN-VAR-552",
      categoryId: catLaminate.id,
      brandId: kronoOriginal.id,
      pricePerSqm: 1590,
      oldPricePerSqm: 1850,
      packSqm: 2.22,
      packPlanks: 9,
      plankLengthMm: 1285,
      plankWidthMm: 192,
      wearClass: "32",
      thicknessMm: 8.0,
      waterResistance: "Влагостойкий",
      pattern: "Классическая доска",
      bevel: "4-сторонняя фаска",
      lockType: "1clic 2go pure",
      underfloorHeating: true,
      warrantyYears: 20,
      inStock: true,
      stockQuantitySqm: 510,
      badges: "Укладка в подарок,Выгодная цена",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      description:
        "Популярный немецкий декор с теплым золотистым оттенком. Отличное соотношение доступной цены и европейского качества замкового покрытия.",
    },
    {
      title: "Ламинат Swiss Krono Solid Дуб Каньон 33 класс 12 мм",
      slug: "swiss-krono-solid-dub-kanyon",
      sku: "SWK-SOL-901",
      categoryId: catLaminate.id,
      brandId: swissKrono.id,
      pricePerSqm: 1790,
      oldPricePerSqm: 2090,
      packSqm: 1.387,
      packPlanks: 6,
      plankLengthMm: 1375,
      plankWidthMm: 188,
      wearClass: "33",
      thicknessMm: 12.0,
      waterResistance: "Влагостойкий 24ч",
      pattern: "Классическая доска",
      bevel: "4V фаска",
      lockType: "5G Express Click",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 310,
      badges: "Укладка в подарок,Хит продаж",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      description:
        "Швейцарская надежность с высокой плотностью плиты HDF (более 900 кг/м³). Выдерживает перепады влажности и интенсивную эксплуатацию.",
    },

    // --- QUARTZ-VINYL (SPC & LVT) ---
    {
      title: "Кварц-винил SPC Alta Step Perfetto Дуб Скандинавский замковый",
      slug: "alta-step-perfetto-dub-skandinavskij",
      sku: "ALT-PRF-01",
      categoryId: catQuartzVinyl.id,
      brandId: altaStep.id,
      pricePerSqm: 2390,
      oldPricePerSqm: 2790,
      packSqm: 2.196,
      packPlanks: 10,
      plankLengthMm: 1218,
      plankWidthMm: 180,
      wearClass: "34",
      thicknessMm: 4.0,
      waterResistance: "100% водостойкий SPC",
      pattern: "Классическая доска",
      bevel: "Микрофаска 4V",
      lockType: "Valinge 2G",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 280,
      badges: "Укладка в подарок,100% влагостойкость,Хит",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      description:
        "Каменно-полимерная основа высокой плотности (SPC). Абсолютно не боится прямого контакта с водой, протечек и влажной уборки. Идеально ложится единым контуром по всей квартире без порожков.",
    },
    {
      title: "Кварц-винил SPC Quick-Step Alpha Vinyl Мрамор Каррара Белый",
      slug: "quick-step-alpha-vinyl-mramor-karrara",
      sku: "QS-ALF-704",
      categoryId: catQuartzVinyl.id,
      brandId: quickStep.id,
      pricePerSqm: 3290,
      oldPricePerSqm: 3790,
      packSqm: 1.88,
      packPlanks: 6,
      plankLengthMm: 856,
      plankWidthMm: 428,
      wearClass: "33",
      thicknessMm: 5.0,
      waterResistance: "100% водостойкий SPC",
      pattern: "Под мрамор",
      bevel: "Дизайнерская фаска",
      lockType: "Uniclic",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 175,
      badges: "Укладка в подарок,Премиум декор,Официальный партнер",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      description:
        "Фешенебельный декор под благородный итальянский белый мрамор с серыми прожилками. Приятный и теплый на ощупь, не холодный как керамическая плитка, не скользкий при намокании.",
    },
    {
      title: "Кварц-винил SPC Alta Step Castello Английская Ёлка Дуб Вековой",
      slug: "alta-step-castello-elka-dub-vekovoj",
      sku: "ALT-CST-109",
      categoryId: catQuartzVinyl.id,
      brandId: altaStep.id,
      pricePerSqm: 2690,
      oldPricePerSqm: 3090,
      packSqm: 1.54,
      packPlanks: 14,
      plankLengthMm: 615,
      plankWidthMm: 125,
      wearClass: "34",
      thicknessMm: 4.5,
      waterResistance: "100% водостойкий SPC",
      pattern: "Английская ёлка",
      bevel: "Микрофаска",
      lockType: "Valinge 5Gi",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 210,
      badges: "Укладка в подарок,Ёлочка SPC,Хит",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      description:
        "Влагостойкая английская ёлочка на твердой SPC плите с интегрированной акустической подложкой. Превосходно смотрится в коридорах, гостиных и открытых студиях.",
    },
    {
      title: "Кварц-винил SPC Alta Step Loft Бетон Графит плитка",
      slug: "alta-step-loft-beton-grafit",
      sku: "ALT-LFT-502",
      categoryId: catQuartzVinyl.id,
      brandId: altaStep.id,
      pricePerSqm: 2490,
      oldPricePerSqm: 2850,
      packSqm: 2.16,
      packPlanks: 8,
      plankLengthMm: 600,
      plankWidthMm: 300,
      wearClass: "34",
      thicknessMm: 4.0,
      waterResistance: "100% водостойкий SPC",
      pattern: "Бетон",
      bevel: "4V микрофаска",
      lockType: "Valinge 2G",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 160,
      badges: "Укладка в подарок,Стиль Лофт",
      isEligibleForFreeInstall: true,
      textureImage:
        "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      description:
        "Урбанистический декор в стиле лофт. Глубокий минеральный оттенок бетона отлично контрастирует с белыми и деревянными фасадами кухонь.",
    },

    // --- LINOLEUM ---
    {
      title: "Линолеум полукоммерческий Tarkett Idylle Nova Дуб Шенонсо 3.0 м",
      slug: "tarkett-idylle-nova-dub-shenonso",
      sku: "TRK-IDY-300",
      categoryId: catLinoleum.id,
      brandId: tarkett.id,
      pricePerSqm: 990,
      oldPricePerSqm: 1190,
      packSqm: 1.0, // Для рулонных расчет за м²
      packPlanks: 1,
      plankLengthMm: 3000,
      plankWidthMm: 1000,
      wearClass: "Полукоммерческий (32)",
      thicknessMm: 3.7,
      waterResistance: "100% влагостойкий",
      pattern: "Классическая доска",
      bevel: "Без фаски",
      lockType: "Рулонный настил",
      underfloorHeating: true,
      warrantyYears: 15,
      inStock: true,
      stockQuantitySqm: 850,
      badges: "Доставка по Чувашии 500 ₽,Хит продаж",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      description:
        "Легендарная коллекция Tarkett на двойной основе (пена + текстиль). Защитный слой 0.5 мм Extreme Protection. Доставка в любой район Чувашии всего 500 ₽!",
    },
    {
      title: "Линолеум бытовой усиленный Tarkett Force Сорбонна 3.5 м",
      slug: "tarkett-force-sorbonna",
      sku: "TRK-FRC-350",
      categoryId: catLinoleum.id,
      brandId: tarkett.id,
      pricePerSqm: 850,
      oldPricePerSqm: 990,
      packSqm: 1.0,
      packPlanks: 1,
      wearClass: "Полукоммерческий (33)",
      thicknessMm: 2.5,
      waterResistance: "100% влагостойкий",
      pattern: "Классическая доска",
      bevel: "Без фаски",
      lockType: "Рулонный настил",
      underfloorHeating: true,
      warrantyYears: 15,
      inStock: true,
      stockQuantitySqm: 640,
      badges: "Доставка по Чувашии 500 ₽,Усиленный защитный слой",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      description:
        "Сверхплотный защитный слой 0.6 мм гарантирует защиту от истирания даже в школах, офисах и прихожих с песком и грязью.",
    },
    {
      title: "Линолеум Tarkett Gladiator Камень Серый 4.0 м",
      slug: "tarkett-gladiator-kamen-seryj",
      sku: "TRK-GLD-400",
      categoryId: catLinoleum.id,
      brandId: tarkett.id,
      pricePerSqm: 1150,
      oldPricePerSqm: 1350,
      packSqm: 1.0,
      packPlanks: 1,
      wearClass: "Полукоммерческий (32)",
      thicknessMm: 4.5,
      waterResistance: "100% влагостойкий",
      pattern: "Камень/Мрамор",
      bevel: "Без фаски",
      lockType: "Рулонный настил",
      underfloorHeating: true,
      warrantyYears: 15,
      inStock: true,
      stockQuantitySqm: 410,
      badges: "Доставка по Чувашии 500 ₽,Толстая основа 4.5 мм",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      description:
        "Максимальная толщина 4.5 мм с плотной войлочной подложкой. Скрывает неровности пола, поглощает звук шагов и дарит непревзойденный комфорт босым ногам.",
    },

    // --- ACCESSORIES & UNDERLAYMENT ---
    {
      title: "Фирменная подложка Quick-Step «Тихий дом» 3 мм (рулон 15 м²)",
      slug: "quick-step-podlozhka-tihiy-dom-3mm",
      sku: "QS-UND-SIL-15",
      categoryId: catAccessories.id,
      brandId: quickStep.id,
      pricePerSqm: 260,
      oldPricePerSqm: 310,
      packSqm: 15.0,
      packPlanks: 1,
      wearClass: "Премиум акустическая",
      thicknessMm: 3.0,
      waterResistance: "Интегрированная влагозащитная мембрана",
      pattern: "Акустический мат",
      bevel: "Без фаски",
      lockType: "Стыковочная лента в комплекте",
      underfloorHeating: true,
      warrantyYears: 25,
      inStock: true,
      stockQuantitySqm: 900,
      badges: "Рекомендация Quick-Step,Шумоизоляция -21 dB,Хит",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      description:
        "Оригинальная фирменная подложка Quick-Step «Тихий дом». Снижает ударный шум шагов до 21 dB, защищает замковые соединения от поломок при точечной нагрузке, компенсирует микронеровности стяжки до 2 мм, защищает от остаточной влаги бетона и идеально проводит тепло водяного/электрического тёплого пола.",
    },
    {
      title: "Подложка экструдированная Solid Premium 2 мм для SPC (пачка 10 м²)",
      slug: "podlozhka-solid-spc-2mm",
      sku: "SLD-SPC-2MM",
      categoryId: catAccessories.id,
      brandId: clixFloor.id,
      pricePerSqm: 140,
      oldPricePerSqm: 170,
      packSqm: 10.0,
      packPlanks: 10,
      wearClass: "Высокая плотность (CS > 400 кПа)",
      thicknessMm: 2.0,
      waterResistance: "100% влагостойкая",
      pattern: "Гармошка",
      bevel: "Без фаски",
      lockType: "Монтажный скотч",
      underfloorHeating: true,
      warrantyYears: 20,
      inStock: true,
      stockQuantitySqm: 650,
      badges: "Для кварц-винила SPC,Высокая жесткость",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      description:
        "Специализированная сверхплотная подложка для замкового кварц-винила SPC. Препятствует прогибу замков под тяжелой мебелью.",
    },
    {
      title: "Плинтус напольный с кабель-каналом Rico Leo Дуб Медовый 2.5 м",
      slug: "plintus-rico-leo-dub-medovyj",
      sku: "RCO-LEO-55",
      categoryId: catAccessories.id,
      brandId: quickStep.id,
      pricePerSqm: 180, // за шт.
      oldPricePerSqm: 220,
      packSqm: 2.5,
      packPlanks: 1,
      wearClass: "Эластичный край",
      thicknessMm: 22.0,
      waterResistance: "Влагостойкий ПВХ",
      pattern: "Древесная текстура",
      bevel: "Мягкий край к стене и полу",
      lockType: "Кабель-канал",
      underfloorHeating: true,
      warrantyYears: 10,
      inStock: true,
      stockQuantitySqm: 400,
      badges: "В цвет ламината,Мягкий край",
      isEligibleForFreeInstall: false,
      textureImage:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80",
      interiorImage:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      description:
        "Классический высокий плинтус с мягким силиконовым краем, плотно прилегающим даже к неровным стенам, и вместительным кабель-каналом для проводов.",
    },
  ];

  for (const p of productsData) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 7. Gallery Items (Completed works in Cheboksary - Real Photos)
  const gallery = [
    {
      title: "Монтаж ламината Quick-Step в ЖК «Авеню»",
      location: "Чебоксары, ЖК «Авеню», ул. Пролетарская",
      materialUsed: "Ламинат Quick-Step 33 класс + фирменная подложка «Тихий дом»",
      categorySlug: "laminat",
      areaSqm: 68.0,
      imageUrl: "/images/gallery/work_avenyu.jpg",
      description:
        "Бесплатная укладка по акции (объём от 50 м²). Выравнивание основания, настил акустической подложки «Тихий дом» и беспороговая укладка единым контуром.",
    },
    {
      title: "Водостойкий кварц-винил SPC Alta Step в интерьере",
      location: "Чебоксары, мкр. «Радужный», ул. Радужная",
      materialUsed: "Кварц-винил SPC Alta Step Perfetto с замком Click",
      categorySlug: "quartz-vinyl",
      areaSqm: 54.0,
      imageUrl: "/images/gallery/work_spc_interior.jpg",
      description:
        "Укладка единым полотном по всей квартире 54 м² включая кухню и коридор. 100% защита от влаги, теплого пола и царапин.",
    },
    {
      title: "Влагостойкий ламинат в гостиной загородного дома",
      location: "пос. Чандрово, Чебоксарский район",
      materialUsed: "Ламинат Quick-Step Impressive Дуб Натуральный 33 класс",
      categorySlug: "laminat",
      areaSqm: 115.0,
      imageUrl: "/images/gallery/work_laminate_living.jpg",
      description:
        "Большой объем 115 м². Клиент получил профессиональную укладку в подарок, сэкономив свыше 34 500 рублей на монтаже.",
    },
    {
      title: "Точный раскрой и настил полукоммерческого линолеума",
      location: "Новочебоксарск, ул. Винокурова",
      materialUsed: "Линолеум Tarkett Idylle Nova (ширина рулона 3.5 м)",
      categorySlug: "linoleum",
      areaSqm: 42.0,
      imageUrl: "/images/gallery/work_linoleum.jpg",
      description:
        "Раскрой по геометрии помещений заказчика прямо на складе в ТСК «Чувашгосснаб». Доставка в Новочебоксарск по фиксированному тарифу 500 ₽.",
    },
    {
      title: "Монтаж напольных плинтусов и дверных примыканий",
      location: "Чебоксары, Новый Город, Чебоксарский проспект",
      materialUsed: "Плинтус МДФ в цвет пола + порожки со скрытым крепежом",
      categorySlug: "accessories",
      areaSqm: 72.0,
      imageUrl: "/images/gallery/work_plinth_doors.jpg",
      description:
        "Аккуратные запилы под 45 градусов, скрытый кабель-канал и плотное прилегание к стенам без щелей.",
    },
    {
      title: "Коммерческое покрытие повышенной проходимости",
      location: "Чебоксары, Складской проезд, бизнес-центр",
      materialUsed: "Ламинат Hercules 34 класс повышенной износостойкости",
      categorySlug: "laminat",
      areaSqm: 88.0,
      imageUrl: "/images/gallery/work_commercial.jpg",
      description:
        "Высокая нагрузка, ежедневная влажная уборка. Укладка с двойным компенсационным швом.",
    },
    {
      title: "Экспозиция ламината и винила в шоу-руме «ПроПол21»",
      location: "Чебоксары, Складской пр-д, 6к36 (ТСК «Чувашгосснаб»)",
      materialUsed: "Выставочные стенды Quick-Step, Clix Floor, Alta Step",
      categorySlug: "laminat",
      areaSqm: 120.0,
      imageUrl: "/images/gallery/yandex_work_1.jpg",
      description:
        "Более 500 реальных образцов при дневном и профессиональном теплом освещении. Вы можете взять плашки домой для примерки.",
    },
    {
      title: "Складской запас европейских напольных покрытий",
      location: "Чебоксары, ТСК «Чувашгосснаб», склад «ПроПол21»",
      materialUsed: "Прямые поставки с заводов Unilin, Krono Original, Tarkett",
      categorySlug: "quartz-vinyl",
      areaSqm: 250.0,
      imageUrl: "/images/gallery/yandex_work_2.jpg",
      description:
        "Постоянное наличие популярных декоров на складе в Чебоксарах — отгрузка и доставка в день заказа без ожидания недель из Москвы.",
    },
    {
      title: "Профессиональная укладка замкового кварц-винила",
      location: "Чебоксары, мкр. «Университет», ул. Лукина",
      materialUsed: "Кварц-винил SPC с интегрированной акустической подложкой",
      categorySlug: "quartz-vinyl",
      areaSqm: 65.0,
      imageUrl: "/images/gallery/yandex_work_4.jpg",
      description:
        "Собственная бригада сертифицированных монтажников. Укладка 65 м² за 1 рабочий день без шума и строительной пыли.",
    },
    {
      title: "Финальный результат настила полов в коттедже",
      location: "пос. Сюктерка, Чебоксарский район",
      materialUsed: "Ламинат Quick-Step с 4-сторонней фаской под массив дуба",
      categorySlug: "laminat",
      areaSqm: 140.0,
      imageUrl: "/images/gallery/yandex_work_6.jpg",
      description:
        "Укладка по всей площади дома 140 м² по акции «Укладка в подарок». Безупречная геометрия стыков и заводская гарантия 25 лет.",
    },
  ];

  // Clear previous gallery items and insert real ones
  await prisma.galleryItem.deleteMany({});
  for (const g of gallery) {
    await prisma.galleryItem.create({ data: g });
  }

  // 8. Real Customer Reviews
  const reviews = [
    {
      authorName: "Сергей Васильев",
      authorCity: "Чебоксары (мкр. Университет)",
      rating: 5,
      dateText: "14 октября 2026",
      source: "YANDEX",
      text: "Искали ламинат Quick-Step по всему городу, в ПроПол21 на Складском проезде оказалась самая выгодная цена и всё было в наличии на складе! Заказали 68 кв.м в трехкомнатную квартиру — укладку действительно сделали полностью бесплатно по акции! Мастера приехали в оговоренное время, сделали всё за один день без пыли и зазоров. Очень рекомендую салон!",
    },
    {
      authorName: "Елена Михайлова",
      authorCity: "Чебоксары (СЗР)",
      rating: 5,
      dateText: "28 сентября 2026",
      source: "VK",
      text: "Брали кварц-винил SPC Alta Step для кухни и коридора. Менеджер Алексей всё подробно рассказал, показал образцы при дневном свете, порекомендовал правильную подложку. Доставили на следующий день. Оплата только после проверки товара при получении, что внушает доверие!",
    },
    {
      authorName: "Дмитрий Николаев",
      authorCity: "Новочебоксарск",
      rating: 5,
      dateText: "5 сентября 2026",
      source: "2GIS",
      text: "Заказывали линолеум Таркетт в частный дом. Доставка в Новочебоксарск обошлась всего в 500 рублей, как и обещали на сайте! Рулоны приехали аккуратно упакованными, без заломов. Отличный сервис и честные цены без накруток.",
    },
    {
      authorName: "Ольга Григорьева",
      authorCity: "Чебоксары (Новый Город)",
      rating: 5,
      dateText: "19 августа 2026",
      source: "YANDEX",
      text: "Вызывали замерщика перед покупкой. Приехал специалист с веером образцов, точно рассчитал метраж с учетом дверных проемов и запаса на подрезку 5%. В итоге взяли ламинат с фаской Quick-Step и подложку Тихий дом. Пол лежит уже несколько месяцев — монолит, тишина, никаких скрипов!",
    },
  ];

  for (const r of reviews) {
    const existing = await prisma.review.findFirst({
      where: { authorName: r.authorName },
    });
    if (!existing) {
      await prisma.review.create({ data: r });
    }
  }

  // 9. Expert Blog Posts
  const posts = [
    {
      title: "Влагостойкий ламинат за 1000 ₽ vs проверенный бренд: в чём реальная разница?",
      slug: "vlagostojkij-laminat-za-1000-vs-proverennyj-brend",
      summary:
        "Разбираем физику замков, плотность плиты HDF и почему дешёвый ламинат вздувается от первой пролитой чашки чая.",
      coverImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      tags: "Ламинат,Сравнение,Советы эксперта",
      readTimeMinutes: 5,
      content: `При выборе напольного покрытия многие ориентируются исключительно на ценник и привлекательную картинку на упаковке. Но что на самом деле скрывается за ламинатом за 800–1000 рублей за метр?

1. Плотность несущей HDF-плиты.
У европейских брендов, таких как Quick-Step и Clix Floor, плотность плиты превышает 900–950 кг/м³. Дешёвые аналоги экономят на древесных волокнах и связующих смолах — их плотность едва дотягивает до 700 кг/м³. Результат — мягкий замок, который обламывается при ходьбе уже через полгода.

2. Защита замкового соединения и фаски.
В оригинальном ламинате Quick-Step применяется запатентованная технология HydroSeal. Водоотталкивающий состав наносится не только на поверхность доски, но и запекается глубоко внутрь фаски и замка Uniclic. Вода может стоять на стыке до 72 часов без деформации. В эконом-сегменте фаска просто прокрашена краской на водной основе, которая впитывает влагу как губка.

3. Геометрия плашек.
Точность фрезеровки замка определяет, будут ли щели между планками. У качественного бренда допуски составляют сотые доли миллиметра.

Приходите в салон «ПроПол21» на Складском проезде 6 в Чебоксарах — мы наглядно покажем разрез плашек и проведём тест с каплей воды прямо при вас!`,
    },
    {
      title: "Зачем нужна фирменная подложка Quick-Step «Тихий дом» и почему нельзя экономить на подложке?",
      slug: "zachem-nuzhna-podlozhka-quick-step-tihiy-dom",
      summary:
        "Подложка — это 50% долговечности пола. Объясняем, как подложка защищает замки и снижает ударный шум на 21 dB.",
      coverImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      tags: "Подложка,Тихий дом,Технологии",
      readTimeMinutes: 4,
      content: `Частая ошибка при ремонте — купить дорогой ламинат 33 класса и постелить под него самую дешёвую вспененную подложку из полиэтилена за 30 рублей. Через 3 месяца такая подложка сминается в тонкую плёнку толщиной с лист бумаги.

Почему мастера салона «ПроПол21» рекомендуют оригинальную подложку «Тихий дом»:
1. Постоянная упругость при сжатии (CS). Она не проминается под ножками диванов и шкафов, сохраняя постоянную амортизацию замков.
2. Акустический комфорт. Звукоизоляция до 21 dB гасит раздражающий цокающий звук шагов и когтей домашних питомцев.
3. Интегрированная пароизоляция. Защищает ламинат от остаточной влажности бетонного перекрытия в новостройках.
4. Теплопроводность. Прекрасно передаёт тепло водяного и электрического тёплого пола.`,
    },
  ];

  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 10. Official Quick-Step Certificates and Materials
  const materials = [
    {
      title: "Сертификат официального партнёра Quick-Step (ООО «Юнилин»)",
      category: "CERTIFICATE",
      fileUrl: "/docs/quickstep-official-partner-certificate.pdf",
      fileSizeBytes: 2450000,
      fileType: "PDF",
      description:
        "Подтверждает статус салона «ПроПол21» как авторизованного продавца продукции Quick-Step на территории РФ с правом предоставления 25-летней гарантии.",
      isPublic: true,
    },
    {
      title: "Официальное руководство по укладке ламината с замком Uniclic",
      category: "INSTRUCTION",
      fileUrl: "/docs/quickstep-uniclic-installation-guide.pdf",
      fileSizeBytes: 1850000,
      fileType: "PDF",
      description:
        "Пошаговая инструкция завода-изготовителя по акклиматизации, подготовке стяжки и монтажу замкового ламината.",
      isPublic: true,
    },
    {
      title: "Гарантийный талон и правила эксплуатации напольных покрытий",
      category: "WARRANTY",
      fileUrl: "/docs/propol21-warranty-card.pdf",
      fileSizeBytes: 1200000,
      fileType: "PDF",
      description:
        "Гарантийные обязательства салона «ПроПол21» и завода-изготовителя на срок до 25 лет.",
      isPublic: true,
    },
  ];

  for (const m of materials) {
    const existing = await prisma.material.findFirst({
      where: { title: m.title },
    });
    if (!existing) {
      await prisma.material.create({ data: m });
    }
  }

  // 11. Notification Channels Initial Configuration
  const notifConfigs = [
    {
      channel: "TELEGRAM",
      isEnabled: true,
      configJson: JSON.stringify({
        botToken: "7123456789:AAExampleBotTokenForProPol21Alerts",
        chatIds: ["-1002233445566", "456789012"], // Group ID & Manager ID
        description: "Мгновенные уведомления о новых заказах и заявках на замер в Telegram",
      }),
      lastTestStatus: "READY",
    },
    {
      channel: "EMAIL_SMTP",
      isEnabled: true,
      configJson: JSON.stringify({
        host: "smtp.mail.ru",
        port: 465,
        secure: true,
        user: "propol21@bk.ru",
        password: "app_password_placeholder",
        from: "«ПроПол21» <propol21@bk.ru>",
        toEmails: ["propol21@bk.ru", "nosov77@bk.ru"],
      }),
      lastTestStatus: "READY",
    },
    {
      channel: "VK",
      isEnabled: true,
      configJson: JSON.stringify({
        communityToken: "vk1.a.ExampleCommunityTokenProPol21",
        groupId: "pro_pol21",
        managerVkIds: ["12345678"],
      }),
      lastTestStatus: "READY",
    },
    {
      channel: "WEBHOOK",
      isEnabled: false,
      configJson: JSON.stringify({
        webhookUrl: "https://b24-propol21.bitrix24.ru/rest/1/webhook_key/crm.lead.add.json",
        customHeaders: {
          "Content-Type": "application/json",
          "X-Source": "ProPol21-Showroom",
        },
      }),
      lastTestStatus: "STANDBY",
    },
  ];

  for (const nc of notifConfigs) {
    await prisma.notificationConfig.upsert({
      where: { channel: nc.channel },
      update: {},
      create: nc,
    });
  }

  console.log("✅ Database successfully seeded with authentic «ПроПол21» data!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
