"use client";

import React, { useState } from "react";
import {
  Gift,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  X,
  Save,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "../ui/Toast";

interface PromotionsManagerProps {
  promotions: any[];
  onRefresh: () => void;
}

export default function PromotionsManager({
  promotions,
  onRefresh,
}: PromotionsManagerProps) {
  const { success, error } = useToast();

  const [editingPromo, setEditingPromo] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenCreate = () => {
    setEditingPromo({
      title: "",
      shortBadge: "Акция",
      description: "",
      conditionText: "При заказе ламината или кварц-винила от 50 м²",
      savingText: "Экономия от 15 000 ₽ на монтаже",
      minSqmThreshold: 50.0,
      discountType: "FREE_INSTALLATION",
      ctaText: "Выбрать покрытие",
      ctaLink: "#catalog",
      hasCountdown: false,
      expiresAt: null,
      bannerImage:
        "/images/gallery/work_avenyu.jpg",
      erid: "2Vtzqu... (Маркировка интернет-рекламы)",
      isActive: true,
      priority: promotions.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (promo: any) => {
    setEditingPromo({
      ...promo,
      expiresAt: promo.expiresAt
        ? new Date(promo.expiresAt).toISOString().slice(0, 10)
        : "",
    });
    setIsModalOpen(true);
  };

  const handleToggleActive = async (promo: any) => {
    try {
      const res = await fetch("/api/admin/promotions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: promo.id,
          isActive: !promo.isActive,
        }),
      });
      const data = await res.json();
      if (data.success) {
        success(
          "Статус акции изменён",
          `Акция «${promo.title}» теперь ${!promo.isActive ? "активна" : "отключена"}`
        );
        onRefresh();
      }
    } catch (e: any) {
      error("Ошибка", e.message);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Удалить акцию «${title}»?`)) return;
    try {
      const res = await fetch(`/api/admin/promotions?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        success("Акция удалена", title);
        onRefresh();
      }
    } catch (e: any) {
      error("Ошибка удаления", e.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const isCreate = !editingPromo.id;
      const res = await fetch("/api/admin/promotions", {
        method: isCreate ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPromo),
      });
      const data = await res.json();
      if (data.success) {
        success(
          isCreate ? "Акция создана!" : "Акция сохранена!",
          editingPromo.title
        );
        setIsModalOpen(false);
        setEditingPromo(null);
        onRefresh();
      } else {
        error("Ошибка", data.error || "Не удалось сохранить акцию");
      }
    } catch (err: any) {
      error("Сетевая ошибка", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 text-xs text-[#141413]">
      {/* Top Banner */}
      <div className="p-4 rounded-3xl bg-white border border-[#141413]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C86D51] text-white flex items-center justify-center font-bold">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-sm text-[#141413]">
              Управление акциями и спецпредложениями
            </h3>
            <p className="text-[11px] text-[#6A675F]">
              Порог бесплатной укладки (м²), таймеры, баннеры и маркировка рекламы (erid)
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenCreate}
          className="py-2.5 px-4 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Добавить акцию</span>
        </button>
      </div>

      {/* Promos Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className={`rounded-3xl border bg-white overflow-hidden shadow-2xs flex flex-col justify-between transition-all ${
              promo.isActive
                ? "border-[#141413]/15 hover:border-[#C86D51]/40"
                : "border-[#141413]/10 opacity-60"
            }`}
          >
            {/* Top Banner Image & Badges */}
            <div className="relative aspect-[16/9] bg-[#FAF8F5]">
              {promo.bannerImage ? (
                <img
                  src={promo.bannerImage}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#FAF8F5]">
                  <Gift className="w-10 h-10 text-[#6A675F]/30" />
                </div>
              )}

              <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#C86D51] text-white text-[10px] font-bold">
                  {promo.shortBadge || "Акция"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#141413] text-white text-[10px] font-bold">
                  от {promo.minSqmThreshold} м²
                </span>
              </div>

              <div className="absolute top-2.5 right-2.5">
                <button
                  type="button"
                  onClick={() => handleToggleActive(promo)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow-xs ${
                    promo.isActive
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {promo.isActive ? "Активна" : "Отключена"}
                </button>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-black text-sm text-[#141413] line-clamp-1">
                  {promo.title}
                </h4>
                <p className="text-[#6A675F] text-[11px] line-clamp-2 mt-1">
                  {promo.description || promo.conditionText}
                </p>

                {promo.savingText && (
                  <div className="text-[11px] font-bold text-[#1E5E45] mt-1.5 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#1E5E45]" />
                    <span>{promo.savingText}</span>
                  </div>
                )}

                {promo.erid && (
                  <div className="text-[9px] font-mono text-[#6A675F] mt-1">
                    erid: {promo.erid}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#141413]/8 flex justify-between items-center">
                <span className="text-[11px] font-bold text-[#6A675F]">
                  Приоритет: {promo.priority}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(promo)}
                    className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10"
                    title="Редактировать"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(promo.id, promo.title)}
                    className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-red-50 text-red-600 border border-[#141413]/10"
                    title="Удалить"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT PROMOTION MODAL */}
      {isModalOpen && editingPromo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between">
              <h3 className="font-black text-sm text-[#141413]">
                {editingPromo.id ? "Редактирование акции" : "Создание новой акции"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-[#6A675F] hover:text-[#141413]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Название акции *
                </label>
                <input
                  type="text"
                  required
                  value={editingPromo.title}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, title: e.target.value })
                  }
                  placeholder="Например: Профессиональная укладка в подарок от 50 м²"
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Короткий бейдж:
                  </label>
                  <input
                    type="text"
                    value={editingPromo.shortBadge}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, shortBadge: e.target.value })
                    }
                    placeholder="Укладка в подарок"
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Порог активации (м²):
                  </label>
                  <input
                    type="number"
                    step={1}
                    min={1}
                    value={editingPromo.minSqmThreshold}
                    onChange={(e) =>
                      setEditingPromo({
                        ...editingPromo,
                        minSqmThreshold: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Условия и описание:
                </label>
                <textarea
                  rows={2}
                  value={editingPromo.conditionText}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, conditionText: e.target.value })
                  }
                  placeholder="Суммируйте ламинат и кварц-винил по всем комнатам..."
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Выгода / Экономия:
                  </label>
                  <input
                    type="text"
                    value={editingPromo.savingText || ""}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, savingText: e.target.value })
                    }
                    placeholder="Экономия от 15 000 ₽"
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Маркировка интернет-рекламы (erid):
                  </label>
                  <input
                    type="text"
                    value={editingPromo.erid || ""}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, erid: e.target.value })
                    }
                    placeholder="2Vtzqu... (необязательно)"
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Текст кнопки CTA:
                  </label>
                  <input
                    type="text"
                    value={editingPromo.ctaText || "Выбрать покрытие"}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, ctaText: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Ссылка кнопки:
                  </label>
                  <input
                    type="text"
                    value={editingPromo.ctaLink || "#catalog"}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, ctaLink: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Изображение баннера (URL):
                </label>
                <input
                  type="text"
                  value={editingPromo.bannerImage || ""}
                  onChange={(e) =>
                    setEditingPromo({ ...editingPromo, bannerImage: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={editingPromo.isActive}
                    onChange={(e) =>
                      setEditingPromo({ ...editingPromo, isActive: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#C86D51]"
                  />
                  <span>Акция активна на сайте</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={editingPromo.hasCountdown}
                    onChange={(e) =>
                      setEditingPromo({
                        ...editingPromo,
                        hasCountdown: e.target.checked,
                      })
                    }
                    className="w-4 h-4 rounded text-[#C86D51]"
                  />
                  <span>Таймер обратного отсчёта</span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Сохранить акцию</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
