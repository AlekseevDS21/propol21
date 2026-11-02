"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Clock, MapPin, ShoppingBag, Award, Menu, X, ShieldCheck, Ruler } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface HeaderProps {
  onOpenMeasurement: () => void;
}

export default function Header({ onOpenMeasurement }: HeaderProps) {
  const { items, totalPacks, totalPrice, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#141413]/8">
      {/* Top Trust & Contact Bar */}
      <div className="bg-[#141413] text-[#FAF8F5] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#1E5E45] text-white font-medium text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Официальный партнёр Quick-Step с 2020 года
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-white/80">
              <MapPin className="w-3 h-3 text-[#C86D51]" />
              Чебоксары, ТСК «Чувашгосснаб», Складской пр-д 6, к. 36
            </span>
          </div>

          <div className="flex items-center gap-4 text-white/90">
            <div className="hidden sm:flex items-center gap-1 text-white/70">
              <Clock className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Пн–Пт 08:00–17:30, Сб 08:00–17:00, Вс 09:00–16:00</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+78352609160"
                className="font-medium hover:text-[#C86D51] transition-colors flex items-center gap-1"
              >
                <Phone className="w-3 h-3 text-[#C86D51]" />
                +7 (8352) 60-91-60
              </a>
              <span className="hidden lg:inline text-white/30">/</span>
              <a
                href="tel:+79022885815"
                className="hidden lg:inline font-medium hover:text-[#C86D51] transition-colors"
              >
                +7 (902) 288-58-15
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#141413] text-[#FAF8F5] flex items-center justify-center font-black text-xl shadow-sm group-hover:bg-[#C86D51] transition-colors">
            ПП
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-[#141413]">
                ПроПол<span className="text-[#C86D51]">21</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#EFE9DD] text-[#141413] font-semibold uppercase tracking-wider">
                Чебоксары
              </span>
            </div>
            <p className="text-[11px] text-[#6A675F] -mt-0.5 font-medium">
              Салон напольных покрытий «Линолеум. Ламинат. Дешево»
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#141413]/90">
          <Link href="#catalog" className="hover:text-[#C86D51] transition-colors">
            Каталог полов
          </Link>
          <Link href="#promos" className="hover:text-[#C86D51] transition-colors flex items-center gap-1 text-[#C86D51]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C86D51] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C86D51]"></span>
            </span>
            Акции
          </Link>
          <Link href="#calculator" className="hover:text-[#C86D51] transition-colors">
            Калькулятор
          </Link>
          <Link href="#quickstep-partner" className="hover:text-[#1E5E45] transition-colors flex items-center gap-1">
            <Award className="w-4 h-4 text-[#1E5E45]" />
            Quick-Step
          </Link>
          <Link href="#gallery" className="hover:text-[#C86D51] transition-colors">
            Работы
          </Link>
          <Link href="#reviews" className="hover:text-[#C86D51] transition-colors">
            Отзывы
          </Link>
          <Link href="#contacts" className="hover:text-[#C86D51] transition-colors">
            Контакты
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenMeasurement}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#EFE9DD] hover:bg-[#E2D9C8] text-[#141413] transition-colors"
          >
            <Ruler className="w-3.5 h-3.5 text-[#C86D51]" />
            <span>Вызвать замерщика</span>
          </button>

          {/* Cart Trigger */}
          <button
            onClick={openCart}
            className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white transition-colors shadow-sm group"
            title="Открыть смету / корзину"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[10px] text-white/70 leading-none">Смета заказа</span>
              <span className="text-xs font-bold leading-tight tabular-nums">
                {items.length === 0 ? "0 ₽" : formatPrice(totalPrice)}
              </span>
            </div>

            {items.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#C86D51] text-[11px] font-bold text-white border-2 border-white tabular-nums">
                {items.length}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#141413] hover:bg-black/5"
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#141413]/8 bg-[#FAF8F5] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-white border border-[#141413]/6 text-center"
            >
              Каталог полов
            </Link>
            <Link
              href="#promos"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-[#C86D51]/10 text-[#C86D51] border border-[#C86D51]/20 font-bold text-center"
            >
              Акции салона
            </Link>
            <Link
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-white border border-[#141413]/6 text-center"
            >
              Калькулятор
            </Link>
            <Link
              href="#quickstep-partner"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-[#1E5E45]/10 text-[#1E5E45] border border-[#1E5E45]/20 font-bold text-center"
            >
              О Quick-Step
            </Link>
            <Link
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-white border border-[#141413]/6 text-center"
            >
              Наши работы
            </Link>
            <Link
              href="#contacts"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-white border border-[#141413]/6 text-center"
            >
              Контакты
            </Link>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMeasurement();
              }}
              className="w-full py-2.5 px-4 rounded-xl font-bold bg-[#C86D51] text-white flex items-center justify-center gap-2 text-sm"
            >
              <Ruler className="w-4 h-4" />
              Вызвать замерщика с образцами
            </button>
            <a
              href="tel:+78352609160"
              className="w-full py-2.5 px-4 rounded-xl font-semibold bg-[#141413] text-white flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              Позвонить: +7 (8352) 60-91-60
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
