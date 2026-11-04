"use client";

import React from "react";
import Link from "next/link";
import { Phone, ShoppingBag, Award, Ruler } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface HeaderProps {
  onOpenMeasurement: () => void;
}

export default function Header({ onOpenMeasurement }: HeaderProps) {
  const { items, totalPrice, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#141413]/8">
      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Official Brand Logo & Mobile Trust Subtitle */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="flex flex-col">
            <img
              src="/images/logo.png"
              alt="ПроПол21 — Салон напольных покрытий"
              className="h-8 sm:h-11 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
            <span className="text-[9px] text-[#1E5E45] font-bold tracking-tight block md:hidden -mt-0.5">
              Оф. партнёр Quick-Step • Чебоксары
            </span>
          </div>
        </Link>

        {/* Desktop Links (>= lg) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#141413]/90">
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

        {/* Mobile View Right Actions (< md): Status dot + Direct 1-tap Phone */}
        <div className="flex md:hidden items-center gap-2">
          {/* Status Dot: Открыто */}
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#1E5E45]/10 text-[#1E5E45] text-[10px] font-bold shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1E5E45] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1E5E45]"></span>
            </span>
            <span>Открыто • Складской, 6</span>
          </div>

          {/* Direct 1-tap Call Button */}
          <a
            href="tel:+78352609160"
            className="w-8 h-8 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white flex items-center justify-center shadow-xs active:scale-95 transition-transform shrink-0"
            title="Позвонить в салон: +7 (8352) 60-91-60"
            aria-label="Позвонить в салон"
          >
            <Phone className="w-3.5 h-3.5 text-white" />
          </a>
        </div>

        {/* Desktop Actions (>= md) */}
        <div className="hidden md:flex items-center gap-2 sm:gap-3">
          {/* Quick Phone Call */}
          <a
            href="tel:+78352609160"
            className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-[#141413] hover:text-[#C86D51] hover:bg-black/5 transition-colors"
            title="Позвонить в салон: +7 (8352) 60-91-60"
          >
            <div className="w-7 h-7 rounded-lg bg-[#EFE9DD] flex items-center justify-center text-[#C86D51]">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-[#6A675F] block leading-none font-normal">Чебоксары</span>
              <span className="tabular-nums font-bold leading-tight">+7 (8352) 60-91-60</span>
            </div>
          </a>

          <button
            onClick={onOpenMeasurement}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#EFE9DD] hover:bg-[#E2D9C8] text-[#141413] transition-colors shadow-2xs"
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
            <div className="flex flex-col text-left">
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
        </div>
      </div>
    </header>
  );
}
