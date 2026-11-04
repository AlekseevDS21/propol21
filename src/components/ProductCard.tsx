"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Gift,
  Check,
  Layers,
  Calculator,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: any;
  onOpenCalculator: (product: any) => void;
}

export default function ProductCard({ product, onOpenCalculator }: ProductCardProps) {
  const [viewMode, setViewMode] = useState<"texture" | "interior">("texture");
  const { items, addItem } = useCart();

  const isAlreadyInCart = items.some((i) => i.id === product.id);
  const isLinoleum =
    product.category?.slug === "linoleum" ||
    (product.title && product.title.toLowerCase().includes("линолеум"));

  // Parse comma-separated badges
  const badgesList = product.badges
    ? product.badges.split(",").map((b: string) => b.trim())
    : [];

  return (
    <div className="group relative rounded-2xl bg-white border border-[#141413]/8 overflow-hidden hover:border-[#141413]/20 hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Top Media Area with Loupe & Room Switcher */}
      <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
        {/* Images with cross-fade */}
        <img
          src={product.textureImage || "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg"}
          alt={`${product.title} текстура вблизи`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg";
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            viewMode === "texture" ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
        <img
          src={product.interiorImage || "/images/gallery/work_laminate_living.jpg"}
          alt={`${product.title} в интерьере`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/gallery/work_laminate_living.jpg";
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            viewMode === "interior" ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5 pointer-events-none z-10">
          {product.brand?.slug === "quick-step" && product.brand?.isOfficialPartner && (
            <span className="px-2 py-0.5 rounded-md bg-[#1E5E45] text-white text-[10px] font-bold tracking-wide shadow-xs flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Quick-Step партнёр
            </span>
          )}

          {product.brand?.slug === "royal" && (
            <span className="px-2 py-0.5 rounded-md bg-[#141413] text-white text-[10px] font-bold tracking-wide shadow-xs flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Royal SPC
            </span>
          )}

          {product.isEligibleForFreeInstall && (
            <span className="px-2 py-0.5 rounded-md bg-[#C86D51] text-white text-[10px] font-bold tracking-wide shadow-xs flex items-center gap-1">
              <Gift className="w-3 h-3" />
              Укладка в подарок
            </span>
          )}

          {isLinoleum && (
            <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-bold tracking-wide shadow-xs">
              🚚 Доставка 500 ₽
            </span>
          )}

          {badgesList.includes("Хит") && (
            <span className="px-2 py-0.5 rounded-md bg-[#141413] text-[#EFE9DD] text-[10px] font-bold">
              Хит продаж
            </span>
          )}
        </div>

        {/* Emil Kowalski Signature: Quick Texture / Interior Switcher Button */}
        <div className="absolute bottom-2.5 right-2.5 z-10">
          <div className="flex items-center p-0.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold">
            <button
              type="button"
              onClick={() => setViewMode("texture")}
              className={`px-2 py-1 rounded-md transition-all ${
                viewMode === "texture"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
              title="Показать текстуру плашки вблизи"
            >
              {product.category?.slug === "accessories" ? "Материал" : "Плашка"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("interior")}
              className={`px-2 py-1 rounded-md transition-all ${
                viewMode === "interior"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
              title="Показать покрытие в интерьере"
            >
              Интерьер
            </button>
          </div>
        </div>

        {/* In-Stock Indicator */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#1E5E45]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E5E45]" />В наличии на складе
          </span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Brand & Sku */}
          <div className="flex items-center justify-between text-xs text-[#6A675F] mb-1">
            <span className="font-semibold text-[#141413]">{product.brand?.name}</span>
            <span className="font-mono text-[11px]">Арт. {product.sku}</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onOpenCalculator(product)}
            className="font-bold text-sm sm:text-base text-[#141413] hover:text-[#C86D51] transition-colors cursor-pointer line-clamp-2"
          >
            {product.title}
          </h3>

          {/* Feature Specs Pills */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {product.wearClass && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#FAF8F5] text-[#141413] font-medium border border-[#141413]/6">
                {product.wearClass} класс
              </span>
            )}
            {product.thicknessMm && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#FAF8F5] text-[#141413] font-medium border border-[#141413]/6">
                {product.thicknessMm} мм
              </span>
            )}
            {product.waterResistance && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#EBF5F0] text-[#1E5E45] font-semibold border border-[#1E5E45]/15">
                {product.waterResistance}
              </span>
            )}
            {product.pattern && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#FAF8F5] text-[#6A675F] font-medium border border-[#141413]/6">
                {product.pattern}
              </span>
            )}
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div className="pt-3 border-t border-[#141413]/6">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="text-lg sm:text-xl font-black text-[#141413] tabular-nums">
                {formatPrice(product.pricePerSqm)}
                {product.category?.slug === "accessories" && product.slug?.includes("plintus") ? (
                  <span className="text-xs font-normal text-[#6A675F] ml-1">/ шт. (2.5 м)</span>
                ) : (
                  <span className="text-xs font-normal text-[#6A675F] ml-1">/ м²</span>
                )}
              </div>
              {product.oldPricePerSqm && (
                <div className="text-xs text-[#6A675F] line-through tabular-nums">
                  {formatPrice(product.oldPricePerSqm)}{" "}
                  {product.category?.slug === "accessories" && product.slug?.includes("plintus")
                    ? "/ шт."
                    : "/ м²"}
                </div>
              )}
            </div>

            <div className="text-[11px] text-[#6A675F] text-right">
              {isLinoleum ? (
                <span className="text-blue-700 font-bold">
                  Рулоны: {product.rollWidths || "2.5–4.0 м"}
                </span>
              ) : product.category?.slug === "accessories" ? (
                product.slug?.includes("plintus")
                  ? "Планка 2.5 м"
                  : `${product.packSqm} м² в упаковке`
              ) : (
                `${product.packSqm} м² в пачке`
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenCalculator(product)}
              className="py-2.5 px-3 rounded-xl text-xs font-bold bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>Калькулятор</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenCalculator(product)}
              className="py-2.5 px-3 rounded-xl text-xs font-bold bg-[#141413] hover:bg-[#C86D51] text-white flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              {isAlreadyInCart ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>В смете</span>
                </>
              ) : (
                <>
                  <Layers className="w-3.5 h-3.5" />
                  <span>Рассчитать</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
