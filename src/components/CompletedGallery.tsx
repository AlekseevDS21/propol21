"use client";

import React, { useState } from "react";
import { MapPin, Layers, Gift, Eye, X, CheckCircle2 } from "lucide-react";

interface CompletedGalleryProps {
  galleryItems: any[];
}

export default function CompletedGallery({ galleryItems }: CompletedGalleryProps) {
  const [activeItem, setActiveItem] = useState<any | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");

  const categories = [
    { id: "ALL", label: "Все работы" },
    { id: "laminat", label: "Ламинат" },
    { id: "quartz-vinyl", label: "Кварц-винил SPC" },
    { id: "linoleum", label: "Линолеум" },
    { id: "accessories", label: "Комплектующие & Шоу-рум" },
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (selectedFilter === "ALL") return true;
    return item.categorySlug === selectedFilter;
  });

  return (
    <section className="py-12 lg:py-16 bg-[#FAF8F5]" id="gallery">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-1">
              <span>Портфолио мастеров</span>
              <span>•</span>
              <span>Чебоксары и Чувашия</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
              Галерея выполненных работ
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6A675F] max-w-md">
            Реальные фото уложенных полов в квартирах и коттеджах. Закажите от 50 м² и получите такую же
            безупречную укладку в подарок!
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedFilter(c.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                selectedFilter === c.id
                  ? "bg-[#141413] text-white shadow-xs"
                  : "bg-white text-[#6A675F] hover:text-[#141413] border border-[#141413]/8"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#141413]/8 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
                {item.areaSqm && item.areaSqm >= 50 && (
                  <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#1E5E45] text-white text-[10px] font-bold shadow-xs flex items-center gap-1">
                    <Gift className="w-3 h-3" />
                    Укладка в подарок
                  </div>
                )}
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-[#C86D51] font-semibold">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="line-clamp-1">{item.location}</span>
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-[#141413] mt-0.5 line-clamp-1">
                    {item.title}
                  </h3>
                </div>

                <div className="text-[11px] text-[#6A675F] line-clamp-1 border-t border-[#141413]/6 pt-2">
                  {item.materialUsed}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            <div className="relative aspect-[16/10] bg-black">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full h-full object-contain bg-black"
              />
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#C86D51] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {activeItem.location}
                </span>
                {activeItem.areaSqm && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EFE9DD] text-[#141413]">
                    Площадь: {activeItem.areaSqm} м²
                  </span>
                )}
              </div>

              <h3 className="text-lg font-black text-[#141413]">{activeItem.title}</h3>
              <p className="text-xs sm:text-sm text-[#6A675F] leading-relaxed">
                {activeItem.description}
              </p>

              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#141413]/6 text-xs text-[#141413]">
                <strong className="text-[#C86D51]">Использованные материалы: </strong>
                {activeItem.materialUsed}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
