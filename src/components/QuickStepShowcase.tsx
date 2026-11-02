"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Award,
  Download,
  CheckCircle2,
  VolumeX,
  Lock,
  Droplets,
  Flame,
  FileText,
  X,
} from "lucide-react";

export default function QuickStepShowcase() {
  const [certModalOpen, setCertModalOpen] = useState(false);

  return (
    <section className="py-12 lg:py-16 bg-white border-y border-[#141413]/8" id="quickstep-partner">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Partnership Banner */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#FAF8F5] border border-[#141413]/10 relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E5E45]/5 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E5E45] text-white text-xs font-bold shadow-xs">
                <ShieldCheck className="w-4 h-4" />
                Официальный продавец с 2020 года
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
                Мы — официальный партнёр <span className="text-[#1E5E45]">Quick-Step</span>
              </h2>

              <p className="text-sm sm:text-base text-[#6A675F] leading-relaxed">
                Наша компания является официальным продавцом Quick-Step (ведущего европейского бренда
                напольных покрытий концерна Unilin) на территории РФ с 2020 года. Quick-Step строго
                следит за своими партнёрами: ценообразованием, квалификацией укладчиков, сервисным
                обслуживанием и стандартами качества. Каждый год своей безупречной работой в Чувашии мы
                подтверждаем и продлеваем официальное партнёрство.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-[#1E5E45] hover:bg-[#164734] text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-sm"
                >
                  <FileText className="w-4 h-4" />
                  <span>Посмотреть сертификат партнёра</span>
                </button>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413] px-3 py-2 rounded-xl bg-white border border-[#141413]/10">
                  <Award className="w-4 h-4 text-[#C86D51]" />
                  <span>Заводская гарантия 25 лет</span>
                </div>
              </div>
            </div>

            {/* Certificate Preview Card */}
            <div className="lg:col-span-4">
              <div
                onClick={() => setCertModalOpen(true)}
                className="group relative p-3 rounded-2xl bg-white border border-[#141413]/10 shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#141413]/10">
                  <img
                    src="/images/certificates/qs_certificate_2025.jpg"
                    alt="Официальный сертификат партнёра Quick-Step Россия — салон ПроПол21"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#EFE9DD] bg-[#1E5E45]/80 backdrop-blur-xs px-2 py-0.5 rounded w-fit mb-1.5 flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Официальный документ
                    </span>
                    <div className="font-black text-sm text-white">
                      СЕРТИФИКАТ ПАРТНЁРА 2025–2026
                    </div>
                    <div className="text-[11px] text-white/80 mt-0.5">
                      ООО «Юнилин Дистрибьюшн» (Quick-Step)
                    </div>
                    <span className="text-xs font-bold text-[#E6937A] mt-2 flex items-center gap-1 group-hover:underline">
                      Открыть сертификат в полный размер →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Underlayment Quick-Step «Тихий дом» Diagram & Benefits */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#FAF8F5] border border-[#141413]/10">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold text-[#C86D51] uppercase tracking-wider">
              Сердце идеального пола
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#141413]">
              Фирменная подложка Quick-Step «Тихий дом»
            </h3>
            <p className="text-xs sm:text-sm text-[#6A675F]">
              Не экономьте 50 рублей на метре: правильная подложка бережёт замки ламината и обеспечивает
              тишину в квартире на десятилетия.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Benefit 1 */}
            <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#C86D51]/10 text-[#C86D51] flex items-center justify-center">
                <VolumeX className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#141413]">
                Шумоизоляция до 21 dB
              </h4>
              <p className="text-[11px] text-[#6A675F] leading-relaxed">
                Гасит цоканье каблуков и когтей питомцев. Ваши соседи снизу скажут спасибо за тишину.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#141413]">
                Защита замков Uniclic
              </h4>
              <p className="text-[11px] text-[#6A675F] leading-relaxed">
                Постоянная упругость при сжатии (CS &gt; 200 кПа). Замки не обламываются и не скрипят под шкафами.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#141413]/10 text-[#141413] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#141413]">
                Компенсация стяжки до 2 мм
              </h4>
              <p className="text-[11px] text-[#6A675F] leading-relaxed">
                Сглаживает микронеровности и песчинки на бетонном основании без дорогостоящего наливного пола.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <Droplets className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#141413]">
                Влагозащитная мембрана
              </h4>
              <p className="text-[11px] text-[#6A675F] leading-relaxed">
                Интегрированный гидробарьер блокирует остаточную влажность бетона в новостройках.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#141413]">
                Для тёплого пола
              </h4>
              <p className="text-[11px] text-[#6A675F] leading-relaxed">
                Минимальное термосопротивление: тепло свободно и равномерно прогревает ламинат.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {certModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#141413]/8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1E5E45]" />
                <h3 className="font-bold text-sm text-[#141413]">
                  Официальный сертификат партнёра Quick-Step
                </h3>
              </div>
              <button
                onClick={() => setCertModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-black/5 text-[#6A675F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#141413]/10 shadow-inner flex items-center justify-center">
                <img
                  src="/images/certificates/qs_certificate_2025.jpg"
                  alt="Оригинал сертификата официального партнёра Quick-Step ИП Носов А.В. Салон ПроПол21"
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/8 text-xs text-[#6A675F] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <strong className="text-[#141413]">ИП Носов А. В. / Салон «ПроПол21»</strong>
                  <div>Официальный продавец Quick-Step и Clix Floor (ООО «Юнилин Дистрибьюшн»)</div>
                </div>
                <span className="text-[11px] text-[#1E5E45] font-bold px-2.5 py-1 rounded-md bg-[#EBF5F0] shrink-0">
                  Действителен на 2025–2026 гг.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#141413]/8">
              <button
                onClick={() => setCertModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#141413] hover:bg-black/5 transition-colors"
              >
                Закрыть
              </button>
              <a
                href="/images/certificates/qs_certificate_2025.jpg"
                download="quickstep-partner-certificate-propol21.jpg"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#1E5E45] hover:bg-[#164834] text-white flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Скачать оригинал</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
