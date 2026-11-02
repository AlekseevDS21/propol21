"use client";

import React from "react";
import { Star, ShieldCheck, CheckCircle2 } from "lucide-react";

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
              <span>Рейтинг 5.0 на Яндекс.Картах и 2ГИС</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
              Что говорят покупатели из Чебоксар
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6A675F] max-w-md">
            Мы гордимся тем, что более 60% новых клиентов приходят к нам по рекомендациям соседей и друзей.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8 flex flex-col justify-between space-y-4 hover:border-[#141413]/15 transition-all"
            >
              <div className="space-y-3">
                {/* Rating & Source badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(r.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-[#141413]/10 text-[#6A675F]">
                    {r.source === "YANDEX" ? "Яндекс.Карты" : r.source === "2GIS" ? "2ГИС" : "ВКонтакте"}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs text-[#141413] leading-relaxed line-clamp-6">
                  «{r.text}»
                </p>
              </div>

              {/* Author Details */}
              <div className="border-t border-[#141413]/8 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-[#141413]">{r.authorName}</h4>
                    <p className="text-[10px] text-[#6A675F]">{r.authorCity}</p>
                  </div>
                  <span className="text-[10px] text-[#6A675F]">{r.dateText}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
