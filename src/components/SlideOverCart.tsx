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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useToast } from "./ui/Toast";

export default function SlideOverCart() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updatePacks,
    clearCart,
    totalSqm,
    totalPacks,
    totalPrice,
    eligibleSqm,
    isFreeInstallationUnlocked,
    sqmNeededForFreeInstallation,
    hasLinoleum,
    addItem,
  } = useCart();

  const { success, error } = useToast();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [contactMethod, setContactMethod] = useState("TELEGRAM");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [needMeasurement, setNeedMeasurement] = useState(true);
  const [needFreeInstall, setNeedFreeInstall] = useState(isFreeInstallationUnlocked);
  const [needDelivery, setNeedDelivery] = useState(hasLinoleum);
  const [consentGiven, setConsentGiven] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<any | null>(null);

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

  const handleAddUnderlaymentUpsell = () => {
    addItem(
      {
        id: "quick-step-podlozhka-tihiy-dom-3mm",
        title: "Фирменная подложка Quick-Step «Тихий дом» 3 мм",
        sku: "QS-UND-SIL-15",
        pricePerSqm: 260,
        packSqm: 15.0,
        isEligibleForFreeInstall: false,
        textureImage:
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      },
      Math.max(15, totalSqm),
      0
    );
    success("Подложка добавлена в смету!", "Рассчитана площадь под ваш заказ с защитой от влаги и шума.");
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

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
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
        className="relative w-full max-w-lg bg-[#FAF8F5] shadow-2xl border-l border-[#141413]/10 h-full flex flex-col z-10"
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-[#141413]/8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#141413] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#141413]">Смета и бронь пола</h2>
              <p className="text-xs text-[#6A675F]">
                {items.length === 0 ? "Смета пуста" : `${items.length} поз. • ${totalSqm} м²`}
              </p>
            </div>
          </div>

          <button
            onClick={closeCart}
            className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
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
                Заявка #{orderConfirmed.orderNumber} оформлена!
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
                  <span>Менеджер сверяет номер партии на складе в Чебоксарах.</span>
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
                Выберите понравившийся ламинат, кварц-винил или линолеум в каталоге и добавьте в смету.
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
              {/* Promo Progress Indicator */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-[#141413]">
                    <Gift className="w-4 h-4 text-[#C86D51]" />
                    Укладка в подарок (от 50 м²):
                  </span>
                  <span className="text-[#C86D51] tabular-nums">{eligibleSqm} / 50 м²</span>
                </div>

                <div className="w-full h-2 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#141413]/8">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isFreeInstallationUnlocked ? "bg-[#1E5E45]" : "bg-[#C86D51]"
                    }`}
                    style={{ width: `${Math.min(100, Math.round((eligibleSqm / 50) * 100))}%` }}
                  />
                </div>

                {isFreeInstallationUnlocked ? (
                  <div className="text-[11px] font-bold text-[#1E5E45] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Бесплатная укладка активирована! Экономия от 15 000 ₽.
                  </div>
                ) : (
                  <div className="text-[11px] text-[#6A675F]">
                    Добавьте ещё <strong>{sqmNeededForFreeInstallation} м²</strong> для бесплатной
                    укладки.
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs flex gap-3"
                  >
                    {item.textureImage && (
                      <img
                        src={item.textureImage}
                        alt={item.title}
                        className="w-16 h-16 rounded-xl object-cover border border-[#141413]/6 shrink-0"
                      />
                    )}

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono text-[10px] text-[#6A675F]">
                            Арт. {item.sku}
                          </div>
                          <h4 className="font-bold text-xs text-[#141413] line-clamp-1">
                            {item.title}
                          </h4>
                          <div className="text-[11px] text-[#6A675F]">
                            {item.pricePerSqm} ₽/м² • {item.packSqm} м²/уп.
                          </div>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1 rounded-md text-[#6A675F] hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Удалить"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Controls Row */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#141413]/6 mt-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updatePacks(item.id, item.packsCount - 1)}
                            className="w-6 h-6 rounded-md bg-[#FAF8F5] border border-[#141413]/10 flex items-center justify-center text-[#141413] hover:bg-black/5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold tabular-nums px-1">
                            {item.packsCount} уп.
                          </span>
                          <button
                            onClick={() => updatePacks(item.id, item.packsCount + 1)}
                            className="w-6 h-6 rounded-md bg-[#FAF8F5] border border-[#141413]/10 flex items-center justify-center text-[#141413] hover:bg-black/5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <span className="text-[11px] text-[#6A675F] ml-1 tabular-nums">
                            ({item.totalSqm} м²)
                          </span>
                        </div>

                        <div className="font-black text-xs sm:text-sm text-[#141413] tabular-nums">
                          {formatPrice(item.subtotal)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upsell: Quick-Step «Тихий дом» underlayment */}
              {!items.some((i) => i.id === "quick-step-podlozhka-tihiy-dom-3mm") && (
                <div className="p-3.5 rounded-2xl bg-[#EFE9DD]/50 border border-[#C86D51]/20 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-[#141413] flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-[#C86D51]" />
                        Не забудьте подложку Quick-Step «Тихий дом»
                      </div>
                      <p className="text-[11px] text-[#6A675F] leading-tight mt-0.5">
                        Снижает шум шагов на 21 dB, защищает замки от скрипа, подходит для тёплого пола.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddUnderlaymentUpsell}
                      className="px-2.5 py-1.5 rounded-lg bg-[#C86D51] text-white font-bold text-[11px] shrink-0 hover:bg-[#B4583D]"
                    >
                      + Добавить
                    </button>
                  </div>
                </div>
              )}

              {/* Notice: No Online Payment Required */}
              <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 text-xs text-[#141413] space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-[#1E5E45]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Оплата на сайте не требуется</span>
                </div>
                <p className="text-[11px] text-[#6A675F] leading-relaxed">
                  После отправки заявки менеджер салона проверит актуальное наличие партии на
                  складе в Чебоксарах, зафиксирует за вами цену и скидки, согласует бесплатный замер или
                  доставку.
                </p>
              </div>

              {/* Fast Checkout Form */}
              <form onSubmit={handleSubmitOrder} className="p-4 rounded-3xl bg-white border border-[#141413]/8 shadow-sm space-y-3">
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
                      📐 Нужен бесплатный замер с образцами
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
                      🎁 Нужна бесплатная укладка по акции (от 50 м²)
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
                      🚚 Нужна доставка по Чувашии (500 ₽ для линолеума)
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

                {/* Strict 152-ФЗ Consent Checkbox */}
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
                      <span>Отправить заявку • {formatPrice(totalPrice)}</span>
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Total Summary Footer Bar */}
        {!orderConfirmed && items.length > 0 && (
          <div className="p-4 bg-white border-t border-[#141413]/8 flex items-baseline justify-between">
            <div>
              <div className="text-[11px] text-[#6A675F]">
                Всего: {totalPacks} уп. ({totalSqm} м²)
              </div>
              <div className="text-xl font-black text-[#141413] tabular-nums">
                {formatPrice(totalPrice)}
              </div>
            </div>
            <div className="text-[11px] text-[#1E5E45] font-bold">Оплата при получении</div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
