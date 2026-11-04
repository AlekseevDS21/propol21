"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  LayoutGrid,
  Calculator,
  ShoppingBag,
  PhoneCall,
  Ruler,
  Phone,
  Send,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  X,
  Sparkles,
  Gift,
  ArrowRight,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface MobileBottomNavProps {
  onOpenQuiz: () => void;
  onOpenMeasurement: () => void;
  onSelectCategory?: (filter: { category?: string; pattern?: string; onlyFreeInstall?: boolean }) => void;
}

export default function MobileBottomNav({
  onOpenQuiz,
  onOpenMeasurement,
  onSelectCategory,
}: MobileBottomNavProps) {
  const { items, totalSqm, openCart } = useCart();
  const [activeTab, setActiveTab] = useState<"home" | "catalog" | "calc" | "cart" | "contact">("home");
  const [isContactSheetOpen, setIsContactSheetOpen] = useState(false);
  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);
  const [isCalcSheetOpen, setIsCalcSheetOpen] = useState(false);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const catalogEl = document.getElementById("catalog");
      const catalogTop = catalogEl ? catalogEl.offsetTop - 120 : 600;

      if (scrollY < 200) {
        setActiveTab("home");
      } else if (scrollY >= catalogTop - 100 && scrollY < catalogTop + 1400) {
        setActiveTab("catalog");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHomeClick = () => {
    setActiveTab("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCatalogClick = () => {
    setActiveTab("catalog");
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsCategorySheetOpen(true);
    }
  };

  const handleCategorySelect = (filter: { category?: string; pattern?: string; onlyFreeInstall?: boolean }) => {
    setIsCategorySheetOpen(false);
    if (onSelectCategory) {
      onSelectCategory(filter);
    }
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCalcClick = () => {
    setActiveTab("calc");
    setIsCalcSheetOpen(true);
  };

  const handleCartClick = () => {
    openCart();
  };

  const handleContactClick = () => {
    setIsContactSheetOpen(true);
  };

  return (
    <>
      {/* Fixed Bottom Tab Bar */}
      <nav
        aria-label="Мобильная навигация"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#FAF8F5]/92 backdrop-blur-lg border-t border-[#141413]/10 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-1 px-3 shadow-[0_-6px_25px_rgba(20,20,19,0.08)] select-none transition-all"
      >
        <div className="flex items-center justify-around max-w-md mx-auto relative">
          {/* Tab 1: Главная */}
          <button
            type="button"
            onClick={handleHomeClick}
            className="flex-1 flex flex-col items-center justify-center py-1 relative text-[#141413] active:scale-95 transition-transform duration-150"
            aria-label="Главная"
          >
            <div className="relative p-1">
              <Home
                className={`w-5 h-5 transition-colors ${
                  activeTab === "home" ? "text-[#C86D51]" : "text-[#141413]/70"
                }`}
              />
              {activeTab === "home" && (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#C86D51]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </div>
            <span
              className={`text-[10px] tracking-tight font-medium mt-0.5 transition-colors ${
                activeTab === "home" ? "font-bold text-[#C86D51]" : "text-[#141413]/70"
              }`}
            >
              Главная
            </span>
          </button>

          {/* Tab 2: Каталог */}
          <button
            type="button"
            onClick={handleCatalogClick}
            className="flex-1 flex flex-col items-center justify-center py-1 relative text-[#141413] active:scale-95 transition-transform duration-150"
            aria-label="Каталог"
          >
            <div className="relative p-1">
              <LayoutGrid
                className={`w-5 h-5 transition-colors ${
                  activeTab === "catalog" ? "text-[#C86D51]" : "text-[#141413]/70"
                }`}
              />
              {activeTab === "catalog" && (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#C86D51]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </div>
            <span
              className={`text-[10px] tracking-tight font-medium mt-0.5 transition-colors ${
                activeTab === "catalog" ? "font-bold text-[#C86D51]" : "text-[#141413]/70"
              }`}
            >
              Каталог
            </span>
          </button>

          {/* Tab 3: Расчёт м² (Center Highlighted Tab) */}
          <button
            type="button"
            onClick={handleCalcClick}
            className="flex-1 flex flex-col items-center justify-center -mt-3.5 relative active:scale-95 transition-transform duration-150 group"
            aria-label="Расчёт площади и квиз подбора"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#C86D51] to-[#D97E63] text-white flex items-center justify-center shadow-md shadow-[#C86D51]/35 ring-4 ring-[#FAF8F5]">
              <Calculator className="w-6 h-6 transform group-hover:rotate-6 transition-transform" />
            </div>
            <span className="text-[10px] tracking-tight font-bold text-[#C86D51] mt-0.5 whitespace-nowrap">
              Расчёт м²
            </span>
          </button>

          {/* Tab 4: Смета / Корзина */}
          <button
            type="button"
            onClick={handleCartClick}
            className="flex-1 flex flex-col items-center justify-center py-1 relative text-[#141413] active:scale-95 transition-transform duration-150"
            aria-label="Смета заказа"
          >
            <div className="relative p-1">
              <ShoppingBag className="w-5 h-5 text-[#141413]/70" />
              <AnimatePresence>
                {items.length > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    className="absolute -top-1 -right-2 px-1.5 min-w-[18px] h-[18px] rounded-full bg-[#C86D51] text-white text-[10px] font-black flex items-center justify-center border-2 border-[#FAF8F5] tabular-nums shadow-xs"
                  >
                    {items.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <span className="text-[10px] tracking-tight font-medium text-[#141413]/70 mt-0.5">
              {totalSqm > 0 ? `${totalSqm.toFixed(1)} м²` : "Смета"}
            </span>
          </button>

          {/* Tab 5: Замер / Связь */}
          <button
            type="button"
            onClick={handleContactClick}
            className="flex-1 flex flex-col items-center justify-center py-1 relative text-[#141413] active:scale-95 transition-transform duration-150"
            aria-label="Замер и связь"
          >
            <div className="relative p-1">
              <PhoneCall className="w-5 h-5 text-[#141413]/70" />
            </div>
            <span className="text-[10px] tracking-tight font-medium text-[#141413]/70 mt-0.5">
              Связь
            </span>
          </button>
        </div>
      </nav>

      {/* 1. Vaul-style Contact & Measurer Bottom Sheet */}
      <AnimatePresence>
        {isContactSheetOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactSheetOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Sheet Container */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="relative w-full max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-t-3xl border-t border-[#141413]/10 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl z-10 flex flex-col"
            >
              {/* Drag Handle */}
              <div className="w-12 h-1.5 bg-[#141413]/20 rounded-full mx-auto mb-3" />

              <div className="flex items-center justify-between pb-3 border-b border-[#141413]/8">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center shadow-xs">
                    <Ruler className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#141413] leading-tight">
                      Салон «ПроПол21»
                    </h3>
                    <p className="text-xs text-[#1E5E45] font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E5E45] animate-pulse" />
                      Чебоксары • Выезд с образцами
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsContactSheetOpen(false)}
                  className="p-2 rounded-xl text-[#6A675F] hover:bg-black/5"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Action 1: Free Expert Measurement */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsContactSheetOpen(false);
                    onOpenMeasurement();
                  }}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#C86D51] to-[#B4583D] text-white flex items-center justify-between shadow-md active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <Ruler className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-black flex items-center gap-1.5">
                        <span>Вызвать замерщика бесплатно</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white text-[#C86D51] font-bold">
                          0 ₽
                        </span>
                      </div>
                      <div className="text-xs text-white/80 leading-snug">
                        Привезет образцы ламината и кварц-винила на ваш объект
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0 opacity-80" />
                </button>
              </div>

              {/* Action 2: Direct Phone Call */}
              <div className="mt-2.5">
                <a
                  href="tel:+78352609160"
                  className="w-full p-3.5 rounded-2xl bg-white border border-[#141413]/10 text-[#141413] flex items-center justify-between shadow-2xs active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EFE9DD] text-[#141413] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#C86D51]" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-[#6A675F]">Прямой звонок в салон</div>
                      <div className="text-sm font-black tabular-nums text-[#141413]">
                        +7 (8352) 60-91-60
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1E5E45] bg-[#1E5E45]/10 px-2 py-1 rounded-lg">
                    Позвонить
                  </span>
                </a>
              </div>

              {/* Action 3: Quick Messengers (Telegram & WhatsApp) */}
              <div className="grid grid-cols-2 gap-2 mt-2.5">
                <a
                  href="https://t.me/propol21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white border border-[#141413]/10 text-[#141413] flex items-center gap-2.5 shadow-2xs active:scale-95 transition-transform"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#229ED9]/15 text-[#229ED9] flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-[11px] text-[#6A675F] leading-none">Чат</div>
                    <div className="text-xs font-bold text-[#141413]">Telegram</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/79022885815?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D1%80%D0%BE%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%BD%D0%B0%D0%BF%D0%BE%D0%BB%D1%8C%D0%BD%D1%8B%D0%BC%20%D0%BF%D0%BE%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F%D0%BC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white border border-[#141413]/10 text-[#141413] flex items-center gap-2.5 shadow-2xs active:scale-95 transition-transform"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-[11px] text-[#6A675F] leading-none">Чат</div>
                    <div className="text-xs font-bold text-[#141413]">WhatsApp</div>
                  </div>
                </a>
              </div>

              {/* Action 4: Salon Address & Working Hours */}
              <div className="mt-3.5 p-3.5 rounded-2xl bg-[#EFE9DD]/50 border border-[#141413]/8 space-y-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-bold text-[#141413]">ТСК «Чувашгосснаб», Чебоксары</div>
                    <div className="text-[#6A675F]">Складской проезд, 6, корп. 36, оф. 36/2</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-[11px] text-[#6A675F]">
                  <Clock className="w-3.5 h-3.5 text-[#1E5E45] shrink-0" />
                  <span>Пн–Пт 8:00–17:30 • Сб 8:00–17:00 • Вс 9:00–16:00</span>
                </div>

                <a
                  href="https://yandex.ru/maps/?rtext=~56.118944,47.288647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C86D51] hover:underline pt-1"
                >
                  <span>Построить маршрут на Яндекс.Картах</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Calculator & 50 м² Free Installation Sheet */}
      <AnimatePresence>
        {isCalcSheetOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCalcSheetOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Sheet Container */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="relative w-full max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-t-3xl border-t border-[#141413]/10 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl z-10 flex flex-col"
            >
              {/* Drag Handle */}
              <div className="w-12 h-1.5 bg-[#141413]/20 rounded-full mx-auto mb-3" />

              <div className="flex items-center justify-between pb-3 border-b border-[#141413]/8">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#C86D51] to-[#D97E63] text-white flex items-center justify-center shadow-xs">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#141413] leading-tight">
                      Расчёт м² и подбор полов
                    </h3>
                    <p className="text-xs text-[#6A675F]">
                      Калькулятор раскроя и акция «Укладка 0 ₽»
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCalcSheetOpen(false)}
                  className="p-2 rounded-xl text-[#6A675F] hover:bg-black/5"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free install progress callout */}
              <div className="mt-4 p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                    <Gift className="w-4 h-4 text-[#C86D51]" />
                    <span>Акция «Укладка в подарок»</span>
                  </div>
                  <span className="text-[11px] font-bold text-[#1E5E45] bg-[#1E5E45]/10 px-2 py-0.5 rounded-full">
                    Порог 50 м²
                  </span>
                </div>
                <p className="text-xs text-[#6A675F] leading-relaxed mb-3">
                  При покупке от 50 м² ламината или кварц-винила SPC наши мастера бесплатно выполнят монтаж.
                  Экономия от <strong className="text-[#141413]">15 000 ₽</strong>!
                </p>

                {/* 2 Fast options */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCalcSheetOpen(false);
                      onOpenQuiz();
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-[#C86D51] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Пройти экспресс-квиз подбора (2 мин)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsCalcSheetOpen(false);
                      const catalogEl = document.getElementById("catalog");
                      if (catalogEl) {
                        catalogEl.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#141413]/12 text-[#141413] font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Layers className="w-4 h-4 text-[#C86D51]" />
                    <span>Выбрать декор в каталоге и посчитать</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
