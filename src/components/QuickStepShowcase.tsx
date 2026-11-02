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
                className="group relative p-4 rounded-2xl bg-white border border-[#141413]/10 shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all"
              >
                <div className="aspect-[3/4] rounded-xl bg-[#FAF8F5] border border-dashed border-[#141413]/15 flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center">
                    <Award className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="font-black text-sm text-[#141413]">
                      СЕРТИФИКАТ ПАРТНЁРА
                    </div>
                    <div className="text-[11px] text-[#6A675F] mt-0.5">
                      ООО «Юнилин Дистрибьюшн» (Quick-Step Russia)
                    </div>
                  </div>
                  <div className="text-[10px] text-[#1E5E45] font-bold px-2 py-0.5 rounded bg-[#EBF5F0]">
                    Действителен до 31.12.2026
                  </div>
                  <span className="text-xs font-bold text-[#C86D51] group-hover:underline">
                    Нажмите для просмотра →
                  </span>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#141413]/8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1E5E45]" />
                <h3 className="font-bold text-sm text-[#141413]">
                  Официальный сертификат партнёра Quick-Step
                </h3>
              </div>
              <button
                onClick={() => setCertModalOpen(false)}
                className="p-1 rounded-lg hover:bg-black/5 text-[#6A675F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 text-center space-y-4">
              <Award className="w-16 h-16 mx-auto text-[#1E5E45]" />
              <div className="space-y-1">
                <div className="font-black text-base text-[#141413]">
                  САЛОН «ПроПол21» (ИП Носов А. В.)
                </div>
                <div className="text-xs text-[#6A675F]">
                  Официальный торговый представитель продукции брендов Quick-Step и Clix Floor на территории Чувашской Республики
                </div>
              </div>

              <div className="text-[11px] text-[#1E5E45] font-semibold bg-[#EBF5F0] py-2 px-3 rounded-xl border border-[#1E5E45]/20">
                Статус авторизованного партнёра подтверждён на 2026 год
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setCertModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#141413] hover:bg-black/5"
              >
                Закрыть
              </button>
              <a
                href="/docs/quickstep-official-partner-certificate.pdf"
                download
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#1E5E45] text-white flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Скачать PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
