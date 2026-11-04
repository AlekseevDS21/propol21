"use client";

import React from "react";
import { Sparkles, Layers, ShieldCheck, Flame, Compass, Package } from "lucide-react";

export interface CategoryFilterItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon?: React.ReactNode;
  badge?: string;
  isHot?: boolean;
  filter: {
    category?: string;
    pattern?: string;
    onlyFreeInstall?: boolean;
  };
}

interface MobileCategoryPillsProps {
  activeCategory?: string;
  activePattern?: string;
  onlyFreeInstall?: boolean;
  onSelectCategory: (filter: { category?: string; pattern?: string; onlyFreeInstall?: boolean }) => void;
}

export default function MobileCategoryPills({
  activeCategory = "ALL",
  activePattern = "ALL",
  onlyFreeInstall = false,
  onSelectCategory,
}: MobileCategoryPillsProps) {
  const pills: CategoryFilterItem[] = [
    {
      id: "free-install",
      label: "Укладка 0 ₽",
      badge: "Акция",
      isHot: true,
      filter: { category: "ALL", pattern: "ALL", onlyFreeInstall: true },
    },
    {
      id: "laminat",
      label: "Ламинат",
      filter: { category: "laminat", pattern: "ALL", onlyFreeInstall: false },
    },
    {
      id: "quartz-vinyl",
      label: "Кварц-винил SPC",
      badge: "100% влагостойкий",
      filter: { category: "quartz-vinyl", pattern: "ALL", onlyFreeInstall: false },
    },
    {
      id: "linoleum",
      label: "Линолеум",
      badge: "Доставка 500 ₽",
      filter: { category: "linoleum", pattern: "ALL", onlyFreeInstall: false },
    },
    {
      id: "herringbone",
      label: "Английская ёлка",
      filter: { category: "ALL", pattern: "Английская ёлка", onlyFreeInstall: false },
    },
    {
      id: "accessories",
      label: "Подложка и плинтус",
      filter: { category: "accessories", pattern: "ALL", onlyFreeInstall: false },
    },
  ];

  const handlePillClick = (item: CategoryFilterItem) => {
    onSelectCategory(item.filter);
  };

  const isPillActive = (item: CategoryFilterItem) => {
    if (item.filter.onlyFreeInstall) {
      return onlyFreeInstall;
    }
    if (item.filter.pattern && item.filter.pattern !== "ALL") {
      return activePattern === item.filter.pattern;
    }
    if (item.filter.category && item.filter.category !== "ALL") {
      return activeCategory === item.filter.category && !onlyFreeInstall;
    }
    return false;
  };

  return (
    <div className="md:hidden w-full bg-[#FAF8F5] border-b border-[#141413]/8 py-2.5 px-3 overflow-x-auto scrollbar-none select-none">
      <div className="flex items-center gap-2 min-w-max">
        {pills.map((pill) => {
          const active = isPillActive(pill);
          return (
            <button
              key={pill.id}
              onClick={() => handlePillClick(pill)}
              className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-150 active:scale-95 shadow-2xs whitespace-nowrap ${
                active
                  ? pill.isHot
                    ? "bg-[#C86D51] text-white shadow-sm shadow-[#C86D51]/30 ring-2 ring-[#C86D51]/20"
                    : "bg-[#141413] text-white shadow-sm"
                  : pill.isHot
                  ? "bg-[#C86D51]/10 text-[#C86D51] border border-[#C86D51]/30 hover:bg-[#C86D51]/20"
                  : "bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/25"
              }`}
            >
              {pill.isHot && <span className="text-sm leading-none">🔥</span>}
              <span>{pill.label}</span>
              {pill.badge && !active && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                    pill.isHot
                      ? "bg-[#C86D51] text-white"
                      : "bg-[#1E5E45]/10 text-[#1E5E45]"
                  }`}
                >
                  {pill.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
