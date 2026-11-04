"use client";

import React, { useState, useEffect } from "react";
import { X, Printer, QrCode, Sparkles, Gift, ShieldCheck, MapPin, Phone } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { generateQrDataUrl } from "@/lib/qr";

interface ShowroomPriceTagModalProps {
  products: any[];
  isOpen: boolean;
  onClose: () => void;
}

export default function ShowroomPriceTagModal({
  products,
  isOpen,
  onClose,
}: ShowroomPriceTagModalProps) {
  const [tagFormat, setTagFormat] = useState<"A5" | "A6">("A5");
  const [qrCodes, setQrCodes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && products.length > 0) {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "https://propol21.ru";

      const loadQrs = async () => {
        const map: Record<string, string> = {};
        for (const p of products) {
          const directUrl = `${origin}/#catalog?product=${encodeURIComponent(
            p.sku
          )}&calc=open`;
          map[p.id] = await generateQrDataUrl(directUrl);
        }
        setQrCodes(map);
      };

      loadQrs();
    }
  }, [isOpen, products]);

  if (!isOpen || products.length === 0) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex justify-center p-2 sm:p-6 print:p-0 print:bg-white print:fixed print:inset-0">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto print:shadow-none print:rounded-none print:max-w-none print:w-full print:border-none">
        {/* Top Control Bar (Hidden on print) */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#141413] text-white flex items-center justify-center font-black text-sm">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#141413]">
                Печать ценников с QR-кодом для шоурума
              </h2>
              <p className="text-xs text-[#6A675F]">
                Выбрано товаров: {products.length} шт. • Готово к размещению на стендах
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center p-1 rounded-xl bg-white border border-[#141413]/10 text-xs font-bold">
              <button
                type="button"
                onClick={() => setTagFormat("A5")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  tagFormat === "A5"
                    ? "bg-[#141413] text-white"
                    : "text-[#6A675F] hover:text-[#141413]"
                }`}
              >
                Формат A5
              </button>
              <button
                type="button"
                onClick={() => setTagFormat("A6")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  tagFormat === "A6"
                    ? "bg-[#141413] text-white"
                    : "text-[#6A675F] hover:text-[#141413]"
                }`}
              >
                Формат A6 (Компакт)
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="py-2 px-4 rounded-xl font-bold bg-[#C86D51] hover:bg-[#B4583D] text-white text-xs flex items-center gap-2 shadow-sm transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Печать ценников</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE CARDS CONTAINER */}
        <div className="p-6 sm:p-8 space-y-8 bg-white print:p-0 print:space-y-0">
          <div
            className={`grid gap-6 print:gap-4 ${
              tagFormat === "A5"
                ? "grid-cols-1 md:grid-cols-2 print:grid-cols-2"
                : "grid-cols-2 md:grid-cols-3 print:grid-cols-3"
            }`}
          >
            {products.map((p) => {
              const packPrice = Math.round(Number(p.pricePerSqm) * (Number(p.packSqm) || 2.0));
              const qrUrl = qrCodes[p.id];

              return (
                <div
                  key={p.id}
                  className={`relative bg-white rounded-3xl border-2 border-[#141413] p-5 sm:p-6 flex flex-col justify-between overflow-hidden print:rounded-2xl print:border-2 print:border-black print:p-4 print:break-inside-avoid ${
                    tagFormat === "A5" ? "min-h-[360px]" : "min-h-[290px]"
                  }`}
                >
                  {/* Top: Salon & Brand */}
                  <div>
                    <div className="flex items-center justify-between border-b border-[#141413]/15 pb-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <img
                          src="/images/logo.png"
                          alt="ПроПол21"
                          className="h-6 w-auto object-contain"
                        />
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-black text-[#141413]">
                          {p.brand?.name || "Quick-Step"}
                        </span>
                        <span className="text-[10px] text-[#6A675F] block font-mono">
                          Арт. {p.sku}
                        </span>
                      </div>
                    </div>

                    {/* Product Name */}
                    <h3
                      className={`font-black text-[#141413] line-clamp-2 leading-tight ${
                        tagFormat === "A5" ? "text-base sm:text-lg" : "text-sm"
                      }`}
                    >
                      {p.title}
                    </h3>

                    {/* Promo Banner */}
                    <div className="mt-2.5 p-2 rounded-xl bg-[#EFE9DD]/60 border border-[#C86D51]/30 flex items-center gap-2">
                      <Gift className="w-4 h-4 text-[#C86D51] shrink-0" />
                      <div className="text-[10px] font-bold text-[#141413] leading-tight">
                        🎁 Укладка в подарок от 50 м²!
                        <span className="text-[#6A675F] block font-normal text-[9px]">
                          Экономия от 15 000 ₽ на монтаже
                        </span>
                      </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] text-[#6A675F]">
                      <div>
                        Класс: <strong className="text-[#141413]">{p.wearClass || "33 класс"}</strong>
                      </div>
                      <div>
                        Толщина:{" "}
                        <strong className="text-[#141413]">
                          {p.thicknessMm ? `${p.thicknessMm} мм` : "8 мм"}
                        </strong>
                      </div>
                      <div>
                        Водостойкость:{" "}
                        <strong className="text-[#1E5E45]">
                          {p.waterResistance || "Водостойкий"}
                        </strong>
                      </div>
                      <div>
                        Фаска: <strong className="text-[#141413]">{p.bevel || "4V"}</strong>
                      </div>
                      <div className="col-span-2">
                        В упаковке:{" "}
                        <strong className="text-[#141413]">
                          {p.packSqm} м²
                        </strong>
                        {packPrice > 0 && (
                          <span className="text-[#6A675F]">
                            {" "}
                            ({formatPrice(packPrice)} / уп.)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Big Price & QR Code */}
                  <div className="mt-4 pt-3 border-t-2 border-[#141413] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] text-[#6A675F] uppercase font-bold">
                        Цена за м²:
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-[#141413] tabular-nums tracking-tight">
                        {formatPrice(p.pricePerSqm)}
                        <span className="text-xs font-normal text-[#6A675F] ml-1">/ м²</span>
                      </div>
                      {p.oldPricePerSqm && (
                        <div className="text-xs text-[#6A675F] line-through tabular-nums">
                          {formatPrice(p.oldPricePerSqm)} / м²
                        </div>
                      )}
                    </div>

                    {/* Interactive QR-code */}
                    <div className="flex flex-col items-center shrink-0">
                      {qrUrl ? (
                        <img
                          src={qrUrl}
                          alt="QR-код товара"
                          className="w-16 h-16 sm:w-18 sm:h-18 p-1 rounded-xl bg-white border border-[#141413]"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                          <QrCode className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      <span className="text-[8px] font-bold text-[#C86D51] mt-1 text-center whitespace-nowrap">
                        Калькулятор в телефоне 📱
                      </span>
                    </div>
                  </div>

                  {/* Salon Footer Note */}
                  <div className="mt-2 text-[8px] text-[#6A675F] flex justify-between border-t border-[#141413]/10 pt-1">
                    <span>Складской пр-д, 6, оф. 36/2</span>
                    <span>тел: +7 (8352) 60-91-60</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
