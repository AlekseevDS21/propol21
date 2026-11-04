"use client";

import React, { useState, useMemo } from "react";
import {
  Filter,
  Search,
  SlidersHorizontal,
  RotateCcw,
  Gift,
  ShieldCheck,
  Check,
  ChevronDown,
} from "lucide-react";
import ProductCard from "./ProductCard";

interface CatalogSectionProps {
  products: any[];
  categories: any[];
  brands: any[];
  onOpenCalculator: (product: any) => void;
  externalFilter?: {
    category?: string;
    pattern?: string;
    onlyFreeInstall?: boolean;
  };
  onFilterChange?: (filter: { category: string; pattern: string; onlyFreeInstall: boolean }) => void;
}

export default function CatalogSection({
  products,
  categories,
  brands,
  onOpenCalculator,
  externalFilter,
  onFilterChange,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedBrand, setSelectedBrand] = useState<string>("ALL");
  const [selectedWearClass, setSelectedWearClass] = useState<string>("ALL");
  const [selectedPattern, setSelectedPattern] = useState<string>("ALL");
  const [onlyFreeInstall, setOnlyFreeInstall] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"popular" | "price_asc" | "price_desc">("popular");

  // Sync external filter changes
  React.useEffect(() => {
    if (externalFilter) {
      if (externalFilter.category !== undefined) {
        setSelectedCategory(externalFilter.category);
      }
      if (externalFilter.pattern !== undefined) {
        setSelectedPattern(externalFilter.pattern);
      }
      if (externalFilter.onlyFreeInstall !== undefined) {
        setOnlyFreeInstall(externalFilter.onlyFreeInstall);
      }
    }
  }, [externalFilter]);

  // Notify parent of filter changes if callback provided
  React.useEffect(() => {
    if (onFilterChange) {
      onFilterChange({
        category: selectedCategory,
        pattern: selectedPattern,
        onlyFreeInstall,
      });
    }
  }, [selectedCategory, selectedPattern, onlyFreeInstall, onFilterChange]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category
        if (selectedCategory !== "ALL" && p.category?.slug !== selectedCategory) {
          return false;
        }
        // Brand
        if (selectedBrand !== "ALL" && p.brand?.slug !== selectedBrand) {
          return false;
        }
        // Wear Class
        if (selectedWearClass !== "ALL" && !p.wearClass?.includes(selectedWearClass)) {
          return false;
        }
        // Pattern
        if (selectedPattern !== "ALL" && p.pattern !== selectedPattern) {
          return false;
        }
        // Free installation only
        if (onlyFreeInstall && !p.isEligibleForFreeInstall) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchSku = p.sku.toLowerCase().includes(q);
          const matchBrand = p.brand?.name.toLowerCase().includes(q);
          if (!matchTitle && !matchSku && !matchBrand) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return a.pricePerSqm - b.pricePerSqm;
        if (sortBy === "price_desc") return b.pricePerSqm - a.pricePerSqm;
        // Natural display hierarchy: Laminate (1) -> Quartz-Vinyl SPC (2) -> Linoleum (3) -> Accessories (4)
        const catA = a.category?.orderIndex ?? 99;
        const catB = b.category?.orderIndex ?? 99;
        if (catA !== catB) return catA - catB;
        return (b.viewsCount || 0) - (a.viewsCount || 0);
      });
  }, [
    products,
    selectedCategory,
    selectedBrand,
    selectedWearClass,
    selectedPattern,
    onlyFreeInstall,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory("ALL");
    setSelectedBrand("ALL");
    setSelectedWearClass("ALL");
    setSelectedPattern("ALL");
    setOnlyFreeInstall(false);
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "ALL" ||
    selectedBrand !== "ALL" ||
    selectedWearClass !== "ALL" ||
    selectedPattern !== "ALL" ||
    onlyFreeInstall ||
    searchQuery.trim().length > 0;

  return (
    <section className="py-12 lg:py-16 bg-[#FAF8F5]" id="catalog">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-1">
              <span>Каталог 2026</span>
              <span>•</span>
              <span>В наличии на складе в Чебоксарах</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
              Выбирайте надёжный пол для вашего дома
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6A675F] max-w-md">
            Прямые поставки от Quick-Step, Clix Floor, Alta Step и Tarkett. При заказе от 50 м² укладка
            в подарок!
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              selectedCategory === "ALL"
                ? "bg-[#141413] text-white shadow-sm"
                : "bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/25"
            }`}
          >
            Все коллекции ({products.length})
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category?.slug === cat.slug).length;
            const isQuickStep = cat.slug === "laminat";
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.slug
                    ? "bg-[#C86D51] text-white shadow-sm"
                    : "bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/25"
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-[11px] opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-2xl bg-white border border-[#141413]/8 shadow-sm space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#6A675F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу или бренду..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#141413]/10 text-xs sm:text-sm focus:border-[#C86D51] focus:outline-none bg-[#FAF8F5]/50"
              />
            </div>

            {/* Brand Dropdown */}
            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/10 text-xs sm:text-sm bg-white font-medium focus:border-[#C86D51] focus:outline-none"
              >
                <option value="ALL">Все бренды ({brands.length})</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name} {b.isOfficialPartner ? "⭐ (Офиц. партнёр)" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Pattern / Layout */}
            <div className="md:col-span-2">
              <select
                value={selectedPattern}
                onChange={(e) => setSelectedPattern(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/10 text-xs sm:text-sm bg-white font-medium focus:border-[#C86D51] focus:outline-none"
              >
                <option value="ALL">Любой рисунок</option>
                <option value="Английская ёлка">Английская ёлка</option>
                <option value="Классическая доска">Классическая доска</option>
                <option value="Под мрамор">Под мрамор</option>
                <option value="Бетон">Стиль Лофт / Бетон</option>
              </select>
            </div>

            {/* Sort Options */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/10 text-xs sm:text-sm bg-white font-medium focus:border-[#C86D51] focus:outline-none"
              >
                <option value="popular">По популярности</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
              </select>
            </div>
          </div>

          {/* Quick Filter Pills Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#141413]/6">
            <div className="flex flex-wrap items-center gap-2">
              {/* Promo Filter Checkbox */}
              <button
                type="button"
                onClick={() => setOnlyFreeInstall(!onlyFreeInstall)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  onlyFreeInstall
                    ? "bg-[#C86D51] text-white shadow-xs"
                    : "bg-[#FAF8F5] text-[#141413] border border-[#141413]/10 hover:border-[#141413]/25"
                }`}
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Только с акцией «Укладка в подарок»</span>
              </button>

              {/* Wear Class Quick Filters */}
              {["32", "33", "34"].map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedWearClass(selectedWearClass === cls ? "ALL" : cls)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedWearClass === cls
                      ? "bg-[#141413] text-white"
                      : "bg-[#FAF8F5] text-[#6A675F] border border-[#141413]/10 hover:border-[#141413]/25"
                  }`}
                >
                  {cls} класс
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#6A675F] hover:text-[#C86D51] flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить фильтры</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenCalculator={onOpenCalculator}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-[#141413]/10 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF8F5] text-[#6A675F] flex items-center justify-center">
              <SlidersHorizontal className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-[#141413]">По вашему запросу ничего не найдено</h3>
            <p className="text-xs text-[#6A675F]">
              Попробуйте смягчить условия поиска или выберите другой бренд и категорию.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#141413] text-white font-bold text-xs"
            >
              Показать все товары
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
