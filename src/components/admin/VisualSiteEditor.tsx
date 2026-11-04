"use client";

import React, { useState, useEffect } from "react";
import {
  Eye,
  Edit,
  Image as ImageIcon,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Save,
  CheckCircle2,
  Smartphone,
  Tablet,
  Monitor,
  X,
  Upload,
  Sparkles,
  Layers,
  ShieldCheck,
  MapPin,
  Phone,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../ui/Toast";

interface VisualSectionConfig {
  id: string;
  name: string;
  isVisible: boolean;
  order: number;
  data: Record<string, any>;
}

export const DEFAULT_SECTIONS: VisualSectionConfig[] = [
  {
    id: "hero",
    name: "Главный экран (Hero)",
    isVisible: true,
    order: 1,
    data: {
      headline:
        "Напольные покрытия в Чебоксарах по ценам склада. Полное сопровождение пола — от бесплатного замера до истечения заводской гарантии!",
      subheadline:
        "Официальный партнёр Quick-Step в Чувашии с 2020 года. Ламинат, кварц-винил SPC, линолеум и фирменная подложка «Тихий дом». При заказе от 50 м² — профессиональная укладка в подарок!",
      badgeText: "Официальный партнёр Quick-Step с 2020 года",
      ctaPrimaryText: "Рассчитать смету по комнатам",
      ctaSecondaryText: "Вызвать замерщика с образцами",
      bgImage:
        "/images/gallery/work_avenyu.jpg",
    },
  },
  {
    id: "quickstep",
    name: "Блок партнёрства Quick-Step и подложка «Тихий дом»",
    isVisible: true,
    order: 2,
    data: {
      title: "Официальный представитель Quick-Step в Чебоксарах",
      subtitle:
        "Прямые поставки с бельгийского завода Unilin. Сертифицированные замки Uniclic, водостойкость HydroSeal и заводская гарантия 25 лет.",
      feature1: "Снижение шума шагов на 21 dB с подложкой «Тихий дом»",
      feature2: "Идеальная совместимость с водяным и кабельным тёплым полом",
      image:
        "/images/gallery/work_laminate_living.jpg",
    },
  },
  {
    id: "promotions",
    name: "Баннер акций и спецпредложений",
    isVisible: true,
    order: 3,
    data: {
      promoTitle: "Укладка пола в подарок при заказе от 50 м²!",
      promoSubtitle:
        "Суммируйте площадь по всем комнатам вашей квартиры или дома. Экономия от 15 000 ₽!",
      deliveryText: "Льготная доставка линолеума по всей Чувашии — 500 ₽",
      badge: "Суперакция 2026",
    },
  },
  {
    id: "gallery",
    name: "Галерея выполненных объектов в Чебоксарах",
    isVisible: true,
    order: 4,
    data: {
      title: "Реальные полы, уложенные нашими мастерами в Чувашии",
      subtitle: "Более 450 сданных квартир и коттеджей в Чебоксарах, Новочебоксарске и районах",
    },
  },
  {
    id: "reviews",
    name: "Отзывы клиентов на Яндекс и 2ГИС",
    isVisible: true,
    order: 5,
    data: {
      title: "Что говорят о нас жители Чувашии",
      ratingText: "Рейтинг 5.0 на Яндекс.Картах и 2ГИС на основе 140+ подтверждённых отзывов",
    },
  },
  {
    id: "contacts",
    name: "Контакты и карта шоурума (ТСК «Чувашгосснаб»)",
    isVisible: true,
    order: 6,
    data: {
      title: "Приезжайте в наш салон в Чебоксарах",
      address: "Складской проезд, д. 6, корп. 36, офис 36/2 (2 этаж)",
      workingHours: "Пн–Пт: 08:00–17:30 • Сб: 08:00–17:00 • Вс: 09:00–16:00",
      phone: "+7 (8352) 60-91-60 • +7 (902) 288-58-15",
    },
  },
];

interface VisualSiteEditorProps {
  initialSettings?: any;
  onSaveSettings: (updatedSettings: any) => Promise<void>;
}

export default function VisualSiteEditor({
  initialSettings,
  onSaveSettings,
}: VisualSiteEditorProps) {
  const { success, error } = useToast();

  const [sections, setSections] = useState<VisualSectionConfig[]>(() => {
    if (initialSettings?.visualSections) {
      try {
        return typeof initialSettings.visualSections === "string"
          ? JSON.parse(initialSettings.visualSections)
          : initialSettings.visualSections;
      } catch (e) {
        console.error("Error parsing visualSections:", e);
      }
    }
    return DEFAULT_SECTIONS;
  });

  const [deviceView, setDeviceView] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activeEditingSection, setActiveEditingSection] = useState<VisualSectionConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);

  const handleUpdateSectionData = (key: string, value: any) => {
    if (!activeEditingSection) return;
    const updated = {
      ...activeEditingSection,
      data: {
        ...activeEditingSection.data,
        [key]: value,
      },
    };
    setActiveEditingSection(updated);
    setSections((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleToggleVisibility = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s))
    );
  };

  const handleMoveSection = (id: string, direction: "up" | "down", e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSections((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx === -1) return prev;
      if (direction === "up" && idx === 0) return prev;
      if (direction === "down" && idx === prev.length - 1) return prev;

      const next = [...prev];
      const targetIdx = direction === "up" ? idx - 1 : idx + 1;
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      return next.map((s, i) => ({ ...s, order: i + 1 }));
    });
  };

  const handleSaveToDatabase = async () => {
    setIsSaving(true);
    try {
      await onSaveSettings({
        visualSections: sections,
        heroHeadline: sections.find((s) => s.id === "hero")?.data.headline,
        heroSubheadline: sections.find((s) => s.id === "hero")?.data.subheadline,
      });
      success(
        "Изменения сохранены!",
        "Визуальный конструктор успешно обновил сайт propol21.ru"
      );
    } catch (err: any) {
      error("Ошибка сохранения", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const getContainerWidth = () => {
    if (deviceView === "mobile") return "max-w-[390px]";
    if (deviceView === "tablet") return "max-w-[768px]";
    return "w-full";
  };

  return (
    <div className="space-y-4">
      {/* Top Editor Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-[#141413]/10 shadow-2xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C86D51] text-white flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-sm text-[#141413] flex items-center gap-2">
              Визуальный конструктор сайта (Live CMS)
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Live Preview
              </span>
            </h3>
            <p className="text-[11px] text-[#6A675F]">
              Наведите курсор на любую секцию для замены текстов, фото и управления порядком
            </p>
          </div>
        </div>

        {/* Viewport switch & Save button */}
        <div className="flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-end">
          <div className="flex items-center p-1 rounded-xl bg-[#FAF8F5] border border-[#141413]/10">
            <button
              type="button"
              onClick={() => setDeviceView("desktop")}
              className={`p-1.5 rounded-lg transition-colors ${
                deviceView === "desktop"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#6A675F] hover:text-[#141413]"
              }`}
              title="Компьютер (Desktop)"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDeviceView("tablet")}
              className={`p-1.5 rounded-lg transition-colors ${
                deviceView === "tablet"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#6A675F] hover:text-[#141413]"
              }`}
              title="Планшет (Tablet)"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDeviceView("mobile")}
              className={`p-1.5 rounded-lg transition-colors ${
                deviceView === "mobile"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#6A675F] hover:text-[#141413]"
              }`}
              title="Смартфон (Mobile)"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSaveToDatabase}
            className="py-2.5 px-5 rounded-2xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? "Сохранение..." : "Сохранить на сайт"}</span>
          </button>
        </div>
      </div>

      {/* Main Preview Container with Browser Canvas Mockup */}
      <div className="flex justify-center bg-[#EFE9DD]/30 p-4 sm:p-8 rounded-3xl border border-[#141413]/10 min-h-[85vh] overflow-hidden">
        <div
          className={`bg-white rounded-2xl shadow-xl border border-[#141413]/15 overflow-hidden transition-all duration-300 flex flex-col ${getContainerWidth()}`}
        >
          {/* Simulated Browser Address Bar */}
          <div className="bg-[#FAF8F5] px-4 py-2 border-b border-[#141413]/10 flex items-center justify-between text-[11px] text-[#6A675F]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="px-3 py-0.5 rounded-lg bg-white border border-[#141413]/10 font-mono text-[10px] text-[#141413]">
              https://propol21.ru
            </div>
            <span className="text-[10px] font-bold text-emerald-700">● LIVE PREVIEW</span>
          </div>

          {/* Interactive Sections List */}
          <div className="divide-y divide-[#141413]/10 overflow-y-auto max-h-[78vh]">
            {sections.map((section, idx) => {
              const isHovered = hoveredSectionId === section.id;
              const isSelected = activeEditingSection?.id === section.id;

              return (
                <div
                  key={section.id}
                  onMouseEnter={() => setHoveredSectionId(section.id)}
                  onMouseLeave={() => setHoveredSectionId(null)}
                  onClick={() => setActiveEditingSection(section)}
                  className={`relative group cursor-pointer transition-all ${
                    !section.isVisible ? "opacity-40 grayscale" : ""
                  } ${
                    isSelected
                      ? "ring-4 ring-[#C86D51] ring-inset"
                      : isHovered
                      ? "ring-2 ring-[#141413] ring-inset"
                      : ""
                  }`}
                >
                  {/* Floating Action Toolbar on Hover */}
                  <div
                    className={`absolute top-3 right-3 z-30 flex items-center gap-1 bg-[#141413]/90 backdrop-blur-md p-1 rounded-xl text-white text-xs shadow-lg transition-opacity duration-200 ${
                      isHovered || isSelected ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <span className="text-[10px] font-bold px-2 text-white/80">
                      {section.name}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveEditingSection(section);
                      }}
                      className="p-1.5 rounded-lg hover:bg-white/20 text-white"
                      title="Редактировать контент"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleToggleVisibility(section.id, e)}
                      className="p-1.5 rounded-lg hover:bg-white/20 text-white"
                      title={section.isVisible ? "Скрыть секцию" : "Показать секцию"}
                    >
                      {section.isVisible ? (
                        <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-red-400" />
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={(e) => handleMoveSection(section.id, "up", e)}
                      className="p-1.5 rounded-lg hover:bg-white/20 text-white disabled:opacity-30"
                      title="Переместить выше"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={idx === sections.length - 1}
                      onClick={(e) => handleMoveSection(section.id, "down", e)}
                      className="p-1.5 rounded-lg hover:bg-white/20 text-white disabled:opacity-30"
                      title="Переместить ниже"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* SECTION RENDERING */}
                  {section.id === "hero" && (
                    <div className="relative p-6 sm:p-12 text-[#141413] bg-[#FAF8F5] overflow-hidden">
                      <div className="max-w-2xl space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E5E45] text-white text-[11px] font-bold shadow-xs">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {section.data.badgeText}
                        </span>

                        <h1 className="text-xl sm:text-3xl font-black text-[#141413] leading-tight">
                          {section.data.headline}
                        </h1>

                        <p className="text-xs sm:text-sm text-[#6A675F] leading-relaxed">
                          {section.data.subheadline}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                          <button className="py-2.5 px-5 rounded-xl bg-[#C86D51] text-white font-bold text-xs shadow-md">
                            {section.data.ctaPrimaryText}
                          </button>
                          <button className="py-2.5 px-5 rounded-xl bg-white border border-[#141413]/15 text-[#141413] font-bold text-xs">
                            {section.data.ctaSecondaryText}
                          </button>
                        </div>
                      </div>

                      {section.data.bgImage && (
                        <div className="mt-6 rounded-2xl overflow-hidden aspect-[21/9] border border-[#141413]/10">
                          <img
                            src={section.data.bgImage}
                            alt="Hero Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {section.id === "quickstep" && (
                    <div className="p-6 sm:p-10 bg-white grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="space-y-3">
                        <span className="text-[10px] uppercase font-bold text-[#C86D51] tracking-wider">
                          Quick-Step Чебоксары
                        </span>
                        <h2 className="text-lg sm:text-2xl font-black text-[#141413]">
                          {section.data.title}
                        </h2>
                        <p className="text-xs text-[#6A675F] leading-relaxed">
                          {section.data.subtitle}
                        </p>
                        <div className="space-y-1.5 text-xs">
                          <div className="flex items-center gap-2 font-bold text-[#1E5E45]">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{section.data.feature1}</span>
                          </div>
                          <div className="flex items-center gap-2 font-bold text-[#1E5E45]">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{section.data.feature2}</span>
                          </div>
                        </div>
                      </div>

                      {section.data.image && (
                        <div className="rounded-2xl overflow-hidden aspect-video border border-[#141413]/10">
                          <img
                            src={section.data.image}
                            alt="Quick-Step"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {section.id === "promotions" && (
                    <div className="p-6 sm:p-8 bg-[#141413] text-white">
                      <div className="p-5 rounded-2xl bg-[#C86D51] text-white space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/20">
                          {section.data.badge}
                        </span>
                        <h3 className="text-base sm:text-xl font-black">
                          {section.data.promoTitle}
                        </h3>
                        <p className="text-xs text-white/90">
                          {section.data.promoSubtitle}
                        </p>
                        <div className="text-[11px] font-bold text-amber-200 pt-1">
                          🚚 {section.data.deliveryText}
                        </div>
                      </div>
                    </div>
                  )}

                  {section.id === "gallery" && (
                    <div className="p-6 sm:p-10 bg-[#FAF8F5] space-y-4">
                      <div className="text-center max-w-xl mx-auto space-y-1">
                        <h3 className="text-base sm:text-xl font-black text-[#141413]">
                          {section.data.title}
                        </h3>
                        <p className="text-xs text-[#6A675F]">{section.data.subtitle}</p>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          "/images/gallery/work_avenyu.jpg",
                          "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg",
                          "/images/products/quick-step-alpha-vinyl-mramor-karrara-texture.jpg",
                        ].map((img, i) => (
                          <div
                            key={i}
                            className="aspect-square rounded-xl overflow-hidden border border-[#141413]/10"
                          >
                            <img src={img} alt="Объект" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {section.id === "reviews" && (
                    <div className="p-6 sm:p-8 bg-white space-y-2 text-center">
                      <h3 className="text-base sm:text-lg font-black text-[#141413]">
                        {section.data.title}
                      </h3>
                      <p className="text-xs text-[#6A675F]">{section.data.ratingText}</p>
                      <div className="flex justify-center text-amber-500 text-lg">★★★★★</div>
                    </div>
                  )}

                  {section.id === "contacts" && (
                    <div className="p-6 sm:p-10 bg-[#FAF8F5] space-y-3">
                      <h3 className="text-base sm:text-xl font-black text-[#141413]">
                        {section.data.title}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#6A675F]">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#C86D51] shrink-0" />
                          <span>{section.data.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-[#C86D51] shrink-0" />
                          <span>{section.data.phone}</span>
                        </div>
                        <div>
                          <strong>Режим:</strong> {section.data.workingHours}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slide-over Inspector for Active Section */}
      <AnimatePresence>
        {activeEditingSection && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveEditingSection(null)}
              className="absolute inset-0"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
              className="relative w-full max-w-lg bg-white shadow-2xl border-l border-[#141413]/10 h-full flex flex-col z-10"
            >
              <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between">
                <div>
                  <h3 className="font-black text-sm sm:text-base text-[#141413]">
                    Редактирование: {activeEditingSection.name}
                  </h3>
                  <p className="text-xs text-[#6A675F]">
                    Изменения мгновенно применяются в Live Preview
                  </p>
                </div>
                <button
                  onClick={() => setActiveEditingSection(null)}
                  className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Inspector Form Fields */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
                {/* Visibility switch */}
                <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 flex items-center justify-between">
                  <span className="font-bold text-[#141413]">Отображение секции на сайте:</span>
                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(activeEditingSection.id)}
                    className={`px-3 py-1 rounded-xl font-bold text-xs border transition-colors ${
                      activeEditingSection.isVisible
                        ? "bg-[#1E5E45] text-white border-[#1E5E45]"
                        : "bg-red-100 text-red-800 border-red-300"
                    }`}
                  >
                    {activeEditingSection.isVisible ? "Включена" : "Скрыта"}
                  </button>
                </div>

                {/* Dynamic editable text fields */}
                {Object.entries(activeEditingSection.data).map(([key, value]) => {
                  if (typeof value === "string" && (key.includes("Image") || key === "image")) {
                    return (
                      <div key={key} className="space-y-1.5">
                        <label className="block font-bold text-[#141413] capitalize">
                          Фотография ({key}):
                        </label>
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleUpdateSectionData(key, e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                        />
                        {value && (
                          <div className="rounded-xl overflow-hidden aspect-video border border-[#141413]/10 mt-1">
                            <img src={value} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                    );
                  }

                  const isMultiline = typeof value === "string" && value.length > 50;

                  return (
                    <div key={key} className="space-y-1">
                      <label className="block font-bold text-[#141413] capitalize">
                        {key}:
                      </label>
                      {isMultiline ? (
                        <textarea
                          rows={3}
                          value={value}
                          onChange={(e) => handleUpdateSectionData(key, e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-medium leading-relaxed"
                        />
                      ) : (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleUpdateSectionData(key, e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-medium"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Inspector Footer */}
              <div className="p-4 bg-[#FAF8F5] border-t border-[#141413]/10 flex gap-2">
                <button
                  type="button"
                  onClick={handleSaveToDatabase}
                  disabled={isSaving}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? "Сохраняем..." : "Сохранить на сайт"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEditingSection(null)}
                  className="py-3 px-4 rounded-xl bg-white border border-[#141413]/15 font-bold text-xs"
                >
                  Закрыть
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
