"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Ruler,
  Gift,
  ArrowRight,
  CheckCircle2,
  Layers,
  ChevronDown,
} from "lucide-react";

interface HeroProps {
  onOpenQuiz: () => void;
  onOpenMeasurement: () => void;
}

export default function Hero({ onOpenQuiz, onOpenMeasurement }: HeroProps) {
  const scrollToCatalog = () => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden pt-3 pb-8 md:pt-8 md:pb-16 bg-[#FAF8F5]">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#C86D51]/5 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20" />
      <div className="absolute bottom-0 left-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-[#1E5E45]/5 rounded-full blur-3xl pointer-events-none -ml-40 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* ========================================================= */}
        {/* MOBILE VIEW (< md): HIGH-CONVERTING ABOVE-THE-FOLD CARD */}
        {/* ========================================================= */}
        <div className="md:hidden">
          {/* Quick Partner Trust Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#141413]/10 shadow-2xs mb-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-[#1E5E45]" />
            <span className="text-[11px] font-semibold text-[#141413]">
              Официальный продавец <strong className="text-[#1E5E45]">Quick-Step</strong> в РФ с 2020 г.
            </span>
          </div>

          {/* High-Contrast Mobile Headline */}
          <h1 className="text-2xl sm:text-3xl font-black text-[#141413] tracking-tight leading-[1.18] mb-2">
            Ламинат, кварц-винил и линолеум в Чебоксарах{" "}
            <span className="text-[#C86D51]">по низким ценам.</span>
          </h1>

          <p className="text-xs text-[#6A675F] leading-snug mb-3">
            Прямые поставки от заводов. Бесплатный выезд на замер с образцами и заводская гарантия до 25 лет.
          </p>

          {/* 2-Column Mobile Promo Badges Grid (First Screen Clarity) */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {/* Promo 1: Укладка в подарок */}
            <div className="p-2.5 rounded-2xl bg-white border border-[#C86D51]/25 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="w-7 h-7 rounded-lg bg-[#C86D51]/10 text-[#C86D51] flex items-center justify-center">
                    <Gift className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#C86D51] text-white tabular-nums">
                    Экономия 15 000 ₽+
                  </span>
                </div>
                <div className="text-xs font-black text-[#141413] leading-tight mt-1">
                  Укладка в подарок
                </div>
                <p className="text-[10px] text-[#6A675F] mt-0.5 leading-tight">
                  При заказе от 50 м² ламината и кварц-винила
                </p>
              </div>
            </div>

            {/* Promo 2: Доставка 500 ₽ */}
            <div className="p-2.5 rounded-2xl bg-white border border-[#1E5E45]/25 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="w-7 h-7 rounded-lg bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#1E5E45] text-white">
                    Тариф 500 ₽
                  </span>
                </div>
                <div className="text-xs font-black text-[#141413] leading-tight mt-1">
                  Доставка линолеума
                </div>
                <p className="text-[10px] text-[#6A675F] mt-0.5 leading-tight">
                  По всей Чувашии (Канаш, Алатырь, Батырево)
                </p>
              </div>
            </div>
          </div>

          {/* 2 Prominent Mobile Thumb-Friendly CTA Buttons */}
          <div className="flex flex-col gap-2">
            {/* Primary CTA */}
            <button
              type="button"
              onClick={scrollToCatalog}
              className="w-full py-3.5 px-4 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-[#C86D51]/25 active:scale-[0.98] transition-transform"
            >
              <Layers className="w-4 h-4" />
              <span>Перейти в каталог</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={onOpenMeasurement}
              className="w-full py-3 px-4 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#141413] border border-[#141413]/15 font-bold text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-2xs"
            >
              <Ruler className="w-4 h-4 text-[#C86D51]" />
              <span>Бесплатный замер с образцами</span>
            </button>
          </div>

          {/* Micro Trust Indicators Bar */}
          <div className="flex items-center justify-around text-[10px] text-[#6A675F] font-medium pt-2.5 px-1 border-t border-[#141413]/6 mt-3">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#1E5E45]" />
              Оплата при получении
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#1E5E45]" />
              Склад в Чебоксарах
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#1E5E45]" />
              Гарантия 25 лет
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* DESKTOP VIEW (>= md): FULL SHOWCASE & MEDIA */}
        {/* ========================================================= */}
        <div className="hidden md:block">
          {/* Top Partner Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#141413]/10 shadow-xs mb-6">
            <span className="flex h-2 w-2 rounded-full bg-[#1E5E45]" />
            <span className="text-xs font-semibold text-[#141413]">
              Официальный продавец <strong className="text-[#1E5E45]">Quick-Step</strong> в РФ с 2020 года
            </span>
            <span className="text-xs text-[#6A675F]">• ТСК «Чувашгосснаб», Чебоксары</span>
          </div>

          {/* Hero Grid */}
          <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headlines & CTA */}
            <div className="col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#141413] tracking-tight leading-[1.12]">
                Напольные покрытия в Чебоксарах{" "}
                <span className="text-[#C86D51] underline decoration-[#C86D51]/30 underline-offset-4">
                  по ценам производителя.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#6A675F] max-w-2xl leading-relaxed">
                Полное сопровождение пола — от бесплатного выезда на замер с реальными образцами
                до истечения 25-летней заводской гарантии! В наличии более 500 декоров ламината,
                кварц-винила SPC и линолеума на складе.
              </p>

              {/* Quick Benefits Bullet Points */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5E45] shrink-0" />
                  <span>Оплата только при получении</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5E45] shrink-0" />
                  <span>Прямые поставки без посредников</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5E45] shrink-0" />
                  <span>Собственная бригада мастеров</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="px-6 py-3.5 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-sm sm:text-base flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Подобрать пол за 2 минуты (квиз)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="#catalog"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#141413] border border-[#141413]/12 font-bold text-sm sm:text-base transition-colors flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-[#C86D51]" />
                  <span>Смотреть каталог</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Visual Feature Showcase */}
            <div className="col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#141413]/10 bg-white aspect-[16/11]">
                <img
                  src="/images/gallery/work_avenyu.jpg"
                  alt="Ламинат английская елка Quick-Step в интерьере Чебоксары"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay Badge 1: Quick-Step official */}
                <div className="absolute top-4 left-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#141413]/10 shadow-lg max-w-[210px]">
                  <div className="flex items-center gap-2 text-[#1E5E45] font-black text-xs uppercase tracking-wider mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    Quick-Step
                  </div>
                  <p className="text-[11px] text-[#141413] leading-tight font-medium">
                    Флагманская коллекция замкового покрытия с защитой HydroSeal 72ч
                  </p>
                </div>

                {/* Overlay Badge 2: Free installation trigger */}
                <div className="absolute bottom-4 right-4 p-3.5 rounded-xl bg-[#141413]/90 backdrop-blur-md border border-white/20 text-white shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C86D51] flex items-center justify-center shrink-0">
                    <Gift className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#EFE9DD]">Укладка в подарок</div>
                    <div className="text-[11px] text-white/80">При заказе от 50 м²</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Flagship Promotion Cards Row */}
          <div className="grid grid-cols-3 gap-4 mt-12" id="promos">
            {/* Promo 1: Free installation */}
            <div className="relative p-5 rounded-2xl bg-white border border-[#141413]/8 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#C86D51]/10 text-[#C86D51] flex items-center justify-center">
                  <Gift className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#C86D51] text-white">
                  Экономия от 15 000 ₽
                </span>
              </div>
              <h3 className="font-bold text-base text-[#141413] mb-1 group-hover:text-[#C86D51] transition-colors">
                Укладка в подарок при покупке пола
              </h3>
              <p className="text-xs text-[#6A675F] leading-relaxed mb-3">
                При заказе ламината или кварц-винила от 50 м² наши сертифицированные мастера
                выполнят укладку бесплатно. Экономия от 300 ₽/м²!
              </p>
              <div className="text-[11px] font-semibold text-[#141413] flex items-center gap-1">
                <span>Действует на регулярные коллекции</span>
              </div>
            </div>

            {/* Promo 2: Linoleum delivery 500 rub */}
            <div className="relative p-5 rounded-2xl bg-white border border-[#141413]/8 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#1E5E45] text-white">
                  Тариф 500 ₽
                </span>
              </div>
              <h3 className="font-bold text-base text-[#141413] mb-1 group-hover:text-[#1E5E45] transition-colors">
                Доставка линолеума по всей Чувашии
              </h3>
              <p className="text-xs text-[#6A675F] leading-relaxed mb-3">
                Бережно привезём линолеум в любой район Чувашской Республики (Канаш, Алатырь, Шумерля, Батырево, Цивильск и др.) всего за 500 ₽.
              </p>
              <div className="text-[11px] font-semibold text-[#141413] flex items-center gap-1">
                <span>Ширины рулонов от 1.5 до 4 метров</span>
              </div>
            </div>

            {/* Promo 3: Free expert measurement */}
            <div className="relative p-5 rounded-2xl bg-white border border-[#141413]/8 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#141413]/10 text-[#141413] flex items-center justify-center">
                  <Ruler className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#141413] text-white">
                  0 ₽ по Чебоксарам
                </span>
              </div>
              <h3 className="font-bold text-base text-[#141413] mb-1 group-hover:text-[#C86D51] transition-colors">
                Бесплатный замер с образцами
              </h3>
              <p className="text-xs text-[#6A675F] leading-relaxed mb-3">
                Мастер приедет на ваш объект с каталогами и веерами плашек, проверит стяжку на перепады,
                измерит геометрию и рассчитает раскрой с минимальным остатком.
              </p>
              <button
                type="button"
                onClick={onOpenMeasurement}
                className="text-xs font-bold text-[#C86D51] hover:underline flex items-center gap-1"
              >
                Записаться на замер →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
