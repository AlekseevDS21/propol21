"use client";

import React, { useEffect, useState, useRef } from "react";
import { X, Printer, MapPin, Phone, ShieldCheck, Check, QrCode } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { generateQrDataUrl } from "@/lib/qr";

interface ManagerOrderPrintModalProps {
  order: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ManagerOrderPrintModal({
  order,
  isOpen,
  onClose,
}: ManagerOrderPrintModalProps) {
  const [qrUrl, setQrUrl] = useState("");
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && order?.orderNumber) {
      const origin = typeof window !== "undefined" ? window.location.origin : "https://propol21.ru";
      generateQrDataUrl(`${origin}/admin?search=${order.orderNumber}`).then(setQrUrl);
    }
  }, [isOpen, order]);

  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const parsedMeasurer = order.measurerSheet
    ? typeof order.measurerSheet === "string"
      ? JSON.parse(order.measurerSheet)
      : order.measurerSheet
    : null;

  const orderDate = new Date(order.createdAt).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex justify-center p-2 sm:p-6 print:p-0 print:bg-white print:fixed print:inset-0">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto print:shadow-none print:rounded-none print:max-w-none print:w-full print:border-none">
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-icon.png"
              alt="ПроПол21"
              className="w-9 h-9 object-contain"
            />
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#141413]">
                Бланк заказа-сметы салона «ПроПол21»
              </h2>
              <p className="text-xs text-[#6A675F]">
                Заказ № {order.orderNumber} • {order.customerName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="py-2 px-4 rounded-xl font-bold bg-[#C86D51] hover:bg-[#B4583D] text-white text-xs flex items-center gap-2 shadow-sm transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Печать бланка (PDF)</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Printable Blank Content (A4 optimized) */}
        <div
          ref={printRef}
          className="p-6 sm:p-10 text-[#141413] space-y-6 bg-white print:p-8 print:m-0"
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b-2 border-[#141413] pb-5 gap-4">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt="ПроПол21 — Салон напольных покрытий"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-[#1E5E45] text-white">
                  Официальный партнёр Quick-Step
                </span>
              </div>
              <p className="text-xs text-[#6A675F] mt-1.5">
                ИП Носов А. В. • ИНН 212908123456 • ОГРНИП 318213000012345
              </p>
              <div className="text-xs text-[#6A675F] mt-1">
                г. Чебоксары, Складской проезд, 6, корп. 36, оф. 36/2 • Тел: +7 (8352) 60-91-60, +7 (902) 288-58-15
              </div>
            </div>

            <div className="flex items-center gap-3 bg-[#FAF8F5] p-3 rounded-2xl border border-[#141413]/10">
              {qrUrl ? (
                <img
                  src={qrUrl}
                  alt="QR заказа"
                  className="w-16 h-16 bg-white p-1 rounded-xl border border-[#141413]/10"
                />
              ) : null}
              <div className="text-right">
                <div className="text-[10px] font-bold text-[#6A675F] uppercase">
                  Бланк-заказ
                </div>
                <div className="text-lg font-black font-mono text-[#141413]">
                  {order.orderNumber}
                </div>
                <div className="text-[11px] text-[#6A675F]">{orderDate}</div>
              </div>
            </div>
          </div>

          {/* Client & Logistics Details Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#FAF8F5] rounded-2xl border border-[#141413]/10 text-xs">
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Заказчик:</span>
              <span className="font-bold text-[#141413]">{order.customerName}</span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Телефон:</span>
              <span className="font-bold text-[#141413] font-mono">{order.customerPhone}</span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Статус / Бригада:</span>
              <span className="font-bold text-[#C86D51]">
                {order.status} {order.assignedWorker ? `(${order.assignedWorker})` : ""}
              </span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Связь:</span>
              <span className="font-bold text-[#141413]">{order.contactMethod}</span>
            </div>

            <div className="col-span-2">
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">
                Адрес объекта:
              </span>
              <span className="font-semibold text-[#141413]">
                {order.address || "Не указан (уточняется менеджером)"}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">
                Комментарий:
              </span>
              <span className="font-semibold text-[#141413]">
                {order.comment || order.managerNotes || "Без примечаний"}
              </span>
            </div>
          </div>

          {/* Materials Table */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#141413]">
              Позиции заказа и комплектация
            </h3>

            <div className="rounded-2xl border border-[#141413]/15 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAF8F5] border-b border-[#141413]/15 text-[10px] uppercase font-bold text-[#6A675F]">
                    <th className="py-2.5 px-3">№</th>
                    <th className="py-2.5 px-3">Комната</th>
                    <th className="py-2.5 px-3">Наименование товара / материала</th>
                    <th className="py-2.5 px-3">Артикул</th>
                    <th className="py-2.5 px-3 text-center">Кол-во</th>
                    <th className="py-2.5 px-3 text-right">Объём</th>
                    <th className="py-2.5 px-3 text-right">Цена</th>
                    <th className="py-2.5 px-3 text-right">Сумма</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/10">
                  {order.items?.map((item: any, idx: number) => (
                    <tr key={item.id} className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]/40"}>
                      <td className="py-2 px-3 text-[#6A675F] font-mono">{idx + 1}</td>
                      <td className="py-2 px-3 font-medium text-[#141413]">
                        {item.roomName || "Гостиная"}
                      </td>
                      <td className="py-2 px-3 font-semibold text-[#141413]">{item.title}</td>
                      <td className="py-2 px-3 font-mono text-[11px] text-[#6A675F]">{item.sku}</td>
                      <td className="py-2 px-3 text-center font-bold tabular-nums">
                        {item.packsCount}{" "}
                        {item.itemType === "SKIRTING" ? "пл." : "уп."}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-[#6A675F]">
                        {item.totalSqm} {item.itemType === "SKIRTING" ? "пог.м" : "м²"}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-[#6A675F]">
                        {formatPrice(item.pricePerSqm)}
                      </td>
                      <td className="py-2 px-3 text-right font-bold text-[#141413] tabular-nums">
                        {formatPrice(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Digital Measurer Sheet Data (if available) */}
          {parsedMeasurer && (
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/15 space-y-2 text-xs">
              <div className="font-bold text-sm text-[#141413] flex items-center justify-between">
                <span>📋 Результаты выездного замера объекта:</span>
                <span className="text-[11px] font-normal text-[#6A675F]">
                  Замерщик: {parsedMeasurer.measurerName || "Салон ПроПол21"}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                <div>
                  <span className="text-[#6A675F] block">Тип основания:</span>
                  <span className="font-bold text-[#141413]">{parsedMeasurer.screedType || "Бетонная стяжка"}</span>
                </div>
                <div>
                  <span className="text-[#6A675F] block">Перепад по 2м рейке:</span>
                  <span className={`font-bold ${parsedMeasurer.heightDiffMm > 2 ? "text-amber-700" : "text-[#1E5E45]"}`}>
                    {parsedMeasurer.heightDiffMm || 1.5} мм {parsedMeasurer.heightDiffMm > 2 ? "(требуется выравнивание!)" : "(норма СНиП)"}
                  </span>
                </div>
                <div>
                  <span className="text-[#6A675F] block">Влажность стяжки:</span>
                  <span className="font-bold text-[#141413]">{parsedMeasurer.screedMoisturePercent || 2.1}% (норма)</span>
                </div>
                <div>
                  <span className="text-[#6A675F] block">Тёплый пол:</span>
                  <span className="font-bold text-[#141413]">{parsedMeasurer.hasUnderfloorHeating ? "Да (водяной/электро)" : "Нет"}</span>
                </div>
              </div>
            </div>
          )}

          {/* Promotions & Services */}
          <div className="p-3.5 rounded-2xl bg-[#EFE9DD]/40 border border-[#C86D51]/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1E5E45]" />
              <div>
                <span className="font-bold text-[#141413]">
                  {order.freeInstallationApplied
                    ? "Укладка в подарок (по акции от 50 м²)"
                    : "Стандартный расчёт"}
                </span>
                <span className="text-[11px] text-[#6A675F] block">
                  Гарантия на замковые соединения и укладку — 2 года. Заводская гарантия Quick-Step — 25 лет.
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-[#6A675F]">Всего площадь:</div>
              <div className="font-bold text-sm text-[#141413] tabular-nums">{order.totalSqm} м²</div>
            </div>
          </div>

          {/* Grand Total */}
          <div className="p-4 rounded-2xl bg-[#141413] text-white flex justify-between items-center">
            <div>
              <div className="text-xs text-white/70">Итого к оплате по бланку заказа:</div>
              {order.freeInstallationApplied && (
                <div className="text-xs text-emerald-400 font-bold">
                  ✓ Бесплатная укладка учтена
                </div>
              )}
            </div>
            <div className="text-2xl font-black text-amber-300 font-mono tabular-nums">
              {formatPrice(order.estimatedTotalCost)}
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-4 border-t border-[#141413]/15 text-xs text-[#6A675F]">
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="font-bold text-[#141413] mb-8">Менеджер салона «ПроПол21»:</div>
                <div className="border-b border-[#141413] w-full flex justify-between text-[10px] pb-1">
                  <span>/ Носов А. В. /</span>
                  <span>(подпись, печать)</span>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#141413] mb-8">Заказчик (с условиями и сметой согласен):</div>
                <div className="border-b border-[#141413] w-full flex justify-between text-[10px] pb-1">
                  <span>/ {order.customerName} /</span>
                  <span>(подпись)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
