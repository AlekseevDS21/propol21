"use client";

import React from "react";
import { Star, ShieldCheck, CheckCircle2, MessageSquare, ExternalLink } from "lucide-react";

interface ReviewsSectionProps {
  reviews: any[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <section className="py-12 lg:py-16 bg-white border-t border-[#141413]/8" id="reviews">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#1E5E45] uppercase tracking-wider mb-1">
              <span>Честные отзывы</span>
              <span>•</span>
              <span>Рейтинг 5.0 на Яндекс.Картах</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
              Что говорят покупатели из Чебоксар
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6A675F] max-w-md">
            Мы гордимся тем, что более 60% новых клиентов приходят к нам по рекомендациям соседей и друзей.
          </p>
        </div>

        {/* 2-Column Layout: Reviews Highlights + Official Yandex Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Rating Badge & Selected Customer Reviews */}
          <div className="lg:col-span-6 space-y-4">
            {/* Rating Summary Card */}
            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#141413]/8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-16 h-16 rounded-2xl bg-[#1E5E45] text-white flex flex-col items-center justify-center font-black">
                  <span className="text-2xl leading-none">5.0</span>
                  <div className="flex text-amber-300 text-[10px] mt-0.5">
                    {"★".repeat(5)}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#141413]">
                    Высшая оценка на Яндекс Картах
                  </h3>
                  <p className="text-xs text-[#6A675F] mt-0.5">
                    Официальный профиль салона «ПроПол21» (ТСК «Чувашгосснаб»)
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#1E5E45] font-semibold mt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>100% реальные отзывы подтверждённых покупателей</span>
                  </div>
                </div>
              </div>

              <a
                href="https://yandex.ru/maps/org/propol21/175461234971/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white border border-[#141413]/10 hover:border-[#141413]/25 text-xs font-bold text-[#141413] flex items-center gap-1.5 shrink-0 shadow-2xs transition-colors"
              >
                <span>Оставить отзыв</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C86D51]" />
              </a>
            </div>

            {/* Selected Reviews Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {reviews.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8 flex flex-col justify-between space-y-3 hover:border-[#141413]/15 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {[...Array(r.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white text-[#6A675F] border border-[#141413]/6">
                        {r.source === "YANDEX" ? "Яндекс" : r.source === "2GIS" ? "2ГИС" : "VK"}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#141413] leading-relaxed line-clamp-4">
                      «{r.text}»
                    </p>
                  </div>

                  <div className="border-t border-[#141413]/6 pt-2 text-[10px] text-[#6A675F] flex items-center justify-between">
                    <span className="font-bold text-[#141413]">{r.authorName}</span>
                    <span>{r.authorCity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Exact Yandex Maps Reviews Widget */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[560px] rounded-3xl overflow-hidden border border-[#141413]/10 shadow-lg bg-white p-2 sm:p-3">
              <div
                style={{
                  width: "100%",
                  height: "760px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <iframe
                  title="Отзывы клиентов о салоне ПроПол21 на Яндекс Картах"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "1px solid #e6e6e6",
                    borderRadius: "16px",
                    boxSizing: "border-box",
                  }}
                  src="https://yandex.ru/maps-reviews-widget/175461234971?comments"
                />
                <a
                  href="https://yandex.ru/maps/org/propol21/175461234971/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    boxSizing: "border-box",
                    textDecoration: "none",
                    color: "#b3b3b3",
                    fontSize: "10px",
                    fontFamily: "YS Text,sans-serif",
                    padding: "0 20px",
                    position: "absolute",
                    bottom: "8px",
                    width: "100%",
                    textAlign: "center",
                    left: "0",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "block",
                    maxHeight: "14px",
                    whiteSpace: "nowrap",
                  }}
                >
                  ПроПол21 на карте Чебоксар — Яндекс Карты
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
