"use client";

import React, { useState } from "react";
import { X, Ruler, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "./ui/Toast";

interface FastMeasurementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FastMeasurementModal({
  isOpen,
  onClose,
}: FastMeasurementModalProps) {
  const { success, error } = useToast();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [materialInterest, setMaterialInterest] = useState("Ламинат");
  const [contactMethod, setContactMethod] = useState("CALL");
  const [consentGiven, setConsentGiven] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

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
      error("Неверный телефон", "Введите корректный номер телефона");
      return;
    }

    setIsSubmitting(true);
    try {
      const comment = `Заявка на бесплатный выезд замерщика с образцами:
• Интересует: ${materialInterest}
• Желаемая дата/время: ${preferredDate || "Как можно скорее"}
• Адрес/район: ${address || "По согласованию"}`;

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          contactMethod,
          address,
          comment,
          servicesRequested: ["free_measurement"],
          totalSqm: 0,
          totalPacks: 0,
          estimatedTotalCost: 0,
          freeInstallationApplied: false,
          items: [],
          source: "MEASUREMENT_MODAL",
          consentGiven,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsDone(true);
        success("Заявка на замер принята!", "Мастер согласует точное время выезда с образцами.");
      } else {
        error("Ошибка", data.error || "Не удалось отправить заявку");
      }
    } catch (err: any) {
      error("Сетевая ошибка", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[92vh] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        {/* Header */}
        <div className="p-5 bg-[#FAF8F5] border-b border-[#141413]/8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#141413]">Вызов замерщика с образцами</h2>
              <p className="text-xs text-[#1E5E45] font-semibold">Бесплатно по Чебоксарам</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6A675F] hover:text-[#141413] hover:bg-black/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto">
          {isDone ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF5F0] text-[#1E5E45] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-base text-[#141413]">
                Мастер свяжется с вами в течение 15 минут!
              </h3>
              <p className="text-xs text-[#6A675F]">
                Специалист привезёт реальные вееры плашек ламината и SPC плитки, оценит состояние стяжки
                и выполнит расчёт.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#141413] text-white font-bold text-xs"
              >
                Закрыть
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#141413] mb-1">
                  Ваше имя *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Как к вам обращаться?"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs focus:border-[#C86D51] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#141413] mb-1">
                  Номер телефона для связи *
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
                <label className="block text-xs font-bold text-[#141413] mb-1">
                  Адрес или микрорайон:
                </label>
                <input
                  type="text"
                  placeholder="Например, мкр. Университет, ул. Лукина"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs focus:border-[#C86D51] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#141413] mb-1">
                  Какие образцы привезти?
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-xs">
                  {["Ламинат", "Кварц-винил", "Линолеум"].map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setMaterialInterest(mat)}
                      className={`py-1.5 px-2 rounded-lg font-bold border transition-colors ${
                        materialInterest === mat
                          ? "bg-[#C86D51] text-white border-[#C86D51]"
                          : "bg-[#FAF8F5] text-[#141413] border-[#141413]/10"
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* 152-ФЗ Consent Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-2 cursor-pointer text-[10px] text-[#6A675F] leading-tight select-none">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 w-3.5 h-3.5 rounded text-[#C86D51] border-[#141413]/20 cursor-pointer"
                  />
                  <span>
                    Согласен на обработку персональных данных по{" "}
                    <a href="/privacy" target="_blank" className="underline text-[#C86D51]">
                      152-ФЗ РФ
                    </a>
                    .
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !consentGiven}
                className="w-full mt-3 py-3 px-4 rounded-xl font-bold bg-[#C86D51] hover:bg-[#B4583D] disabled:opacity-50 text-white flex items-center justify-center gap-2 text-xs shadow-md transition-all"
              >
                {isSubmitting ? "Отправляем..." : "Записаться на бесплатный замер"}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
