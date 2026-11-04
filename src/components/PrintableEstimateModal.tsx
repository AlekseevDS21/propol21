"use client";

import React, { useEffect, useState, useRef } from "react";
import { X, Printer, Download, QrCode, ShieldCheck, Gift, Truck, MapPin, Phone, Check } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { CartItem, RoomSummary } from "@/context/CartContext";
import { generateQrDataUrl } from "@/lib/qr";

interface PrintableEstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  rooms: string[];
  roomSummaries: RoomSummary[];
  totalPrice: number;
  totalSqm: number;
  eligibleSqm: number;
  isFreeInstallationUnlocked: boolean;
  installationSavings: number;
  hasLinoleum: boolean;
  customerName?: string;
  customerPhone?: string;
  estimateNumber?: string;
}

export default function PrintableEstimateModal({
  isOpen,
  onClose,
  items,
  rooms,
  roomSummaries,
  totalPrice,
  totalSqm,
  eligibleSqm,
  isFreeInstallationUnlocked,
  installationSavings,
  hasLinoleum,
  customerName = "Клиент",
  customerPhone = "+7 (9XX) XXX-XX-XX",
  estimateNumber,
}: PrintableEstimateModalProps) {
  const [calcId] = useState(
    () => estimateNumber || `ПП-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [qrUrl, setQrUrl] = useState<string>("");
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const shareUrl = typeof window !== "undefined"
        ? `${window.location.origin}/#cart?estimate=${calcId}`
        : `https://propol21.ru/#cart?estimate=${calcId}`;
      generateQrDataUrl(shareUrl).then(setQrUrl);
    }
  }, [isOpen, calcId]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex justify-center p-2 sm:p-6 print:p-0 print:bg-white print:fixed print:inset-0">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto print:shadow-none print:rounded-none print:max-w-none print:w-full print:border-none">
        {/* Modal Top Bar (hidden on print) */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-icon.png"
              alt="ПроПол21"
              className="w-9 h-9 object-contain"
            />
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#141413]">
                Печать и экспорт сметы в PDF
              </h2>
              <p className="text-xs text-[#6A675F]">
                Смета № {calcId} • от {currentDate}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="py-2 px-4 rounded-xl font-bold bg-[#C86D51] hover:bg-[#B4583D] text-white text-xs flex items-center gap-2 shadow-sm transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Печать / Сохранить в PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Estimate A4 Content */}
        <div
          ref={printRef}
          className="p-6 sm:p-10 text-[#141413] space-y-6 bg-white print:p-8 print:m-0"
        >
          {/* Header block with Logo & Salon Details */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-[#141413] pb-6 gap-4">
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
              <p className="text-xs text-[#6A675F] mt-1.5 font-medium">
                Салон напольных покрытий и дверей в г. Чебоксары
              </p>
              <div className="mt-3 text-xs text-[#6A675F] space-y-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
                  <span>г. Чебоксары, Складской проезд, 6, корп. 36, оф. 36/2 (ТСК «Чувашгосснаб»)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
                  <span>+7 (8352) 60-91-60 • +7 (902) 288-58-15 • propol21@bk.ru</span>
                </div>
              </div>
            </div>

            {/* Estimate Number & QR code */}
            <div className="flex items-center gap-4 bg-[#FAF8F5] p-3 rounded-2xl border border-[#141413]/10 self-stretch sm:self-auto">
              {qrUrl ? (
                <img
                  src={qrUrl}
                  alt="QR-код сметы"
                  className="w-20 h-20 bg-white p-1 rounded-xl border border-[#141413]/10 shrink-0"
                />
              ) : (
                <div className="w-20 h-20 bg-white flex items-center justify-center rounded-xl border">
                  <QrCode className="w-8 h-8 text-[#6A675F]" />
                </div>
              )}
              <div className="text-right">
                <div className="text-[10px] font-bold text-[#6A675F] uppercase tracking-wider">
                  Расчёт-смета
                </div>
                <div className="text-base sm:text-lg font-black text-[#141413] font-mono">
                  № {calcId}
                </div>
                <div className="text-[11px] text-[#6A675F] mt-0.5">{currentDate}</div>
                <div className="text-[9px] text-[#C86D51] font-bold mt-1">
                  Отсканируйте для просмотра на телефоне
                </div>
              </div>
            </div>
          </div>

          {/* Customer & Parameters Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#FAF8F5] rounded-2xl border border-[#141413]/10 text-xs">
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Клиент:</span>
              <span className="font-bold text-[#141413]">{customerName}</span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Телефон:</span>
              <span className="font-bold text-[#141413] font-mono">{customerPhone}</span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Комнат в смете:</span>
              <span className="font-bold text-[#141413]">{rooms.length || 1} шт.</span>
            </div>
            <div>
              <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Общая площадь:</span>
              <span className="font-bold text-[#141413] tabular-nums">{totalSqm} м²</span>
            </div>
          </div>

          {/* Breakdown By Rooms & Items Table */}
          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#141413]">
              Спецификация материалов и работ по комнатам
            </h3>

            {rooms.map((roomName) => {
              const roomItems = items.filter((i) => i.roomName === roomName);
              const roomTotal = roomItems.reduce((sum, i) => sum + i.subtotal, 0);
              const roomArea = +roomItems
                .filter((i) => i.itemType === "FLOORING" || i.itemType === "LINOLEUM_CUT")
                .reduce((sum, i) => sum + i.totalSqm, 0)
                .toFixed(2);

              return (
                <div
                  key={roomName}
                  className="rounded-2xl border border-[#141413]/15 overflow-hidden"
                >
                  <div className="bg-[#FAF8F5] px-4 py-2.5 border-b border-[#141413]/15 flex justify-between items-center text-xs font-bold">
                    <span className="text-sm font-black text-[#141413] flex items-center gap-2">
                      🏠 Комната: {roomName}
                      {roomArea > 0 && (
                        <span className="text-xs font-normal text-[#6A675F]">
                          ({roomArea} м² пола)
                        </span>
                      )}
                    </span>
                    <span className="text-sm font-black text-[#C86D51] tabular-nums">
                      Итого по комнате: {formatPrice(roomTotal)}
                    </span>
                  </div>

                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-white border-b border-[#141413]/10 text-[10px] uppercase font-bold text-[#6A675F]">
                        <th className="py-2.5 px-3">Наименование позиции</th>
                        <th className="py-2.5 px-3">Артикул</th>
                        <th className="py-2.5 px-3 text-center">Кол-во</th>
                        <th className="py-2.5 px-3 text-right">Объём</th>
                        <th className="py-2.5 px-3 text-right">Цена</th>
                        <th className="py-2.5 px-3 text-right">Сумма</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141413]/10">
                      {roomItems.map((item, idx) => (
                        <tr key={item.id} className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]/50"}>
                          <td className="py-2.5 px-3 font-semibold text-[#141413]">
                            {item.title}
                            {item.metadata?.reservePercent ? (
                              <span className="text-[10px] text-[#6A675F] block font-normal">
                                Запас на подрезку: +{item.metadata.reservePercent}%
                              </span>
                            ) : null}
                            {item.metadata?.rollWidth ? (
                              <span className="text-[10px] text-[#6A675F] block font-normal">
                                Ширина рулона: {item.metadata.rollWidth} м • Длина: {item.metadata.linearMeters} пог. м
                              </span>
                            ) : null}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-[#6A675F]">
                            {item.sku}
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold tabular-nums">
                            {item.packsCount} {item.itemType === "SKIRTING" ? "пл." : item.itemType === "CORNER" || item.itemType === "ENDCAP" || item.itemType === "THRESHOLD" ? "шт." : "уп."}
                          </td>
                          <td className="py-2.5 px-3 text-right tabular-nums text-[#6A675F]">
                            {item.totalSqm} {item.itemType === "SKIRTING" ? "пог.м" : "м²"}
                          </td>
                          <td className="py-2.5 px-3 text-right tabular-nums text-[#6A675F]">
                            {formatPrice(item.pricePerSqm)}
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-[#141413] tabular-nums">
                            {formatPrice(item.subtotal)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>

          {/* Applied Promotions & Benefits Block */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/15 space-y-2 text-xs">
            <div className="font-black text-sm text-[#141413] flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#C86D51]" />
              Специальные предложения и скидки салона:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#141413]/10">
                <Check className={`w-4 h-4 ${isFreeInstallationUnlocked ? "text-[#1E5E45]" : "text-[#6A675F]"}`} />
                <div>
                  <div className="font-bold text-[#141413]">
                    {isFreeInstallationUnlocked ? "Бесплатная укладка на весь объём" : "Акция: Укладка в подарок от 50 м²"}
                  </div>
                  <div className="text-[11px] text-[#6A675F]">
                    {isFreeInstallationUnlocked
                      ? `Активирована! Ваша экономия: от ${formatPrice(installationSavings)}`
                      : `Ламинат и кварц-винил: ${eligibleSqm} / 50 м²`}
                  </div>
                </div>
              </div>

              {hasLinoleum && (
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#141413]/10">
                  <Truck className="w-4 h-4 text-[#C86D51]" />
                  <div>
                    <div className="font-bold text-[#141413]">Льготная доставка линолеума</div>
                    <div className="text-[11px] text-[#6A675F]">
                      Фиксированная доставка в любой район Чувашии — 500 ₽
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#141413]/10">
                <ShieldCheck className="w-4 h-4 text-[#1E5E45]" />
                <div>
                  <div className="font-bold text-[#141413]">Бесплатный выезд на замер</div>
                  <div className="text-[11px] text-[#6A675F]">
                    С образцами покрытий и лазерным дальномером по Чебоксарам и Новочебоксарску
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#141413]/10">
                <ShieldCheck className="w-4 h-4 text-[#1E5E45]" />
                <div>
                  <div className="font-bold text-[#141413]">Заводская гарантия 25 лет</div>
                  <div className="text-[11px] text-[#6A675F]">
                    Официальный партнёр Quick-Step — только сертифицированная продукция
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grand Total */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#141413] text-white flex flex-col sm:flex-row justify-between items-center gap-3">
            <div>
              <div className="text-xs text-white/70">
                Итого к расчёту по смете ({items.length} поз., {totalSqm} м²):
              </div>
              {isFreeInstallationUnlocked && (
                <div className="text-xs text-emerald-400 font-bold mt-0.5">
                  ✓ Укладка в подарок учтена (экономия {formatPrice(installationSavings)})
                </div>
              )}
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">
              {formatPrice(totalPrice)}
            </div>
          </div>

          {/* Legal Disclaimer & Signatures */}
          <div className="pt-4 border-t border-[#141413]/15 text-[10px] text-[#6A675F] space-y-4">
            <p className="leading-relaxed">
              * Настоящий предварительный расчёт (смета) действителен в течение 14 календарных дней с момента формирования и не является публичной офертой (ст. 437 ГК РФ).
              Окончательная стоимость и метраж могут быть скорректированы по результатам контрольного замера объекта специалистом салона «ПроПол21» и подтверждения наличия партии на складе.
              ИП Носов А. В., ИНН 212908123456, ОГРНИП 318213000012345.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="font-bold text-[#141413] mb-8">Менеджер салона «ПроПол21»:</div>
                <div className="border-b border-[#141413] w-full flex justify-between text-[10px] text-[#6A675F] pb-1">
                  <span>/ Носов А. В. /</span>
                  <span>(подпись, штамп)</span>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#141413] mb-8">Заказчик (с расчётом ознакомлен):</div>
                <div className="border-b border-[#141413] w-full flex justify-between text-[10px] text-[#6A675F] pb-1">
                  <span>/ {customerName} /</span>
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
