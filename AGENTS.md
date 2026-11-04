> **CRITICAL AGENT PROTOCOL (READ FIRST IN EVERY SESSION):**
> 1. **DO NOT scan the entire codebase.** Always read `AGENTS.md` first to understand the project architecture, database schema, API routes, and exact file paths.
> 2. **Targeted File Access:** Use the File Map in `AGENTS.md` to open ONLY the specific 1–3 files directly required for the current user task.
> 3. **Mandatory Self-Update Rule:** Before completing ANY task where you created/deleted a file, modified a database model, added an API route, or changed business logic/UI components, you MUST update the corresponding section and the `Changelog` inside `AGENTS.md` so it stays 100% synchronized with the codebase.

---

# «ПроПол21» (propol21.ru) — Project Architecture & Agent Memory

## 1. Project Identity & Active Skills

- **Проект:** «ПроПол21» ([propol21.ru](https://propol21.ru)) — официальный салон напольных покрытий (ламинат, кварц-винил SPC, линолеум, подложка Quick-Step «Тихий дом», плинтусы) в г. Чебоксары (ТСК «Чувашгосснаб», Складской проезд, 6, оф. 36/2). ИП Носов А. В.
- **Бизнес-модель:** E-commerce каталог без обязательной онлайн-оплаты (заявка на резерв партии, бесплатный замер с образцами, доставка по Чувашии 500 ₽, бесплатная укладка от 50 м²).
- **Дизайн и UX:** Стандарты `@ux-ui-pro` и `@emilkowalski`:
  - Пружинная физика и микроанимации (`framer-motion`: stiffness 300, damping 25, bounce 0.15).
  - Моноширинные цифры (`tabular-nums`) во всех ценах, площадях, калькуляторах и таймерах.
  - Теплая архитектурная палитра салона:
    - Фон: Cream White `#FAF8F5`
    - Текст и акценты: Deep Charcoal `#141413`
    - Акцентный терракотовый: Terracotta `#C86D51`
    - Изумрудный Quick-Step / В наличии: Emerald `#1E5E45`
    - Песочный подложки: Warm Sand `#EFE9DD`
- **Юридические нормы РФ:**
  - **152-ФЗ РФ:** Локальные шрифты (без внешних CDN), обязательные чекбоксы согласия на обработку ПДн во всех формах, логирование IP и User-Agent в таблице `ConsentLog`.
  - **Ст. 437 ГК РФ:** Обязательный дисклеймер во всех сметах и ценниках (*«Не является публичной офертой»*).
  - Маркировка интернет-рекламы (`erid`) в модуле акций.

---

## 2. Tech Stack & Commands

| Компонент | Стек / Библиотека | Назначение |
|---|---|---|
| **Framework** | Next.js 16.4.3 (App Router, Turbopack) | Полный SSR/CSR рендеринг, API роуты |
| **Runtime** | React 19.3.0 & TypeScript 5 | Компоненты, строгая типизация |
| **Стилизация** | Tailwind CSS v4, clsx, tailwind-merge | Utility-first стили, `@media print` |
| **База данных** | SQLite (`prisma/dev.db`) + Prisma 6.19.3 | Персистентное локальное хранение |
| **Анимации** | Framer Motion 14.9.0 | Slide-over, пружинный прогресс, модалки |
| **Иконки** | Lucide React 1.66.0 | Векторные иконки интерфейса |
| **Excel / Таблицы** | `xlsx` (SheetJS) 0.18.5 | Двусторонняя выгрузка/загрузка каталога |
| **QR-коды** | `qrcode` 1.5.4 (+ `@types/qrcode`) | Генерация QR для смет и ценников шоурума |

### Основные команды CLI:
```bash
pnpm dev              # Запуск сервера разработки на Turbopack
pnpm build            # Продакшн сборка Next.js
npx tsc --noEmit      # Строгая проверка типов TypeScript
npx prisma db push    # Применение изменений schema.prisma к dev.db
npx prisma generate   # Генерация Prisma Client
```

---

## 3. Exact File & Directory Map (Карта файлов)

### 3.1. Storefront Pages & Layouts (`src/app/`)
| Путь | Назначение |
|---|---|
| [`src/app/layout.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/layout.tsx) | Корневой layout, подключение шрифтов, CartProvider, ToastProvider |
| [`src/app/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/page.tsx) | Главная страница витрины (SSR выборка данных из Prisma) |
| [`src/app/globals.css`](file:///Users/andrew/PycharmProjects/propol21/src/app/globals.css) | Глобальные стили, Tailwind v4 переменные, print-правила |
| [`src/app/privacy/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/privacy/page.tsx) | Политика конфиденциальности (152-ФЗ) |
| [`src/app/consent/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/consent/page.tsx) | Согласие на обработку персональных данных (152-ФЗ) |
| [`src/app/cookies/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/cookies/page.tsx) | Политика использования файлов cookie |
| [`src/app/terms/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/terms/page.tsx) | Пользовательское соглашение и условия резерва |

### 3.2. Storefront Components & Calculators (`src/components/`, `src/context/`)
| Путь | Назначение |
|---|---|
| [`src/context/CartContext.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/context/CartContext.tsx) | Стейт сметы: разбивка по комнатам, типы позиций, автосуммирование 50 м² ламинат+SPC |
| [`src/components/StorefrontClient.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/StorefrontClient.tsx) | Клиентский контейнер витрины и модалок |
| [`src/components/Header.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/Header.tsx) | Шапка: контакты Чебоксары, статус Quick-Step, триггер сметы с числом комнат |
| [`src/components/Hero.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/Hero.tsx) | Главный экран витрины с оффером укладки в подарок и вызовом замерщика |
| [`src/components/CatalogSection.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/CatalogSection.tsx) | Интерактивный каталог: фильтры по категориям, классам, брендам, поиск |
| [`src/components/ProductCard.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCard.tsx) | Карточка товара: переключатель «Плашка / Интерьер», бейджи доставки 500 ₽ и рулонов |
| [`src/components/ProductCalculatorModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCalculatorModal.tsx) | **Умный калькулятор:** мульти-комнаты, раскрой линолеума без швов, автоподбор подложки/плинтуса в 1 клик, общий трекер 50 м² |
| [`src/components/SlideOverCart.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/SlideOverCart.tsx) | **Корзина-смета:** группировка по комнатам, пружинный трекер 50 м², добор подложки, оформление без оплаты (152-ФЗ) |
| [`src/components/PrintableEstimateModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/PrintableEstimateModal.tsx) | **Печать сметы (PDF/Print):** клиентский бланк А4 с QR-кодом, спецификацией по комнатам и реквизитами |
| [`src/components/QuickStepShowcase.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/QuickStepShowcase.tsx) | Блок официального партнёрства Quick-Step и подложки «Тихий дом» 21 dB |
| [`src/components/CompletedGallery.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/CompletedGallery.tsx) | Портфолио выполненных объектов мастеров в Чебоксарах |
| [`src/components/ReviewsSection.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ReviewsSection.tsx) | Отзывы клиентов (Яндекс.Карты, 2ГИС, рейтинг 5.0) |
| [`src/components/ExpertBlogSection.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ExpertBlogSection.tsx) | Статьи экспертов по выбору полов и подложек |
| [`src/components/ContactsSection.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ContactsSection.tsx) | Контакты салона, схема проезда ТСК «Чувашгосснаб» и карта |
| [`src/components/QuizModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/QuizModal.tsx) | 2-минутный квиз подбора напольного покрытия |
| [`src/components/FastMeasurementModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/FastMeasurementModal.tsx) | Экспресс-заявка на бесплатный выезд замерщика |
| [`src/components/MobileBottomNav.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/MobileBottomNav.tsx) | **Фиксированная нижняя панель навигации (App-like Bottom Tab Bar):** 5 табов, пружинные анимации, бейдж сметы, шторка связи/замера |
| [`src/components/MobileCategoryPills.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/MobileCategoryPills.tsx) | **Быстрые сторис/фильтры категорий:** горизонтальный скролл-бар над каталогом (Укладка 0 ₽, Ламинат, SPC, Линолеум, Ёлка) |
| [`src/components/CookieBanner.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/CookieBanner.tsx) | Баннер согласия на Cookies (152-ФЗ) |
| [`src/components/ui/Toast.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ui/Toast.tsx) | Легковесный провайдер тостов уведомлений |

### 3.3. Admin CMS Modules (`src/app/admin/`, `src/components/admin/`)
| Путь | Назначение |
|---|---|
| [`src/app/admin/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/page.tsx) | Главный хаб панели управления (авторизация, табы, каталог, модалки) |
| [`src/app/admin/orders/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/orders/page.tsx) | Роут `/admin/orders` (редирект на таб заказов) |
| [`src/app/admin/calendar/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/calendar/page.tsx) | Роут `/admin/calendar` (редирект на календарь) |
| [`src/app/admin/catalog/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/catalog/page.tsx) | Роут `/admin/catalog` (редирект на каталог) |
| [`src/app/admin/visual-editor/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/visual-editor/page.tsx) | Роут `/admin/visual-editor` (редирект на визуальный CMS) |
| [`src/app/admin/promotions/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/promotions/page.tsx) | Роут `/admin/promotions` (редирект на управление акциями) |
| [`src/app/admin/notifications/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/notifications/page.tsx) | Роут `/admin/notifications` (редирект на центр уведомлений) |
| [`src/components/admin/OrdersKanbanBoard.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/OrdersKanbanBoard.tsx) | **Канбан-доска заказов (7 статусов):** Drag & drop, счётчики выручки и площади, переключение Таблица/Канбан, звонки/WhatsApp |
| [`src/components/admin/DigitalMeasurerSheet.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/DigitalMeasurerSheet.tsx) | **Электронный лист замерщика:** размеры комнат, стяжка, перепад СНиП $\le 2$ мм, влажность, тёплый пол, пересчёт сметы |
| [`src/components/admin/ManagerOrderPrintModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ManagerOrderPrintModal.tsx) | **Официальный бланк заказа А4:** печать сметы для менеджера и клиента, спецификация, подписи, QR-код |
| [`src/components/admin/ScheduleCalendar.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ScheduleCalendar.tsx) | **Календарь выездов:** расписание замерщиков и бригад, цветовые бейджи (Замер, Укладка, Доставка) |
| [`src/components/admin/VisualSiteEditor.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/VisualSiteEditor.tsx) | **Визуальный конструктор сайта:** Live Preview витрины, тулбар над секциями, замена фото/текстов, видимость |
| [`src/components/admin/PromotionsManager.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/PromotionsManager.tsx) | **CRUD акций:** порог м² для бесплатной укладки, таймеры, баннеры, маркировка erid |
| [`src/components/admin/NotificationsCenter.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/NotificationsCenter.tsx) | **Центр уведомлений:** Telegram бот, Email (SMTP), VK, Webhook c тестами и повтором (Retry) |
| [`src/components/admin/ShowroomPriceTagModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ShowroomPriceTagModal.tsx) | **Печать ценников с QR (A5/A6):** генератор ценников для стоек шоурума с прямым переходом в калькулятор |

### 3.4. Backend API Routes (`src/app/api/`)
| Маршрут | Методы | Описание |
|---|---|---|
| [`/api/orders`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/orders/route.ts) | `POST` | Оформление заказа/сметы с витрины, логирование согласия 152-ФЗ, рассылка уведомлений |
| [`/api/catalog`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/catalog/route.ts) | `GET` | Публичная выдача каталога с категориями и брендами |
| [`/api/quiz`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/quiz/route.ts) | `POST` | Приём результатов 2-минутного квиза и создание лида |
| [`/api/admin/auth`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/auth/route.ts) | `GET`, `POST`, `DELETE` | Сессионная аутентификация менеджеров (cookie `propol21_admin_session`) |
| [`/api/admin/orders`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/orders/route.ts) | `GET`, `PUT`, `DELETE` | Получение заказов, экспорт в CSV, обновление статусов, листа замера и сумм |
| [`/api/admin/products`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/products/route.ts) | `GET`, `POST`, `PUT`, `DELETE` | CRUD товаров каталога, пакетное изменение цен |
| [`/api/admin/products/excel`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/products/excel/route.ts) | `GET`, `POST` | Двусторонняя выгрузка каталога в `.xlsx` и загрузка с превью и upsert |
| [`/api/admin/promotions`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/promotions/route.ts) | `GET`, `POST`, `PUT`, `DELETE` | Управление промо-акциями и условиями бесплатной укладки |
| [`/api/admin/settings`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/settings/route.ts) | `GET`, `PUT` | Настройки салона, реквизиты, JSON конфигурация визуального редактора |
| [`/api/admin/notifications`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/notifications/route.ts) | `GET`, `PUT`, `POST` | Настройки каналов, отправка тестовых уведомлений и повтор отправки (Retry) |

### 3.5. Utilities & Library Layer (`src/lib/`)
| Путь | Назначение |
|---|---|
| [`src/lib/prisma.ts`](file:///Users/andrew/PycharmProjects/propol21/src/lib/prisma.ts) | Синглтон Prisma Client с защитой от множественных соединений в hot-reload |
| [`src/lib/qr.ts`](file:///Users/andrew/PycharmProjects/propol21/src/lib/qr.ts) | Генерация SVG и DataURL QR-кодов для смет и ценников шоурума |
| [`src/lib/utils.ts`](file:///Users/andrew/PycharmProjects/propol21/src/lib/utils.ts) | Форматирование цен (`formatPrice`), вспомогательные утилиты |
| [`src/lib/notifications.ts`](file:///Users/andrew/PycharmProjects/propol21/src/lib/notifications.ts) | Диспетчер мультиканальной рассылки (Telegram Bot API, Email, VK, Webhook) |

---

## 4. Database Schema & Storage (`prisma/schema.prisma`)

- **Хранилище:** SQLite файл `prisma/dev.db`.
- **Основные модели:**
  1. `Category` — категории (Ламинат, Кварц-винил SPC, Линолеум, Подложка и комплектующие).
  2. `Brand` — бренды (Quick-Step, Clix Floor, Alta Step, Tarkett, Kastamonu, Alpine Floor) с флагом `isOfficialPartner`.
  3. `Product` — товары каталога. Важные поля: `rollWidths` (ширины рулонов для линолеума), `pricePerSqm`, `packSqm`, `wearClass`, `thicknessMm`, `waterResistance`, `isEligibleForFreeInstall`, `badges`.
  4. `Order` — заказы и заявки. Важные поля: `orderNumber`, `customerName`, `customerPhone`, `status` (7 статусов), `measurementDate`, `installationDate`, `assignedWorker`, `measurerSheet` (JSON листа замера), `roomsData` (JSON комнат), `estimatedTotalCost`, `freeInstallationApplied`.
  5. `OrderItem` — позиции заказа: `roomName`, `itemType` (`FLOORING`, `UNDERLAYMENT`, `SKIRTING`, `CORNER`, `THRESHOLD`, `LINOLEUM_CUT`).
  6. `ConsentLog` — строгий аудит согласий по 152-ФЗ РФ (`ipAddress`, `userAgent`, `policyVersion`, `formType`).
  7. `Promotion` — акции: `minSqmThreshold`, `conditionText`, `savingText`, `bannerImage`, `ctaText`, `ctaLink`, `hasCountdown`, `erid`.
  8. `NotificationConfig` & `NotificationLog` — конфигурация каналов и аудит доставки с журналом ошибок.
  9. `SiteSettings` — телефоны, график работы, адреса, реквизиты ИП, `visualSections` (JSON визуального редактора).
  10. `AdminUser` — менеджеры салона для доступа к `/admin`.

---

## 5. Feature Status Matrix

| № | Модуль / Фича | Статус | Основные файлы |
|---|---|---|---|
| 1 | **Смета «По комнатам» с трекером 50 м²** | `[x] Готово` | [`CartContext.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/context/CartContext.tsx), [`SlideOverCart.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/SlideOverCart.tsx) |
| 2 | **Автоподбор комплектующих в 1 клик** | `[x] Готово` | [`ProductCalculatorModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCalculatorModal.tsx) |
| 3 | **Калькулятор раскроя рулона линолеума** | `[x] Готово` | [`ProductCalculatorModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCalculatorModal.tsx), [`ProductCard.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCard.tsx) |
| 4 | **Печать сметы в PDF (Клиент + Менеджер)** | `[x] Готово` | [`PrintableEstimateModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/PrintableEstimateModal.tsx), [`ManagerOrderPrintModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ManagerOrderPrintModal.tsx) |
| 5 | **Визуальный конструктор сайта (Live CMS)** | `[x] Готово` | [`VisualSiteEditor.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/VisualSiteEditor.tsx), [`/admin/visual-editor`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/visual-editor/page.tsx) |
| 6 | **Канбан-доска заказов (7 статусов)** | `[x] Готово` | [`OrdersKanbanBoard.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/OrdersKanbanBoard.tsx), [`/admin/orders`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/orders/page.tsx) |
| 7 | **Электронный лист замерщика (СНиП $\le 2$ мм)**| `[x] Готово` | [`DigitalMeasurerSheet.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/DigitalMeasurerSheet.tsx) |
| 8 | **Календарь замеров и укладок** | `[x] Готово` | [`ScheduleCalendar.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ScheduleCalendar.tsx), [`/admin/calendar`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/calendar/page.tsx) |
| 9 | **Excel (.xlsx) синхронизация каталога** | `[x] Готово` | [`api/admin/products/excel`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/admin/products/excel/route.ts), [`admin/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/page.tsx) |
| 10| **Печать ценников для шоурума с QR (A5/A6)** | `[x] Готово` | [`ShowroomPriceTagModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/ShowroomPriceTagModal.tsx) |
| 11| **Управление промо-акциями и ERID** | `[x] Готово` | [`PromotionsManager.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/PromotionsManager.tsx), [`/admin/promotions`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/promotions/page.tsx) |
| 12| **Мультиканальный Центр уведомлений** | `[x] Готово` | [`NotificationsCenter.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/admin/NotificationsCenter.tsx), [`/admin/notifications`](file:///Users/andrew/PycharmProjects/propol21/src/app/admin/notifications/page.tsx) |
| 13| **Мобильный UX: Bottom Tab Bar & First Screen** | `[x] Готово` | [`MobileBottomNav.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/MobileBottomNav.tsx), [`MobileCategoryPills.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/MobileCategoryPills.tsx), [`Header.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/Header.tsx), [`Hero.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/Hero.tsx) |

---

## 6. Recent Changes Log (История изменений)

- **2026-11-04 (Поддержка автономного GitHub Pages деплоя и обход блокировок vercel.app в РФ):**
  1. Создан автоматический скрипт статической компиляции [`scripts/build-pages.js`](file:///Users/andrew/PycharmProjects/propol21/scripts/build-pages.js) с генерацией `out/` для GitHub Pages (`basePath: /propol21`, `unoptimized: true`, создание `.nojekyll` и `404.html`).
  2. Добавлен GitHub Actions пайплайн [`.github/workflows/deploy-pages.yml`](file:///Users/andrew/PycharmProjects/propol21/.github/workflows/deploy-pages.yml) для мгновенной сборки и публикации сайта на `https://alekseevds21.github.io/propol21/` без блокировок провайдерами РФ.
  3. В [`next.config.ts`](file:///Users/andrew/PycharmProjects/propol21/next.config.ts) добавлена гибкая конфигурация, одновременно поддерживающая как Vercel Serverless, так и статический экспорт GitHub Pages через `EXPORT_STATIC`.
- **2026-11-04 (Адаптация SQLite для Vercel Serverless и устранение Error 14):**
  1. В [`src/lib/prisma.ts`](file:///Users/andrew/PycharmProjects/propol21/src/lib/prisma.ts) реализована автоинициализация базы данных: в среде Vercel (`process.env.VERCEL`) файл `prisma/dev.db` безопасно копируется в доступный для записи каталог `/tmp/dev.db`.
  2. В [`next.config.ts`](file:///Users/andrew/PycharmProjects/propol21/next.config.ts) добавлена директива `outputFileTracingIncludes` для гарантированного включения файла `dev.db` в серверлес-бандлы Next.js.
  3. В `package.json` билд-скрипт дополнен вызовом `prisma generate && next build` для сборки бинарных движков под целевой рантайм.
  4. Проект успешно протестирован и пересобран без предупреждений.
- **2026-11-04 (Настройка Vercel и подключение MCP по playbook):**
  1. Установлен Vercel CLI (v65.11.0) и выполнена аутентификация пользователя `alekseevds21`.
  2. Установлены 9 официальных навыков Vercel (`deploy-to-vercel`, `vercel-composition-patterns`, `vercel-optimize`, `vercel-react-best-practices`, `vercel-cli-with-tokens` и др.).
  3. Настроена общая конечная точка Vercel MCP (`https://mcp.vercel.com`) в `settings.json` и `mcp_config.json`.
  4. Проект успешно связан с Vercel (`alekseevds21s-projects/propol21`), текущий статус продакшн-деплоя — ● Ready (`https://propol21.vercel.app`).
- **2026-11-04 (Синхронизация с GitHub репозиторием и подготовка деплоя):**
  1. Подключен удаленный репозиторий `origin` (`https://github.com/AlekseevDS21/propol21.git`).
  2. Добавлен файл `.env.example` с шаблоном переменных окружения (`DATABASE_URL`).
  3. Проверена готовность проекта к сборке (`pnpm build` и `npx tsc --noEmit` без ошибок).
  4. Зафиксированы все новые компоненты, иконки, модули админки и скрипты в ветку `main`.
- **2026-11-03 (Мультивыбор помещений в квизе и строгое согласие 152-ФЗ РФ):**
  1. В [`QuizModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/QuizModal.tsx) шаг 1 переведён с радиокнопок на полноценный множественный выбор (мульти-селект) комнат с наглядными чекбоксами и пружинным откликом.
  2. Валидация выбора: пользователь может выбрать сразу несколько помещений (например, «Гостиная / Спальня», «Кухня» и «Прихожая / Коридор»), отображается список выбранных комнат, переход на шаг 2 блокируется при отсутствии выбора.
  3. В соответствии с 152-ФЗ РФ удалена автоматическая галочка согласия на обработку персональных данных (`consentGiven` инициализируется значением `false`), клиент обязан поставить чекбокс осознанно сам как в квизе, так и в корзине-смете.
  4. В API [`/api/quiz`](file:///Users/andrew/PycharmProjects/propol21/src/app/api/quiz/route.ts) добавлена корректная обработка массива помещений с объединением в единую строку для CRM, логов согласия и мультиканальных уведомлений.
- **2026-11-03 (Масштабный Mobile-First UX Overhaul: App-Like Bottom Navigation & Clear First Screen):**
  1. Разработана фиксированная нижняя панель навигации (`src/components/MobileBottomNav.tsx`) с пружинной физикой `@emilkowalski`, тёплым стеклом (`bg-[#FAF8F5]/92 backdrop-blur-lg`), поддержкой `env(safe-area-inset-bottom)` и 5 табами:
     - «Главная» (скролл наверх с анимацией индикатора),
     - «Каталог» (плавный переход к каталогу и фильтрам),
     - «Расчёт м²» (акцентная плавающая кнопка по центру с вызовом квиза и калькулятора акции от 50 м²),
     - «Смета» (счётчик позиций/площади с живым пружинным бейджем `tabular-nums` и открытием слайд-овера),
     - «Замер / Связь» (Vaul-style выдвижная шторка с 1-клик вызовом замерщика бесплатно, прямым звонком в салон `+7 (8352) 60-91-60`, чатами Telegram/WhatsApp и адресом ТСК «Чувашгосснаб»).
  2. Переработан первый мобильный экран (`< 768px`) для мгновенного понимания оффера салона за 3 секунды:
     - Шапка (`Header.tsx`): чистый логотип, доверительный подзаголовок *«Оф. партнёр Quick-Step • Чебоксары»*, статус работы с пульсирующей точкой (*«Открыто • Складской, 6»*) и кнопка прямого звонка в 1 тап. Убрано перегруженное мобильное меню.
     - Горизонтальный скролл-бар сторис/фильтров (`MobileCategoryPills.tsx`) прямо под шапкой: `🔥 Укладка 0 ₽`, `Ламинат`, `Кварц-винил SPC`, `Линолеум`, `Английская ёлка`, `Подложка и плинтус` с синхронизацией состояния с каталогом.
     - Компактный Hero-блок (`Hero.tsx`): чёткий заголовок *«Ламинат, кварц-винил и линолеум в Чебоксарах по низким ценам»*, 2-колоночная сетка ключевых промо-офферов («Укладка в подарок от 50 м²» + «Доставка линолеума 500 ₽») и две крупные thumb-friendly кнопки («Перейти в каталог» и «Бесплатный замер с образцами»).
  3. Координация слоев и отступов:
     - В `StorefrontClient.tsx` добавлен защитный отступ `pb-24 md:pb-0`, исключающий перекрытие контента нижней панелью.
     - В `CookieBanner.tsx` и `Toast.tsx` положение поднято до `bottom-20 md:bottom-6` для чистого отображения над панелью.
     - Модальные окна (`FastMeasurementModal`, `QuizModal`, `ProductCalculatorModal`) адаптированы под поведение нативных шторок на мобильных экранах (`rounded-t-3xl max-h-[92vh]` с учётом safe area).
  4. Проект успешно проверен через `npx tsc --noEmit` и собран в продакшн без ошибок (`pnpm build`).
- **2026-11-02:** Внедрены все 12 взаимосвязанных модулей платформы:
  1. Расширен `CartContext` и модалка корзины для разбивки смет по комнатам и пружинного трекера бесплатной укладки от 50 м².
  2. Добавлен автоподбор комплектующих Quick-Step «Тихий дом» (15 м²/рул.) и плинтусов по периметру за вычетом дверного проема.
  3. В калькулятор и карточки линолеума добавлен режим раскроя рулона без швов (2.5, 3.0, 3.5, 4.0 м) и бейдж доставки 500 ₽.
  4. Созданы модули генерации смет в PDF/Print с SVG QR-кодами для клиентов (`PrintableEstimateModal`) и менеджеров салона (`ManagerOrderPrintModal`).
  5. Разработана интерактивная Канбан-доска заказов с 7 статусами, электронным листом замерщика (`DigitalMeasurerSheet`) с контролем СНиП $\le 2$ мм и календарем выездов (`ScheduleCalendar`).
  6. Реализован двусторонний импорт/экспорт каталога через Excel (`.xlsx`) с превью изменений и печать ценников с QR для витрин шоурума (`ShowroomPriceTagModal`).
  7. Создан Visual Site Editor для редактирования секций на Live Preview, CRUD модуль акций с ERID и мультиканальный Центр уведомлений (TG, Email, VK, Webhook) с поддержкой Retry.
  8. Добавлены прямые подстраницы роутинга: `/admin/orders`, `/admin/calendar`, `/admin/catalog`, `/admin/visual-editor`, `/admin/promotions`, `/admin/notifications`.
  9. База данных SQLite синхронизирована с новой схемой Prisma, все 24 страницы и роута успешно проходят `next build`.
- **2026-11-02 (Ребрендинг шапки и извлечение официального логотипа):**
  1. Удалена верхняя черная информационная полоса из `src/components/Header.tsx` для создания чистого, светлого и современного архитектурного вида витрины.
  2. Из прикрепленных брендбук-материалов извлечен и математически деконволирован официальный векторно-растровый логотип с альфа-каналом без ореолов:
     - `public/images/logo.png` — горизонтальный фирменный логотип (плашки + «ПроПол21» + «САЛОН НАПОЛЬНЫХ ПОКРЫТИЙ»).
     - `public/images/logo-icon.png` — фирменный знак переплетенных плашек (терракотовый `#C86D51`, графитовый `#141413`, изумрудный `#1E5E45`).
     - `public/favicon.ico`, `public/favicon-32x32.png`, `public/favicon-192x192.png` — иконки вкладки браузера.
  3. Новый логотип интегрирован в шапку сайта (`Header.tsx`), кнопку быстрого звонка в Чебоксарах, клиентскую и менеджерскую сметы PDF (`PrintableEstimateModal.tsx`, `ManagerOrderPrintModal.tsx`), ценники шоурума (`ShowroomPriceTagModal.tsx`), футер (`Footer.tsx`) и панель управления (`/admin`).
  4. Проект успешно протестирован и собран через `npm run build`.
- **2026-11-02 (Исправление ошибки React Rules of Hooks в калькуляторе):**
  1. Исправлен порядок хуков в [`src/components/ProductCalculatorModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCalculatorModal.tsx): вызовы `useMemo` перенесены на самый верх компонента до условия раннего возврата `if (!isOpen || !product) return null`.
  2. В [`src/components/StorefrontClient.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/StorefrontClient.tsx) модалка обернута в защитный рендер `{activeCalculatorProduct && ...}`, гарантирующий чистое монтирование/размонтирование без рассинхронизации хуков.
  3. Проверены все остальные модальные окна проекта на отсутствие хуков после условных возвратов. Сборка `npm run build` проходит без ошибок.
- **2026-11-02 (Полная локализация медиа-ассетов каталога и устранение таймаутов Unsplash CDN):**
  1. Выявлена причина пустых фото в карточках: внешние URL `images.unsplash.com` блокируются/недоступны по таймауту у интернет-провайдеров РФ (`curl: (28) Connection timed out`).
  2. Все 16 товаров каталога переведены на локальные статические изображения высокого разрешения в `public/images/products/`:
     - Текстуры крупным планом: `/images/products/{slug}-texture.jpg` (ламинат, елка, SPC, мрамор, бетон, линолеум, подложки, плинтусы).
     - Интерьеры помещений: `/images/products/{slug}-interior.jpg` на базе реальных выполненных объектов салона.
  3. В [`src/components/ProductCard.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCard.tsx) и [`src/components/ProductCalculatorModal.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/ProductCalculatorModal.tsx) внедрены обработчики `onError` с мгновенным локальным фоллбеком.
  4. Заменены внешние URL в Hero-блоке (`src/components/Hero.tsx`), корзине (`SlideOverCart.tsx`), `seed.ts` и в SQLite-базе `prisma/dev.db`. Каталог теперь на 100% автономен от внешних CDN.
- **2026-11-02 (Прямой парсинг и выгрузка оригинальных фото с propol21.ru):**
  1. Выгружены оригинальные фотографии сверхвысокого разрешения (до 3000×2000 px) напрямую с серверов оригинального сайта `propol21.ru` (Creatium CDN):
     - Коллекция Swiss Krono Mediator: «Дуб Монталь» (1815), «Дуб Шератан» (1847), «Дуб Кальдерон» (1876), «Дуб Морано» (2873), «Дуб Сольдадо» (3273) — щиты раскладки, плашки и реальные интерьеры.
     - Коллекция Quick-Step Impressive: «Дуб Натуральный», «Дуб Светлый», «Дуб Коричневый».
     - Коллекции Quick-Step Castle Ultra (Ёлочка) и Muse Ultra (Камень/Бетон): «Дуб Светло-серый патина», «Дуб Английский натуральный», «Песчаник», «Тонированный бетон».
     - Линолеум Tarkett / Синтерос коллекций Simpli, Trend, Master: «Lord», «Vegas», «Vivid».
  2. В каталог добавлены оригинальные декоры Swiss Krono Mediator («Дуб Монталь», «Дуб Шератан», «Дуб Кальдерон») с ценой 1 190 ₽/м², толщиной 8 мм, замком Aqua Out и площадью упаковки 2.109 м², полностью совпадающие со скриншотом оригинала.
- **2026-11-02 (Синхронизация каталога со старым сайтом propol21.ru: Swiss Krono Lirio, Mediator, Royal SPC и правильные фото):**
  1. Выгружена и внедрена флагманская коллекция **Swiss Krono LIRIO** из оригинального каталога `propol21.ru`:
     - «Дуб Барбикан», «Дуб Нарвик», «Дуб Карлеон», «Дуб Хелльбрунн», «Дуб Майлен», «Дуб Руфус».
     - Точные параметры со старого сайта: 33 класс (AC5), толщина 10 мм, размер 1380х191х10 мм, 7 шт./пачка (1.845 м²), цена 1 290 ₽/м², водостойкий замок Aqua Out, акция «Укладка в подарок!».
  2. Устранены уличные фасады зданий и фото дверей в карточках подложек и плинтусов:
     - Для фирменной подложки Quick-Step «Тихий дом» 3 мм установлены студийные фотографии рулона и структуры мата (`quick-step-podlozhka-tihiy-dom-3mm-texture.jpg` и `-interior.jpg`).
     - Для Solid Premium 2 мм установлены фото пачки и листов гармошки (`podlozhka-solid-spc-2mm-texture.jpg` и `-interior.jpg`), бренд зафиксирован как Solid.
     - Для плинтуса Rico Leo 2.5 м установлены фото планки и кабель-канала (`plintus-rico-leo-dub-medovyj-texture.jpg` и `-interior.jpg`), бренд Rico Leo, цена за планку 2.5 м.
  3. Настроена естественная иерархия сортировки в [`CatalogSection.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/components/CatalogSection.tsx) и [`src/app/page.tsx`](file:///Users/andrew/PycharmProjects/propol21/src/app/page.tsx):
     - В табе «Все коллекции» напольные покрытия (Ламинат -> Кварц-винил -> Линолеум) всегда отображаются первыми вверху каталога, а подложки и плинтусы группируются в конце или под своим табом «Подложка и комплектующие».
  4. База данных SQLite (`dev.db`) и сид (`seed.ts`) расширены до 41 подлинного товара (Lirio, Mediator, Quick-Step Impressive, Castle Ultra, Muse, Royal Space, Royal Home, Royal Style, Tarkett).
  5. Сборка `npm run build` и `npx tsc --noEmit` успешно завершены без ошибок.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
