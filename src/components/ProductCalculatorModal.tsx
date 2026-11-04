"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  Plus,
  Minus,
  CheckCircle2,
  Gift,
  ShieldCheck,
  ShoppingBag,
  Layers,
  Ruler,
  Info,
  Sparkles,
  Printer,
  ChevronRight,
  Flame,
  Truck,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, DEFAULT_ROOM_PRESETS } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useToast } from "./ui/Toast";
import PrintableEstimateModal from "./PrintableEstimateModal";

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
  const {
    addItem,
    addAccessoriesKit,
    eligibleSqm: currentCartEligible,
    items,
    rooms,
    roomSummaries,
    totalPrice: cartTotalPrice,
    totalSqm: cartTotalSqm,
    isFreeInstallationUnlocked: currentCartUnlocked,
    installationSavings: currentCartSavings,
    hasLinoleum: cartHasLinoleum,
  } = useCart();
  const { success } = useToast();

  const [activeImageTab, setActiveImageTab] = useState<"texture" | "interior">("texture");
  const [selectedRoom, setSelectedRoom] = useState<string>("Гостиная");
  const [customRoom, setCustomRoom] = useState<string>("");
  const [isCustomRoom, setIsCustomRoom] = useState<boolean>(false);

  // Laminate/SPC mode
  const [calcMode, setCalcMode] = useState<"area" | "dimensions">("area");
  const [areaInput, setAreaInput] = useState<number>(35);
  const [lengthInput, setLengthInput] = useState<number>(6.0);
  const [widthInput, setWidthInput] = useState<number>(4.0);
  const [reservePercent, setReservePercent] = useState<number>(5);

  // Linoleum specific mode
  const [linoleumWidth, setLinoleumWidth] = useState<number>(3.2);
  const [linoleumLength, setLinoleumLength] = useState<number>(4.5);
  const [selectedRollWidth, setSelectedRollWidth] = useState<number>(3.5);

  // Accessories Kit Options
  const [includeUnderlayment, setIncludeUnderlayment] = useState<boolean>(true);
  const [isUnderfloorHeating, setIsUnderfloorHeating] = useState<boolean>(false);
  const [includeSkirting, setIncludeSkirting] = useState<boolean>(true);
  const [includeThreshold, setIncludeThreshold] = useState<boolean>(true);

  // Printable modal state
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Available roll widths for Linoleum (e.g. [2.5, 3.0, 3.5, 4.0])
  const availableRollWidths: number[] = useMemo(() => {
    if (product?.rollWidths) {
      return product.rollWidths
        .split(",")
        .map((s: string) => parseFloat(s.trim()))
        .filter((n: number) => !isNaN(n));
    }
    return [2.5, 3.0, 3.5, 4.0];
  }, [product?.rollWidths]);

  // Recommended Linoleum Roll Width (smallest roll >= room width or room length for seamless layout)
  const recommendedRollWidth = useMemo(() => {
    const minDim = Math.min(linoleumWidth, linoleumLength);
    const sorted = [...availableRollWidths].sort((a, b) => a - b);
    const fit = sorted.find((w) => w >= minDim);
    return fit || sorted[sorted.length - 1];
  }, [linoleumWidth, linoleumLength, availableRollWidths]);

  if (!isOpen || !product) return null;

  const activeRoomName = isCustomRoom && customRoom.trim() ? customRoom.trim() : selectedRoom;

  // Check if product is Linoleum
  const isLinoleum =
    product.category?.slug === "linoleum" ||
    (product.title && product.title.toLowerCase().includes("линолеум"));

  // Linoleum Calculation
  const activeRollWidth = selectedRollWidth || recommendedRollWidth;
  // Linear meters is the longer dimension + 0.1m trimming margin
  const linoleumLinearMeters = +(Math.max(linoleumWidth, linoleumLength) + 0.1).toFixed(2);
  const linoleumExactSqm = +(activeRollWidth * linoleumLinearMeters).toFixed(2);
  const linoleumTotalCost = Math.round(linoleumExactSqm * Number(product.pricePerSqm));

  // Laminate/SPC Calculation
  const packSize = Number(product.packSqm) || 1;
  const baseArea = calcMode === "area" ? areaInput : +(lengthInput * widthInput).toFixed(2);
  const effectiveLength = calcMode === "dimensions" ? lengthInput : Math.sqrt(baseArea * 1.3);
  const effectiveWidth = calcMode === "dimensions" ? widthInput : baseArea / effectiveLength;
  const areaWithReserve = +(baseArea * (1 + reservePercent / 100)).toFixed(2);
  const packsCount = Math.max(1, Math.ceil(areaWithReserve / packSize));
  const finalDeliveredSqm = +(packsCount * packSize).toFixed(2);
  const finalTotalCost = Math.round(finalDeliveredSqm * Number(product.pricePerSqm));

  // Accessories calculations for this room
  const effectiveRoomArea = isLinoleum ? linoleumExactSqm : baseArea;
  const roomPerimeter = Math.max(
    6,
    +(2 * (effectiveLength + effectiveWidth) - 0.9).toFixed(1)
  );
  const skirtingPlanksCount = Math.max(1, Math.ceil(roomPerimeter / 2.4));
  const skirtingPricePerPlank = 195;
  const skirtingTotal = skirtingPlanksCount * skirtingPricePerPlank;

  const underlaymentRollsCount = Math.max(1, Math.ceil(effectiveRoomArea / 15.0));
  const underlaymentPricePerRoll = isUnderfloorHeating ? 4200 : 3900;
  const underlaymentTotal = underlaymentRollsCount * underlaymentPricePerRoll;

  const innerCornersCount = 4;
  const outerCornersCount = 2;
  const connectorsCount = Math.max(0, skirtingPlanksCount - 2);
  const endCapsCount = 2; // пара на дверь
  const fittingsTotal =
    innerCornersCount * 55 +
    outerCornersCount * 55 +
    connectorsCount * 45 +
    endCapsCount * 35;

  const thresholdPrice = 450;
  const thresholdTotal = includeThreshold ? thresholdPrice : 0;

  const accessoriesTotal =
    (includeUnderlayment ? underlaymentTotal : 0) +
    (includeSkirting ? skirtingTotal + fittingsTotal : 0) +
    (includeThreshold ? thresholdTotal : 0);

  // Combined 50 м² Free Installation Tracker
  const isEligibleForFreeInstall = Boolean(product.isEligibleForFreeInstall) && !isLinoleum;
  const combinedEligibleSqm = +(currentCartEligible + (isEligibleForFreeInstall ? finalDeliveredSqm : 0)).toFixed(1);
  const isCombinedFreeInstallUnlocked = combinedEligibleSqm >= 50;
  const combinedSqmNeeded = Math.max(0, +(50 - combinedEligibleSqm).toFixed(1));
  const combinedProgressPercent = Math.min(100, Math.round((combinedEligibleSqm / 50) * 100));
  const combinedSavings = Math.max(15000, Math.round(combinedEligibleSqm * 350));

  // Handlers
  const handleAddToCart = () => {
    if (isLinoleum) {
      addItem(
        product,
        linoleumExactSqm,
        0,
        activeRoomName,
        "LINOLEUM_CUT",
        {
          length: linoleumLength,
          width: linoleumWidth,
          rollWidth: activeRollWidth,
          linearMeters: linoleumLinearMeters,
        }
      );
      success(
        "Линолеум добавлен в смету!",
        `Комната «${activeRoomName}»: рулон ${activeRollWidth} м × ${linoleumLinearMeters} пог. м (${linoleumExactSqm} м²) на сумму ${formatPrice(linoleumTotalCost)}`
      );
    } else {
      // Add flooring
      addItem(
        product,
        baseArea,
        reservePercent,
        activeRoomName,
        "FLOORING",
        {
          length: effectiveLength,
          width: effectiveWidth,
          reservePercent,
        }
      );

      // Add accessories kit if enabled
      if (includeUnderlayment || includeSkirting || includeThreshold) {
        const kit: any[] = [];
        if (includeUnderlayment) {
          kit.push({
            title: isUnderfloorHeating
              ? "Подложка Quick-Step Basic Thermo 2 мм (под тёплый пол)"
              : "Подложка Quick-Step «Тихий дом» 3 мм (звукоизоляция 21 dB)",
            sku: isUnderfloorHeating ? "QS-UND-THERMO-15" : "QS-UND-SIL-15",
            pricePerUnit: underlaymentPricePerRoll,
            unitName: "рул. (15 м²)",
            quantity: underlaymentRollsCount,
            itemType: "UNDERLAYMENT",
            image:
              "/images/products/quick-step-podlozhka-tihiy-dom-3mm-texture.jpg",
          });
        }
        if (includeSkirting) {
          kit.push({
            title: "Плинтус напольный с кабель-каналом 58 мм (2.4 м)",
            sku: "SKIRT-58-24",
            pricePerUnit: skirtingPricePerPlank,
            unitName: "планка 2.4 м",
            quantity: skirtingPlanksCount,
            itemType: "SKIRTING",
          });
          kit.push({
            title: `Комплект фурнитуры к плинтусу (внутр: ${innerCornersCount}, внеш: ${outerCornersCount}, соед: ${connectorsCount}, заглушки: ${endCapsCount})`,
            sku: "SKIRT-FITTINGS-SET",
            pricePerUnit: fittingsTotal,
            unitName: "комплект",
            quantity: 1,
            itemType: "CORNER",
          });
        }
        if (includeThreshold) {
          kit.push({
            title: "Порожек стыковочный алюминиевый 0.9 м (анодированный)",
            sku: "THRESH-ALUM-09",
            pricePerUnit: thresholdPrice,
            unitName: "шт.",
            quantity: 1,
            itemType: "THRESHOLD",
          });
        }
        addAccessoriesKit(activeRoomName, kit);
      }

      success(
        "Товар добавлен в смету!",
        `Комната «${activeRoomName}»: ${packsCount} уп. (${finalDeliveredSqm} м²) на сумму ${formatPrice(finalTotalCost)}`
      );
    }

    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
          className="relative w-full max-w-4xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[94vh] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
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
                    {product.brand.name}
                  </span>
                )}
                {isLinoleum ? (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                    Калькулятор раскроя рулона
                  </span>
                ) : (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                    Калькулятор укладки
                  </span>
                )}
              </div>
              <h2 className="text-base sm:text-lg font-black text-[#141413] mt-0.5 line-clamp-1">
                {product.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="py-1.5 px-3 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/10 text-xs font-bold text-[#141413] flex items-center gap-1.5 transition-colors shadow-2xs"
                title="Печать сметы в PDF"
              >
                <Printer className="w-3.5 h-3.5 text-[#C86D51]" />
                <span className="hidden sm:inline">Печать сметы (PDF)</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Visual & Specs */}
            <div className="lg:col-span-5 space-y-4">
              {/* Visual Box with Kowalski tab toggle */}
              <div className="relative rounded-2xl overflow-hidden border border-[#141413]/10 bg-[#FAF8F5] aspect-square">
                <img
                  src={
                    (activeImageTab === "texture" ? product.textureImage : product.interiorImage) ||
                    "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg"
                  }
                  alt={product.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      activeImageTab === "texture"
                        ? "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg"
                        : "/images/gallery/work_laminate_living.jpg";
                  }}
                  className="w-full h-full object-cover transition-all duration-300"
                />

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

              {/* Price & Delivery Badge */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8 space-y-2">
                <div className="flex items-baseline justify-between">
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

                {isLinoleum ? (
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Доставка линолеума в любой район Чувашии — 500 ₽</span>
                  </div>
                ) : (
                  <div className="text-xs text-[#6A675F]">
                    В упаковке: <strong className="text-[#141413]">{product.packSqm} м²</strong>{" "}
                    ({product.packPlanks || 8} шт.)
                  </div>
                )}
              </div>

              {/* Specifications summary */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/6 text-xs space-y-2">
                <div className="font-bold text-[#141413] text-[13px] border-b border-[#141413]/8 pb-1">
                  Характеристики покрытия
                </div>
                <div className="grid grid-cols-2 gap-y-1.5 text-[#6A675F]">
                  <div>Класс износостойкости:</div>
                  <div className="font-semibold text-[#141413] text-right">
                    {product.wearClass || "33 класс"}
                  </div>
                  <div>Толщина:</div>
                  <div className="font-semibold text-[#141413] text-right">
                    {product.thicknessMm ? `${product.thicknessMm} мм` : "8 мм"}
                  </div>
                  <div>Водостойкость:</div>
                  <div className="font-semibold text-[#1E5E45] text-right">
                    {product.waterResistance || "Водостойкий 72ч"}
                  </div>
                  <div>Фаска:</div>
                  <div className="font-semibold text-[#141413] text-right">
                    {product.bevel || "4-сторонняя"}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Room Selector, Calculator Engine & Accessories Upsell */}
            <div className="lg:col-span-7 space-y-5">
              {/* 1. ROOM TAG SELECTOR */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#141413] flex items-center gap-1.5">
                    <span>🏠 Комната для этого покрытия:</span>
                  </label>
                  <span className="text-[11px] font-bold text-[#C86D51]">
                    {activeRoomName}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {DEFAULT_ROOM_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setSelectedRoom(preset);
                        setIsCustomRoom(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        !isCustomRoom && selectedRoom === preset
                          ? "bg-[#141413] text-white shadow-xs"
                          : "bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/30"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsCustomRoom(true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isCustomRoom
                        ? "bg-[#141413] text-white shadow-xs"
                        : "bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/30"
                    }`}
                  >
                    + Своё название
                  </button>
                </div>

                {isCustomRoom && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="pt-1"
                  >
                    <input
                      type="text"
                      placeholder="Например: Спальня на 2 этаже, Гардеробная..."
                      value={customRoom}
                      onChange={(e) => setCustomRoom(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/20 text-xs font-bold focus:border-[#C86D51] focus:outline-none"
                    />
                  </motion.div>
                )}
              </div>

              {/* 2. CALCULATOR ENGINE (Linoleum vs Laminate/SPC) */}
              {isLinoleum ? (
                /* Specialized Linoleum Roll-Cut Calculator */
                <div className="p-4 rounded-2xl bg-white border border-[#141413]/10 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-[#141413]/8 pb-2">
                    <span className="font-bold text-xs text-[#141413]">
                      Габариты комнаты (Длина × Ширина):
                    </span>
                    <span className="text-[11px] text-[#6A675F]">
                      Подбор ширины рулона без швов
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-[#6A675F] font-medium">
                        Ширина комнаты (м):
                      </label>
                      <input
                        type="number"
                        min={0.5}
                        max={30}
                        step={0.1}
                        value={linoleumWidth}
                        onChange={(e) => setLinoleumWidth(Math.max(0.5, Number(e.target.value)))}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#141413]/15 font-bold text-base text-[#141413] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-[#6A675F] font-medium">
                        Длина комнаты (м):
                      </label>
                      <input
                        type="number"
                        min={0.5}
                        max={50}
                        step={0.1}
                        value={linoleumLength}
                        onChange={(e) => setLinoleumLength(Math.max(0.5, Number(e.target.value)))}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#141413]/15 font-bold text-base text-[#141413] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#141413] mb-1.5">
                      Доступная ширина рулона (выберите или примите рекомендацию):
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {availableRollWidths.map((w) => {
                        const isRecommended = w === recommendedRollWidth;
                        const isSelected = activeRollWidth === w;
                        return (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setSelectedRollWidth(w)}
                            className={`p-2 rounded-xl text-xs font-bold border transition-all text-center relative ${
                              isSelected
                                ? "bg-[#141413] text-white border-[#141413]"
                                : "bg-white text-[#141413] border-[#141413]/10 hover:border-[#141413]/30"
                            }`}
                          >
                            {w} м
                            {isRecommended && (
                              <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.2 bg-[#1E5E45] text-white text-[9px] font-bold rounded-full whitespace-nowrap shadow-xs">
                                без швов
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Linoleum Summary Box */}
                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/8 text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#6A675F]">Размер отреза:</span>
                      <span className="font-bold text-[#141413] tabular-nums">
                        рулон {activeRollWidth} м × {linoleumLinearMeters} пог. м
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A675F]">Фактическая площадь отреза:</span>
                      <span className="font-bold text-[#141413] tabular-nums">
                        {linoleumExactSqm} м²
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#141413]/8 pt-1.5">
                      <span className="font-bold text-[#141413]">Стоимость линолеума:</span>
                      <span className="font-black text-base text-[#C86D51] tabular-nums">
                        {formatPrice(linoleumTotalCost)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Laminate / Quartz-Vinyl Smart Calculator */
                <div className="space-y-4">
                  {/* Mode Selector */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-[#141413]">
                        Способ ввода площади:
                      </label>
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
                          {[16, 25, 42, 60].map((preset) => (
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

                  {/* Reserve toggle */}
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
                        <div className="text-[10px] font-normal text-[#6A675F]">
                          Классическая доска
                        </div>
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

                  {/* Calculation summary */}
                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/8 text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#6A675F]">Площадь комнаты:</span>
                      <span className="font-bold text-[#141413] tabular-nums">{baseArea} м²</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A675F]">С запасом (+{reservePercent}%):</span>
                      <span className="font-bold text-[#141413] tabular-nums">
                        {areaWithReserve} м²
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A675F]">К отгрузке ({packSize} м²/уп.):</span>
                      <span className="font-black text-[#141413] tabular-nums">
                        {packsCount} упаковок ({finalDeliveredSqm} м²)
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#141413]/8 pt-1.5">
                      <span className="font-bold text-[#141413]">Итого за покрытие:</span>
                      <span className="font-black text-base text-[#C86D51] tabular-nums">
                        {formatPrice(finalTotalCost)}
                      </span>
                    </div>
                  </div>

                  {/* 3. SMART 1-CLICK ACCESSORIES UPSELL */}
                  <div className="p-4 rounded-2xl bg-[#EFE9DD]/40 border border-[#C86D51]/25 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#C86D51]" />
                        <span className="font-black text-xs text-[#141413]">
                          Подобрать комплектующие к комнате в 1 клик
                        </span>
                      </div>
                      <span className="text-xs font-black text-[#C86D51] tabular-nums">
                        +{formatPrice(accessoriesTotal)}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {/* Underlayment */}
                      <div className="p-2.5 rounded-xl bg-white border border-[#141413]/8 space-y-2">
                        <div className="flex items-start justify-between">
                          <label className="flex items-center gap-2 cursor-pointer font-bold text-[#141413]">
                            <input
                              type="checkbox"
                              checked={includeUnderlayment}
                              onChange={(e) => setIncludeUnderlayment(e.target.checked)}
                              className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                            />
                            <span>
                              Подложка Quick-Step «Тихий дом»: {underlaymentRollsCount} рул. (
                              {underlaymentRollsCount * 15} м²)
                            </span>
                          </label>
                          <span className="font-bold text-[#141413] tabular-nums">
                            {formatPrice(underlaymentTotal)}
                          </span>
                        </div>

                        {/* Underfloor heating switch */}
                        <div className="pl-6 flex items-center justify-between text-[11px] text-[#6A675F]">
                          <span className="flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-amber-600" />
                            Будет тёплый пол?
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsUnderfloorHeating(!isUnderfloorHeating)}
                            className={`px-2 py-0.5 rounded-md font-bold text-[10px] border transition-colors ${
                              isUnderfloorHeating
                                ? "bg-amber-100 text-amber-900 border-amber-300"
                                : "bg-[#FAF8F5] text-[#6A675F] border-[#141413]/10"
                            }`}
                          >
                            {isUnderfloorHeating ? "Да (Basic Thermo)" : "Нет (Стандарт)"}
                          </button>
                        </div>
                      </div>

                      {/* Skirting & Fittings */}
                      <div className="p-2.5 rounded-xl bg-white border border-[#141413]/8 space-y-1.5">
                        <div className="flex items-start justify-between">
                          <label className="flex items-center gap-2 cursor-pointer font-bold text-[#141413]">
                            <input
                              type="checkbox"
                              checked={includeSkirting}
                              onChange={(e) => setIncludeSkirting(e.target.checked)}
                              className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                            />
                            <span>
                              Плинтус и фурнитура по периметру: {skirtingPlanksCount} планок (
                              {roomPerimeter} м)
                            </span>
                          </label>
                          <span className="font-bold text-[#141413] tabular-nums">
                            {formatPrice(skirtingTotal + fittingsTotal)}
                          </span>
                        </div>
                        <div className="pl-6 text-[10px] text-[#6A675F] leading-tight">
                          Включает фурнитуру в цвет: 4 внутр. угла, 2 внеш. угла, {connectorsCount} соед.,
                          2 торцевые заглушки на дверь.
                        </div>
                      </div>

                      {/* Threshold */}
                      <div className="p-2.5 rounded-xl bg-white border border-[#141413]/8 flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer font-bold text-[#141413]">
                          <input
                            type="checkbox"
                            checked={includeThreshold}
                            onChange={(e) => setIncludeThreshold(e.target.checked)}
                            className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                          />
                          <span>Стыковочный порожек в дверной проём (0.9 м)</span>
                        </label>
                        <span className="font-bold text-[#141413] tabular-nums">
                          {formatPrice(thresholdTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. COMBINED 50 М² PROMO TRACKER */}
              {isEligibleForFreeInstall && (
                <div className="p-4 rounded-2xl bg-white border border-[#141413]/10 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#141413]">
                      <Gift className="w-4 h-4 text-[#C86D51]" />
                      Суммарно по комнатам (Ламинат + Кварц-винил):
                    </span>
                    <span className="text-[#C86D51] tabular-nums">
                      {combinedEligibleSqm} / 50 м²
                    </span>
                  </div>

                  {/* Emil Kowalski Spring Animated Progress Bar */}
                  <div className="w-full h-2.5 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#141413]/8">
                    <motion.div
                      className={`h-full ${
                        isCombinedFreeInstallUnlocked ? "bg-[#1E5E45]" : "bg-[#C86D51]"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${combinedProgressPercent}%` }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    />
                  </div>

                  {isCombinedFreeInstallUnlocked ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-2.5 rounded-xl bg-[#EBF5F0] border border-[#1E5E45]/20 text-[#1E5E45] text-xs font-bold flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        🎉 БЕСПЛАТНАЯ УКЛАДКА АКТИВИРОВАНА НА ВЕСЬ ОБЪЁМ! Экономия на работе: от{" "}
                        {formatPrice(combinedSavings)}.
                      </span>
                    </motion.div>
                  ) : (
                    <p className="text-[11px] text-[#6A675F] leading-tight">
                      Суммарно с этой комнатой: <strong>{combinedEligibleSqm} м²</strong>. Добавьте
                      ещё <strong>{combinedSqmNeeded} м²</strong> (например, в спальню или прихожую),
                      чтобы получить <strong className="text-[#C86D51]">БЕСПЛАТНУЮ УКЛАДКУ</strong>{" "}
                      на весь объём заказа!
                    </p>
                  )}
                </div>
              )}

              {/* ACTION BUTTON */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-4 px-6 rounded-2xl font-black bg-[#C86D51] hover:bg-[#B4583D] text-white flex items-center justify-center gap-3 text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>
                  Добавить в комнату «{activeRoomName}» •{" "}
                  {formatPrice(
                    isLinoleum
                      ? linoleumTotalCost
                      : finalTotalCost + accessoriesTotal
                  )}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Printable Estimate Modal */}
      <PrintableEstimateModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        items={
          items.length > 0
            ? items
            : [
                {
                  id: "preview-flooring",
                  title: product.title,
                  sku: product.sku,
                  pricePerSqm: Number(product.pricePerSqm),
                  packSqm: packSize,
                  packsCount: packsCount,
                  totalSqm: finalDeliveredSqm,
                  subtotal: finalTotalCost,
                  roomName: activeRoomName,
                  itemType: isLinoleum ? "LINOLEUM_CUT" : "FLOORING",
                  isEligibleForFreeInstall,
                },
              ]
        }
        rooms={rooms.length > 0 ? rooms : [activeRoomName]}
        roomSummaries={
          roomSummaries.length > 0
            ? roomSummaries
            : [
                {
                  name: activeRoomName,
                  flooringArea: finalDeliveredSqm,
                  totalSqm: finalDeliveredSqm,
                  totalPrice: finalTotalCost,
                  itemsCount: 1,
                },
              ]
        }
        totalPrice={items.length > 0 ? cartTotalPrice : finalTotalCost}
        totalSqm={items.length > 0 ? cartTotalSqm : finalDeliveredSqm}
        eligibleSqm={items.length > 0 ? currentCartEligible : finalDeliveredSqm}
        isFreeInstallationUnlocked={
          items.length > 0 ? currentCartUnlocked : isCombinedFreeInstallUnlocked
        }
        installationSavings={
          items.length > 0 ? currentCartSavings : combinedSavings
        }
        hasLinoleum={items.length > 0 ? cartHasLinoleum : isLinoleum}
      />
    </>
  );
}
