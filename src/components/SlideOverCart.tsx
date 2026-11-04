"use client";

import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Gift,
  ShoppingBag,
  ShieldCheck,
  Send,
  Truck,
  Ruler,
  CheckCircle2,
  Layers,
  ArrowRight,
  Info,
  Printer,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, CartItem } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useToast } from "./ui/Toast";
import PrintableEstimateModal from "./PrintableEstimateModal";

export default function SlideOverCart() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    removeRoom,
    updatePacks,
    clearCart,
    totalSqm,
    totalPacks,
    totalPrice,
    eligibleSqm,
    isFreeInstallationUnlocked,
    sqmNeededForFreeInstallation,
    installationSavings,
    hasLinoleum,
    rooms,
    roomSummaries,
    addAccessoriesKit,
  } = useCart();

  const { success, error } = useToast();

  const [activeRoomFilter, setActiveRoomFilter] = useState<string>("ALL");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [contactMethod, setContactMethod] = useState("TELEGRAM");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [needMeasurement, setNeedMeasurement] = useState(true);
  const [needFreeInstall, setNeedFreeInstall] = useState(isFreeInstallationUnlocked);
  const [needDelivery, setNeedDelivery] = useState(hasLinoleum);
  const [consentGiven, setConsentGiven] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<any | null>(null);

  // Printable Estimate Modal state
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.startsWith("8")) val = "7" + val.slice(1);
    if (!val.startsWith("7")) val = "7" + val;
    val = val.slice(0, 11);

    let formatted = "+7";
    if (val.length > 1) formatted += " (" + val.slice(1, 4);
    if (val.length >= 4) formatted += ") " + val.slice(4, 7);
    if (val.length >= 7) formatted += "-" + val.slice(7, 9);
    if (val.length >= 9) formatted += "-" + val.slice(9, 11);

    setCustomerPhone(formatted);
  };

  // 1-Click quick underlayment upsell for a specific room or entire cart
  const handleAddQuickUnderlayment = (roomName: string, area: number) => {
    const rolls = Math.max(1, Math.ceil(area / 15));
    addAccessoriesKit(roomName, [
      {
        title: "Фирменная подложка Quick-Step «Тихий дом» 3 мм",
        sku: "QS-UND-SIL-15",
        pricePerUnit: 3900,
        unitName: "рул. (15 м²)",
        quantity: rolls,
        itemType: "UNDERLAYMENT",
        image:
          "/images/products/quick-step-podlozhka-tihiy-dom-3mm-texture.jpg",
      },
    ]);
    success(
      "Подложка добавлена в смету!",
      `Комната «${roomName}»: ${rolls} рул. (15 м²/рул.) со звукоизоляцией 21 dB.`
    );
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentGiven) {
      error("Требуется согласие", "Необходимо согласие на обработку персональных данных (152-ФЗ)");
      return;
    }
    if (!customerPhone || customerPhone.length < 16) {
      error("Неверный номер", "Пожалуйста, введите корректный номер телефона");
      return;
    }
    if (!customerName.trim()) {
      error("Укажите имя", "Пожалуйста, представьтесь");
      return;
    }

    setIsSubmitting(true);
    try {
      const servicesRequested = [];
      if (needMeasurement) servicesRequested.push("free_measurement");
      if (needFreeInstall || isFreeInstallationUnlocked) servicesRequested.push("free_installation");
      if (needDelivery) servicesRequested.push("delivery_500");

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          contactMethod,
          address,
          comment,
          servicesRequested,
          totalSqm,
          totalPacks,
          estimatedTotalCost: totalPrice,
          freeInstallationApplied: isFreeInstallationUnlocked,
          items,
          roomsData: JSON.stringify(roomSummaries),
          source: "CART",
          consentGiven,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setOrderConfirmed(data.data);
        clearCart();
        success(
          "Заявка оформлена!",
          `Заказ ${data.data.orderNumber} передан менеджерам салона «ПроПол21».`
        );
      } else {
        error("Ошибка заказа", data.error || "Не удалось оформить заказ");
      }
    } catch (err: any) {
      error("Сетевая ошибка", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const filteredItems =
    activeRoomFilter === "ALL"
      ? items
      : items.filter((i) => i.roomName === activeRoomFilter);

  const progressPercent = Math.min(100, Math.round((eligibleSqm / 50) * 100));

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="absolute inset-0"
        />

        {/* Slide-over Drawer Panel */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 350, damping: 32 }}
          className="relative w-full max-w-xl bg-[#FAF8F5] shadow-2xl border-l border-[#141413]/10 h-full flex flex-col z-10"
        >
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-white border-b border-[#141413]/8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#141413] text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-black text-[#141413]">
                  Смета «По комнатам»
                </h2>
                <p className="text-xs text-[#6A675F]">
                  {items.length === 0
                    ? "Смета пуста"
                    : `${items.length} поз. • ${rooms.length} комн. • ${totalSqm} м²`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsPrintModalOpen(true)}
                  className="py-1.5 px-3 rounded-xl bg-[#FAF8F5] hover:bg-[#EFE9DD] border border-[#141413]/10 text-xs font-bold text-[#141413] flex items-center gap-1.5 transition-colors"
                  title="Печать сметы в PDF"
                >
                  <Printer className="w-3.5 h-3.5 text-[#C86D51]" />
                  <span className="hidden sm:inline">Смета в PDF</span>
                </button>
              )}
              <button
                onClick={closeCart}
                className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Drawer Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {orderConfirmed ? (
              /* Order Confirmed Screen */
              <div className="p-6 text-center bg-white rounded-3xl border border-[#141413]/8 shadow-sm space-y-4 my-auto">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#EBF5F0] text-[#1E5E45] flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-[#141413]">
                  Заявка #{orderConfirmed.orderNumber} принята!
                </h3>
                <p className="text-xs text-[#6A675F] leading-relaxed">
                  {orderConfirmed.message}
                </p>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8 text-left text-xs space-y-2">
                  <div className="font-bold text-[#141413] border-b border-[#141413]/6 pb-1">
                    Что происходит дальше:
                  </div>
                  <div className="flex items-start gap-2 text-[#6A675F]">
                    <span className="font-bold text-[#C86D51]">1.</span>
                    <span>Менеджер проверяет резерв партии на складе в Чебоксарах.</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#6A675F]">
                    <span className="font-bold text-[#C86D51]">2.</span>
                    <span>Фиксирует за вами цену и спецпредложения (в т.ч. укладку).</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#6A675F]">
                    <span className="font-bold text-[#C86D51]">3.</span>
                    <span>Согласовывает дату бесплатного замера или льготную доставку.</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setOrderConfirmed(null);
                    closeCart();
                  }}
                  className="w-full py-3 rounded-xl bg-[#141413] text-white font-bold text-xs"
                >
                  Вернуться к витрине
                </button>
              </div>
            ) : items.length === 0 ? (
              /* Empty State */
              <div className="p-8 text-center bg-white rounded-3xl border border-[#141413]/8 space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF8F5] text-[#6A675F] flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm text-[#141413]">Ваша смета пока пуста</h3>
                <p className="text-xs text-[#6A675F]">
                  Выберите понравившийся ламинат, кварц-винил или линолеум в каталоге, укажите
                  комнату и добавьте в смету.
                </p>
                <button
                  onClick={closeCart}
                  className="px-5 py-2.5 rounded-xl bg-[#C86D51] text-white font-bold text-xs"
                >
                  Перейти в каталог
                </button>
              </div>
            ) : (
              <>
                {/* 1. Combined 50 м² Free Installation Tracker (Across ALL rooms) */}
                <div className="p-4 rounded-2xl bg-white border border-[#141413]/10 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#141413]">
                      <Gift className="w-4 h-4 text-[#C86D51]" />
                      Суммарно по комнатам (Ламинат + Кварц-винил):
                    </span>
                    <span className="text-[#C86D51] tabular-nums font-black">
                      {eligibleSqm} / 50 м²
                    </span>
                  </div>

                  {/* Spring progress bar */}
                  <div className="w-full h-2.5 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#141413]/8">
                    <motion.div
                      className={`h-full ${
                        isFreeInstallationUnlocked ? "bg-[#1E5E45]" : "bg-[#C86D51]"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  </div>

                  {isFreeInstallationUnlocked ? (
                    <motion.div
                      initial={{ scale: 0.96, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-2.5 rounded-xl bg-[#EBF5F0] border border-[#1E5E45]/20 text-[#1E5E45] text-xs font-bold flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        🎉 БЕСПЛАТНАЯ УКЛАДКА АКТИВИРОВАНА НА ВЕСЬ ОБЪЁМ! Ваша экономия: от{" "}
                        {formatPrice(installationSavings)}.
                      </span>
                    </motion.div>
                  ) : (
                    <div className="text-[11px] text-[#6A675F] leading-tight">
                      Суммарно по комнатам: <strong>{eligibleSqm} м²</strong>. Добавьте ещё{" "}
                      <strong className="text-[#C86D51]">
                        {sqmNeededForFreeInstallation} м²
                      </strong>{" "}
                      (например, в спальню или прихожую), чтобы получить{" "}
                      <strong className="text-[#C86D51]">БЕСПЛАТНУЮ УКЛАДКУ</strong> на весь объём!
                    </div>
                  )}
                </div>

                {/* 2. Room Navigation Pills */}
                {rooms.length > 1 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveRoomFilter("ALL")}
                      className={`py-1.5 px-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                        activeRoomFilter === "ALL"
                          ? "bg-[#141413] text-white shadow-xs"
                          : "bg-white text-[#141413] border border-[#141413]/10"
                      }`}
                    >
                      Все комнаты ({items.length})
                    </button>
                    {rooms.map((r) => {
                      const count = items.filter((i) => i.roomName === r).length;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setActiveRoomFilter(r)}
                          className={`py-1.5 px-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                            activeRoomFilter === r
                              ? "bg-[#141413] text-white shadow-xs"
                              : "bg-white text-[#141413] border border-[#141413]/10"
                          }`}
                        >
                          🏠 {r} ({count})
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 3. Room Summaries & Items grouped by room */}
                <div className="space-y-4">
                  {(activeRoomFilter === "ALL" ? rooms : [activeRoomFilter]).map((roomName) => {
                    const roomItems = items.filter((i) => i.roomName === roomName);
                    if (roomItems.length === 0) return null;
                    const roomTotal = roomItems.reduce((sum, i) => sum + i.subtotal, 0);
                    const flooringItem = roomItems.find(
                      (i) => i.itemType === "FLOORING" || i.itemType === "LINOLEUM_CUT"
                    );
                    const hasUnderlayment = roomItems.some(
                      (i) => i.itemType === "UNDERLAYMENT"
                    );

                    return (
                      <div
                        key={roomName}
                        className="p-3.5 rounded-2xl bg-white border border-[#141413]/10 space-y-3 shadow-2xs"
                      >
                        {/* Room Header */}
                        <div className="flex items-center justify-between border-b border-[#141413]/8 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-black text-sm text-[#141413]">
                              🏠 {roomName}
                            </span>
                            <span className="text-[11px] text-[#6A675F]">
                              ({roomItems.length} поз.)
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-black text-xs sm:text-sm text-[#C86D51] tabular-nums">
                              {formatPrice(roomTotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeRoom(roomName)}
                              className="text-[10px] text-red-500 hover:text-red-700 underline"
                              title="Удалить всю комнату"
                            >
                              Очистить
                            </button>
                          </div>
                        </div>

                        {/* Room Items */}
                        <div className="space-y-2">
                          {roomItems.map((item) => (
                            <div
                              key={item.id}
                              className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/6 flex gap-2.5 text-xs"
                            >
                              {item.textureImage && (
                                <img
                                  src={item.textureImage}
                                  alt={item.title}
                                  className="w-12 h-12 rounded-lg object-cover border border-[#141413]/8 shrink-0"
                                />
                              )}

                              <div className="flex-1 flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-1">
                                  <div>
                                    <div className="font-mono text-[9px] text-[#6A675F]">
                                      Арт. {item.sku}
                                    </div>
                                    <h4 className="font-bold text-xs text-[#141413] line-clamp-1">
                                      {item.title}
                                    </h4>
                                    <div className="text-[10px] text-[#6A675F]">
                                      {formatPrice(item.pricePerSqm)}
                                      {item.itemType === "SKIRTING" ? " / пл." : " / м²"} •{" "}
                                      {item.totalSqm}{" "}
                                      {item.itemType === "SKIRTING" ? "пог.м" : "м²"}
                                    </div>
                                  </div>

                                  <button
                                    onClick={() => removeItem(item.id)}
                                    className="p-1 rounded-md text-[#6A675F] hover:text-red-600 hover:bg-red-50 transition-colors"
                                    title="Удалить позицию"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="flex items-center justify-between pt-1 border-t border-[#141413]/6 mt-1">
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => updatePacks(item.id, item.packsCount - 1)}
                                      className="w-5 h-5 rounded-md bg-white border border-[#141413]/10 flex items-center justify-center text-[#141413] hover:bg-black/5"
                                    >
                                      <Minus className="w-2.5 h-2.5" />
                                    </button>
                                    <span className="text-xs font-bold tabular-nums px-1">
                                      {item.packsCount}{" "}
                                      {item.itemType === "SKIRTING" ? "пл." : "уп."}
                                    </span>
                                    <button
                                      onClick={() => updatePacks(item.id, item.packsCount + 1)}
                                      className="w-5 h-5 rounded-md bg-white border border-[#141413]/10 flex items-center justify-center text-[#141413] hover:bg-black/5"
                                    >
                                      <Plus className="w-2.5 h-2.5" />
                                    </button>
                                  </div>

                                  <span className="font-black text-xs text-[#141413] tabular-nums">
                                    {formatPrice(item.subtotal)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Room Quick-Upsell if underlayment is missing for laminate */}
                        {flooringItem &&
                          flooringItem.itemType === "FLOORING" &&
                          !hasUnderlayment && (
                            <div className="p-2.5 rounded-xl bg-[#EFE9DD]/50 border border-[#C86D51]/20 flex items-center justify-between text-xs">
                              <div>
                                <span className="font-bold text-[#141413] block text-[11px]">
                                  + Подложка Quick-Step «Тихий дом» в {roomName}
                                </span>
                                <span className="text-[10px] text-[#6A675F]">
                                  Звукоизоляция 21 dB под площадь {flooringItem.totalSqm} м²
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleAddQuickUnderlayment(roomName, flooringItem.totalSqm)
                                }
                                className="px-2.5 py-1 rounded-lg bg-[#C86D51] text-white font-bold text-[10px] shrink-0 hover:bg-[#B4583D]"
                              >
                                + Добавить
                              </button>
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>

                {/* 4. Notice: No Online Payment Required */}
                <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 text-xs text-[#141413] space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-[#1E5E45]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Оплата на сайте не требуется</span>
                  </div>
                  <p className="text-[11px] text-[#6A675F] leading-relaxed">
                    После отправки сметы менеджер салона проверит актуальное наличие партии на
                    складе в Чебоксарах, зафиксирует за вами скидки и согласует выезд на замер.
                  </p>
                </div>

                {/* 5. Fast Order Submission Form */}
                <form
                  onSubmit={handleSubmitOrder}
                  className="p-4 rounded-3xl bg-white border border-[#141413]/8 shadow-sm space-y-3"
                >
                  <h3 className="font-black text-sm text-[#141413]">
                    Оформить заявку на расчёт и резерв
                  </h3>

                  <div>
                    <label className="block text-[11px] font-bold text-[#141413] mb-1">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Например, Иван"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs focus:border-[#C86D51] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#141413] mb-1">
                      Номер телефона *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (900) 000-00-00"
                      value={customerPhone}
                      onChange={handlePhoneChange}
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs tabular-nums focus:border-[#C86D51] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#141413] mb-1">
                      Удобный способ связи:
                    </label>
                    <div className="grid grid-cols-4 gap-1.5 text-[11px]">
                      {[
                        { id: "TELEGRAM", label: "Telegram" },
                        { id: "WHATSAPP", label: "WhatsApp" },
                        { id: "CALL", label: "Звонок" },
                        { id: "VIBER_MAX", label: "Viber" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setContactMethod(m.id)}
                          className={`py-1.5 px-2 rounded-lg font-bold border transition-colors ${
                            contactMethod === m.id
                              ? "bg-[#141413] text-white border-[#141413]"
                              : "bg-[#FAF8F5] text-[#141413] border-[#141413]/10"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Additional Service Checkboxes */}
                  <div className="pt-2 border-t border-[#141413]/6 space-y-1.5 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needMeasurement}
                        onChange={(e) => setNeedMeasurement(e.target.checked)}
                        className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                      />
                      <span className="text-[#141413] font-medium">
                        📐 Бесплатный замер с образцами по Чебоксарам
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needFreeInstall}
                        onChange={(e) => setNeedFreeInstall(e.target.checked)}
                        className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                      />
                      <span className="text-[#141413] font-medium">
                        🎁 Бесплатная укладка по акции (от 50 м²)
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needDelivery}
                        onChange={(e) => setNeedDelivery(e.target.checked)}
                        className="w-4 h-4 rounded text-[#C86D51] border-[#141413]/20"
                      />
                      <span className="text-[#141413] font-medium">
                        🚚 Доставка по Чувашии (500 ₽ для линолеума)
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#6A675F] mb-1">
                      Адрес объекта / комментарий (опционально):
                    </label>
                    <input
                      type="text"
                      placeholder="Например, Чебоксары, ул. Радужная, д. 12"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs focus:border-[#C86D51] focus:outline-none"
                    />
                  </div>

                  {/* 152-ФЗ Consent */}
                  <div className="pt-1">
                    <label className="flex items-start gap-2 cursor-pointer text-[10px] text-[#6A675F] leading-tight select-none">
                      <input
                        type="checkbox"
                        checked={consentGiven}
                        onChange={(e) => setConsentGiven(e.target.checked)}
                        className="mt-0.5 w-3.5 h-3.5 rounded text-[#C86D51] border-[#141413]/20"
                      />
                      <span>
                        Я даю согласие на обработку персональных данных в соответствии с{" "}
                        <a href="/privacy" target="_blank" className="underline text-[#C86D51]">
                          Политикой конфиденциальности
                        </a>{" "}
                        и{" "}
                        <a href="/consent" target="_blank" className="underline text-[#C86D51]">
                          Согласием на обработку ПДн
                        </a>{" "}
                        (152-ФЗ РФ).
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !consentGiven}
                    className="w-full py-3.5 px-5 rounded-2xl font-black bg-[#C86D51] hover:bg-[#B4583D] disabled:opacity-50 text-white flex items-center justify-center gap-2 text-sm shadow-md transition-all"
                  >
                    {isSubmitting ? (
                      <span>Отправка заявки...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Отправить смету • {formatPrice(totalPrice)}</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Total Summary Footer Bar */}
          {!orderConfirmed && items.length > 0 && (
            <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-white border-t border-[#141413]/8 flex items-baseline justify-between">
              <div>
                <div className="text-[11px] text-[#6A675F]">
                  Всего: {rooms.length} комн. • {totalPacks} ед. ({totalSqm} м²)
                </div>
                <div className="text-xl font-black text-[#141413] tabular-nums">
                  {formatPrice(totalPrice)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="py-2 px-3 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Печать сметы</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Printable Estimate Modal */}
      <PrintableEstimateModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        items={items}
        rooms={rooms}
        roomSummaries={roomSummaries}
        totalPrice={totalPrice}
        totalSqm={totalSqm}
        eligibleSqm={eligibleSqm}
        isFreeInstallationUnlocked={isFreeInstallationUnlocked}
        installationSavings={installationSavings}
        hasLinoleum={hasLinoleum}
        customerName={customerName || "Клиент"}
        customerPhone={customerPhone || "+7 (9XX) XXX-XX-XX"}
      />
    </>
  );
}
