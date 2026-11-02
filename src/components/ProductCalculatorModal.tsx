"use client";

import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  CheckCircle2,
  Gift,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Layers,
  Ruler,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useToast } from "./ui/Toast";

interface ProductCalculatorModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductCalculatorModal({
  product,
  isOpen,
  onClose,
}: ProductCalculatorModalProps) {
  const { addItem } = useCart();
  const { success } = useToast();

  const [activeImageTab, setActiveImageTab] = useState<"texture" | "interior">("texture");
  const [calcMode, setCalcMode] = useState<"area" | "dimensions">("area");
  const [areaInput, setAreaInput] = useState<number>(35);
  const [lengthInput, setLengthInput] = useState<number>(6);
  const [widthInput, setWidthInput] = useState<number>(4);
  const [reservePercent, setReservePercent] = useState<number>(5);

  if (!isOpen || !product) return null;

  const packSize = Number(product.packSqm) || 1;
  const baseArea = calcMode === "area" ? areaInput : +(lengthInput * widthInput).toFixed(2);
  const areaWithReserve = +(baseArea * (1 + reservePercent / 100)).toFixed(2);
  const packsCount = Math.max(1, Math.ceil(areaWithReserve / packSize));
  const finalDeliveredSqm = +(packsCount * packSize).toFixed(2);
  const finalTotalCost = Math.round(finalDeliveredSqm * Number(product.pricePerSqm));

  // 50m² promotion threshold check
  const isEligibleForFreeInstall = Boolean(product.isEligibleForFreeInstall);
  const isFreeInstallUnlocked = isEligibleForFreeInstall && finalDeliveredSqm >= 50;
  const sqmNeeded = Math.max(0, +(50 - finalDeliveredSqm).toFixed(1));
  const progressPercent = Math.min(100, Math.round((finalDeliveredSqm / 50) * 100));

  const handleAddToCart = () => {
    addItem(product, baseArea, reservePercent);
    success(
      "Товар добавлен в смету!",
      `${product.title}: ${packsCount} уп. (${finalDeliveredSqm} м²) на сумму ${formatPrice(finalTotalCost)}`
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ type: "spring", duration: 0.3, bounce: 0.15 }}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#EFE9DD] text-[#141413]">
                Арт. {product.sku}
              </span>
              {product.brand?.name && (
                <span className="text-xs font-semibold text-[#6A675F]">
                  Бренд: {product.brand.name}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-black text-[#141413] mt-0.5 line-clamp-1">
              {product.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Visual Switcher & Specs */}
          <div className="lg:col-span-5 space-y-4">
            {/* Visual Box with Emil Kowalski tab toggle */}
            <div className="relative rounded-2xl overflow-hidden border border-[#141413]/10 bg-[#FAF8F5] aspect-square">
              <img
                src={activeImageTab === "texture" ? product.textureImage : product.interiorImage}
                alt={product.title}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* View Switcher Overlay Tabs */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center p-1 rounded-xl bg-black/60 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setActiveImageTab("texture")}
                  className={`flex-1 py-1 px-2 rounded-lg text-[11px] font-bold transition-all ${
                    activeImageTab === "texture"
                      ? "bg-white text-[#141413] shadow-xs"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  🔍 Текстура плашки
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageTab("interior")}
                  className={`flex-1 py-1 px-2 rounded-lg text-[11px] font-bold transition-all ${
                    activeImageTab === "interior"
                      ? "bg-white text-[#141413] shadow-xs"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  🏡 В интерьере
                </button>
              </div>
            </div>

            {/* Specifications summary */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/6 text-xs space-y-2">
              <div className="font-bold text-[#141413] text-[13px] border-b border-[#141413]/8 pb-1">
                Характеристики покрытия
              </div>
              <div className="grid grid-cols-2 gap-y-1.5 text-[#6A675F]">
                <div>Класс износостойкости:</div>
                <div className="font-semibold text-[#141413] text-right">{product.wearClass || "—"}</div>

                <div>Толщина:</div>
                <div className="font-semibold text-[#141413] text-right">
                  {product.thicknessMm ? `${product.thicknessMm} мм` : "—"}
                </div>

                <div>Водостойкость:</div>
                <div className="font-semibold text-[#1E5E45] text-right">
                  {product.waterResistance || "Влагостойкий"}
                </div>

                <div>Фаска:</div>
                <div className="font-semibold text-[#141413] text-right">{product.bevel || "—"}</div>

                <div>Замок:</div>
                <div className="font-semibold text-[#141413] text-right">{product.lockType || "—"}</div>

                <div>В упаковке:</div>
                <div className="font-semibold text-[#141413] text-right tabular-nums">
                  {product.packSqm} м²
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Smart Calculator & Free Installation Bar */}
          <div className="lg:col-span-7 space-y-5">
            {/* Price Box */}
            <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-[#141413] tabular-nums">
                  {formatPrice(product.pricePerSqm)}
                </span>
                <span className="text-xs text-[#6A675F] ml-1">/ м²</span>
              </div>
              {product.oldPricePerSqm && (
                <div className="text-sm text-[#6A675F] line-through tabular-nums">
                  {formatPrice(product.oldPricePerSqm)} / м²
                </div>
              )}
            </div>

            {/* Mode Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-[#141413]">Способ ввода площади:</label>
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#FAF8F5] border border-[#141413]/8">
                  <button
                    type="button"
                    onClick={() => setCalcMode("area")}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                      calcMode === "area"
                        ? "bg-white text-[#141413] shadow-xs"
                        : "text-[#6A675F] hover:text-[#141413]"
                    }`}
                  >
                    Точная площадь (м²)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcMode("dimensions")}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                      calcMode === "dimensions"
                        ? "bg-white text-[#141413] shadow-xs"
                        : "text-[#6A675F] hover:text-[#141413]"
                    }`}
                  >
                    Длина × Ширина (м)
                  </button>
                </div>
              </div>

              {calcMode === "area" ? (
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={areaInput}
                    onChange={(e) => setAreaInput(Math.max(1, Number(e.target.value)))}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 font-bold text-lg text-[#141413] tabular-nums focus:border-[#C86D51] focus:outline-none"
                  />
                  <div className="flex gap-1.5 shrink-0">
                    {[20, 35, 52, 75].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAreaInput(preset)}
                        className={`px-2.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                          areaInput === preset
                            ? "bg-[#141413] text-white border-[#141413]"
                            : "bg-white text-[#141413] border-[#141413]/10 hover:border-[#141413]/25"
                        }`}
                      >
                        {preset} м²
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-[#6A675F] font-medium">Длина (м):</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      step={0.1}
                      value={lengthInput}
                      onChange={(e) => setLengthInput(Math.max(0.5, Number(e.target.value)))}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#141413]/15 font-bold text-base text-[#141413] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[#6A675F] font-medium">Ширина (м):</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      step={0.1}
                      value={widthInput}
                      onChange={(e) => setWidthInput(Math.max(0.5, Number(e.target.value)))}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#141413]/15 font-bold text-base text-[#141413] tabular-nums"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Reserve percentage toggle */}
            <div>
              <label className="block text-xs font-bold text-[#141413] mb-1.5">
                Запас на подрезку:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setReservePercent(5)}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-left transition-all ${
                    reservePercent === 5
                      ? "bg-[#C86D51]/10 border-[#C86D51] text-[#141413]"
                      : "bg-white border-[#141413]/10 text-[#6A675F] hover:border-[#141413]/25"
                  }`}
                >
                  +5% Прямая укладка
                  <div className="text-[10px] font-normal text-[#6A675F]">Классическая доска</div>
                </button>

                <button
                  type="button"
                  onClick={() => setReservePercent(10)}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-left transition-all ${
                    reservePercent === 10
                      ? "bg-[#C86D51]/10 border-[#C86D51] text-[#141413]"
                      : "bg-white border-[#141413]/10 text-[#6A675F] hover:border-[#141413]/25"
                  }`}
                >
                  +10% Диагональ / Ёлочка
                  <div className="text-[10px] font-normal text-[#6A675F]">
                    Английская ёлка или ромб
                  </div>
                </button>
              </div>
            </div>

            {/* Live Calculation Results (tabular-nums) */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 space-y-2">
              <div className="flex justify-between text-xs text-[#6A675F]">
                <span>Площадь комнат:</span>
                <span className="font-semibold text-[#141413] tabular-nums">{baseArea} м²</span>
              </div>
              <div className="flex justify-between text-xs text-[#6A675F]">
                <span>С запасом (+{reservePercent}%):</span>
                <span className="font-semibold text-[#141413] tabular-nums">
                  {areaWithReserve} м²
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#6A675F]">
                <span>Необходимо упаковок ({packSize} м²/уп.):</span>
                <span className="font-bold text-[#141413] tabular-nums">
                  {packsCount} упаковок ({finalDeliveredSqm} м²)
                </span>
              </div>
              <div className="border-t border-[#141413]/8 pt-2 flex justify-between items-baseline">
                <span className="font-bold text-sm text-[#141413]">Итоговая стоимость:</span>
                <span className="text-xl font-black text-[#C86D51] tabular-nums">
                  {formatPrice(finalTotalCost)}
                </span>
              </div>
            </div>

            {/* Dynamic Promo Progress Bar (Emil Kowalski style) */}
            {isEligibleForFreeInstall && (
              <div className="p-4 rounded-2xl bg-white border border-[#141413]/10 shadow-xs space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-[#141413]">
                    <Gift className="w-4 h-4 text-[#C86D51]" />
                    Акция «Укладка в подарок»:
                  </span>
                  <span className="text-[#C86D51] tabular-nums">
                    {finalDeliveredSqm} / 50 м²
                  </span>
                </div>

                {/* Progress bar line */}
                <div className="w-full h-2.5 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#141413]/8">
                  <motion.div
                    className={`h-full ${
                      isFreeInstallUnlocked ? "bg-[#1E5E45]" : "bg-[#C86D51]"
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                </div>

                {isFreeInstallUnlocked ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-2.5 rounded-xl bg-[#EBF5F0] border border-[#1E5E45]/20 text-[#1E5E45] text-xs font-bold flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      🎉 Укладка в подарок активирована! Вы экономите от 15 000 ₽ на работе мастеров.
                    </span>
                  </motion.div>
                ) : (
                  <p className="text-[11px] text-[#6A675F] leading-tight">
                    Добавьте ещё <strong>{sqmNeeded} м²</strong>, чтобы получить профессиональную{" "}
                    <strong className="text-[#C86D51]">УКЛАДКУ В ПОДАРОК</strong> (экономия от 300
                    ₽/м²)!
                  </p>
                )}
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full py-4 px-6 rounded-2xl font-black bg-[#C86D51] hover:bg-[#B4583D] text-white flex items-center justify-center gap-3 text-base shadow-lg hover:shadow-xl transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>
                Добавить в смету • {packsCount} уп. ({formatPrice(finalTotalCost)})
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
