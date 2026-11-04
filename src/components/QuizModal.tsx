"use client";

import React, { useState } from "react";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Gift,
  Phone,
  Send,
  ShieldCheck,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "./ui/Toast";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const { success, error } = useToast();
  const [step, setStep] = useState(1);
  const [selectedRooms, setSelectedRooms] = useState<string[]>(["Гостиная / Спальня"]);
  const [underfloorHeating, setUnderfloorHeating] = useState(false);
  const [preferredCategory, setPreferredCategory] = useState("Водостойкий ламинат");
  const [estimatedArea, setEstimatedArea] = useState(55);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [contactMethod, setContactMethod] = useState("TELEGRAM");
  const [consentGiven, setConsentGiven] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const toggleRoom = (title: string) => {
    setSelectedRooms((prev) =>
      prev.includes(title)
        ? prev.filter((r) => r !== title)
        : [...prev, title]
    );
  };

  if (!isOpen) return null;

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

  const handleSubmit = async (e: React.FormEvent) => {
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
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomType: selectedRooms.join(", "),
          underfloorHeating,
          preferredCategory,
          estimatedArea: Number(estimatedArea),
          customerName,
          customerPhone,
          contactMethod,
          consentGiven,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsDone(true);
        success("Заявка принята!", "Мастер свяжется с вами и подготовит персональную смету.");
      } else {
        error("Ошибка отправки", data.error || "Не удалось отправить заявку");
      }
    } catch (err: any) {
      error("Ошибка сети", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="relative w-full max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[92vh] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#FAF8F5] border-b border-[#141413]/8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#141413]">
                Подбор пола за 2 минуты
              </h2>
              <p className="text-xs text-[#6A675F]">
                Шаг {step} из 4 • Точный расчёт сметы и выезд замерщика
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {isDone ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-[#141413]">
                Отлично, {customerName}! Заявка принята.
              </h3>
              <p className="text-sm text-[#6A675F] max-w-md mx-auto">
                Менеджер салона «ПроПол21» уже готовит смету и образцы для выбранных помещений ({selectedRooms.join(", ")}, {estimatedArea} м²). Мы свяжемся с вами по {contactMethod === "TELEGRAM" ? "Telegram" : contactMethod === "WHATSAPP" ? "WhatsApp" : "телефону"}.
              </p>
              {Number(estimatedArea) >= 50 && (
                <div className="p-4 rounded-2xl bg-[#EBF5F0] border border-[#1E5E45]/20 text-xs font-bold text-[#1E5E45] inline-flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Акция зафиксирована: бесплатная укладка активирована!
                </div>
              )}
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#141413] text-white font-bold text-sm"
                >
                  Закрыть и вернуться к витрине
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Step 1: Multi-Room Selection */}
              {step === 1 && (
                <div className="space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-[#141413]">
                      1. Для какого помещения вы выбираете напольное покрытие?
                    </h3>
                    <p className="text-xs text-[#6A675F] mt-0.5">
                      Можно выбрать одно или несколько помещений:
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { title: "Гостиная / Спальня", desc: "Комфорт и тепло" },
                      { title: "Кухня", desc: "Водостойкость и прочность" },
                      { title: "Прихожая / Коридор", desc: "Высокая проходимость" },
                      { title: "Ванная комната", desc: "100% защита от влаги" },
                      { title: "Офис / Магазин", desc: "33-34 коммерческий класс" },
                      { title: "Загородный дом", desc: "Стойкость к перепадам" },
                    ].map((item) => {
                      const isSelected = selectedRooms.includes(item.title);
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => toggleRoom(item.title)}
                          className={`p-3.5 rounded-2xl text-left border transition-all duration-150 flex items-start justify-between gap-2 active:scale-95 ${
                            isSelected
                              ? "bg-[#C86D51]/10 border-[#C86D51] text-[#141413] shadow-xs ring-1 ring-[#C86D51]"
                              : "bg-white border-[#141413]/10 hover:border-[#141413]/25 text-[#141413]"
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold leading-tight">{item.title}</div>
                            <div className="text-[11px] text-[#6A675F] mt-0.5">{item.desc}</div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isSelected
                                ? "bg-[#C86D51] border-[#C86D51] text-white"
                                : "border-[#141413]/25 bg-white"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedRooms.length > 0 && (
                    <div className="text-xs text-[#1E5E45] font-semibold pt-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Выбрано: {selectedRooms.join(", ")}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Underfloor Heating */}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-[#141413]">
                    2. Планируется ли использование тёплого пола?
                  </h3>
                  <p className="text-xs text-[#6A675F]">
                    Это важно: не все покрытия и подложки одинаково хорошо проводят тепло без перегрева замков.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setUnderfloorHeating(true)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        underfloorHeating
                          ? "bg-[#C86D51]/10 border-[#C86D51] shadow-xs"
                          : "bg-white border-[#141413]/10 hover:border-[#141413]/25"
                      }`}
                    >
                      <div className="font-bold text-sm text-[#141413]">🔥 Да, будет тёплый пол</div>
                      <div className="text-xs text-[#6A675F] mt-1">
                        Водяной или электрический. Подберём совместимый ламинат Quick-Step и термостойкую подложку.
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUnderfloorHeating(false)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        !underfloorHeating
                          ? "bg-[#C86D51]/10 border-[#C86D51] shadow-xs"
                          : "bg-white border-[#141413]/10 hover:border-[#141413]/25"
                      }`}
                    >
                      <div className="font-bold text-sm text-[#141413]">❄️ Нет, тёплый пол не нужен</div>
                      <div className="text-xs text-[#6A675F] mt-1">
                        Стандартные радиаторы отопления. Подойдут любые коллекции без ограничений.
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Material Preference & Area */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-[#141413] mb-2">
                      3. Какое покрытие вы рассматриваете?
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "Водостойкий ламинат",
                        "Кварц-винил SPC / LVT",
                        "Линолеум полукоммерческий",
                        "Посоветуйте лучший вариант",
                      ].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setPreferredCategory(cat)}
                          className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                            preferredCategory === cat
                              ? "bg-[#C86D51]/10 border-[#C86D51] text-[#C86D51]"
                              : "bg-white border-[#141413]/10 hover:border-[#141413]/25 text-[#141413]"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#141413]/8">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-[#141413]">
                        Примерная площадь укладки:
                      </span>
                      <span className="text-lg font-black text-[#C86D51] tabular-nums">
                        {estimatedArea} м²
                      </span>
                    </div>

                    <input
                      type="range"
                      min={10}
                      max={150}
                      step={5}
                      value={estimatedArea}
                      onChange={(e) => setEstimatedArea(Number(e.target.value))}
                      className="w-full accent-[#C86D51] cursor-pointer"
                    />

                    {/* Dynamic Promo Notice */}
                    <div className="mt-3">
                      {estimatedArea >= 50 ? (
                        <div className="p-3 rounded-xl bg-[#EBF5F0] border border-[#1E5E45]/20 text-[#1E5E45] text-xs font-bold flex items-center gap-2">
                          <Gift className="w-4 h-4 shrink-0" />
                          <span>
                            🎉 Отличная новость! Площадь от 50 м² даёт право на{" "}
                            <strong>БЕСПЛАТНУЮ УКЛАДКУ В ПОДАРОК</strong> (экономия от 15 000 ₽)!
                          </span>
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#141413]/10 text-[#6A675F] text-xs">
                          💡 Добавьте ещё <strong>{50 - estimatedArea} м²</strong>, чтобы получить
                          бесплатную укладку в подарок!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact & 152-ФЗ Consent */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base font-bold text-[#141413]">
                    4. Куда направить готовый расчёт и согласовать бесплатный замер?
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#141413] mb-1">
                        Ваше имя *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Например, Алексей"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141413] mb-1">
                        Номер телефона для расчёта *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+7 (900) 000-00-00"
                        value={customerPhone}
                        onChange={handlePhoneChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm tabular-nums focus:border-[#C86D51] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141413] mb-1">
                        Удобный способ связи:
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "TELEGRAM", label: "Telegram" },
                          { id: "WHATSAPP", label: "WhatsApp" },
                          { id: "CALL", label: "Звонок" },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setContactMethod(m.id)}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                              contactMethod === m.id
                                ? "bg-[#141413] text-white border-[#141413]"
                                : "bg-white text-[#141413] border-[#141413]/15"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Strict 152-ФЗ Consent Checkbox */}
                    <div className="pt-2">
                      <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#6A675F] leading-tight select-none">
                        <input
                          type="checkbox"
                          checked={consentGiven}
                          onChange={(e) => setConsentGiven(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded text-[#C86D51] border-[#141413]/20 focus:ring-0 cursor-pointer"
                        />
                        <span>
                          Я даю согласие на обработку моих персональных данных в соответствии с{" "}
                          <a
                            href="/privacy"
                            target="_blank"
                            className="underline text-[#C86D51] hover:text-[#B4583D]"
                          >
                            Политикой конфиденциальности
                          </a>{" "}
                          и{" "}
                          <a
                            href="/consent"
                            target="_blank"
                            className="underline text-[#C86D51] hover:text-[#B4583D]"
                          >
                            Согласием на обработку ПДн
                          </a>{" "}
                          (152-ФЗ РФ).
                        </span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !consentGiven}
                    className="w-full mt-4 py-3.5 px-6 rounded-xl font-bold bg-[#C86D51] hover:bg-[#B4583D] disabled:opacity-50 text-white flex items-center justify-center gap-2 text-sm shadow-md transition-all"
                  >
                    {isSubmitting ? (
                      <span>Отправляем...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Получить смету и образцы</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons (Steps 1-3) */}
        {!isDone && step < 4 && (
          <div className="p-4 sm:p-5 bg-[#FAF8F5] border-t border-[#141413]/8 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#141413] bg-white border border-[#141413]/10 hover:bg-black/5 flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Назад</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={() => {
                if (step === 1 && selectedRooms.length === 0) {
                  error("Выберите помещение", "Пожалуйста, выберите хотя бы одно помещение");
                  return;
                }
                setStep(step + 1);
              }}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#141413] hover:bg-[#C86D51] flex items-center gap-2 transition-colors shadow-sm ml-auto active:scale-95 duration-150"
            >
              <span>Далее</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
