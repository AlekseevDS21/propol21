"use client";

import React, { useState } from "react";
import {
  Ruler,
  AlertTriangle,
  CheckCircle2,
  Camera,
  Layers,
  Flame,
  Truck,
  Plus,
  Trash2,
  RefreshCw,
  Save,
  Check,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface DigitalMeasurerSheetProps {
  order: any;
  onSave: (measurerData: any, newTotalSqm?: number, newTotalCost?: number) => Promise<void>;
}

export interface RoomMeasurement {
  id: string;
  name: string;
  length: number;
  width: number;
  area: number;
  perimeter: number;
  anglesComment?: string;
}

export default function DigitalMeasurerSheet({
  order,
  onSave,
}: DigitalMeasurerSheetProps) {
  // Parse existing measurer data or set defaults
  const initialData = React.useMemo(() => {
    if (order.measurerSheet) {
      try {
        return typeof order.measurerSheet === "string"
          ? JSON.parse(order.measurerSheet)
          : order.measurerSheet;
      } catch (e) {
        console.error("Error parsing measurerSheet:", e);
      }
    }
    return null;
  }, [order.measurerSheet]);

  const [measurerName, setMeasurerName] = useState(
    initialData?.measurerName || "Алексей (Салон ПроПол21)"
  );
  const [measurementDate, setMeasurementDate] = useState(
    initialData?.measurementDate ||
      (order.measurementDate
        ? new Date(order.measurementDate).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10))
  );

  // Rooms
  const [rooms, setRooms] = useState<RoomMeasurement[]>(
    initialData?.rooms || [
      {
        id: "r1",
        name: "Гостиная",
        length: 5.8,
        width: 3.8,
        area: 22.04,
        perimeter: 18.3,
        anglesComment: "Углы 90° в норме",
      },
    ]
  );

  // Subfloor technical state
  const [screedType, setScreedType] = useState<string>(
    initialData?.screedType || "Бетонная стяжка"
  );
  const [heightDiffMm, setHeightDiffMm] = useState<number>(
    initialData?.heightDiffMm !== undefined ? initialData.heightDiffMm : 1.5
  );
  const [screedMoisturePercent, setScreedMoisturePercent] = useState<number>(
    initialData?.screedMoisturePercent !== undefined
      ? initialData.screedMoisturePercent
      : 2.2
  );
  const [hasUnderfloorHeating, setHasUnderfloorHeating] = useState<boolean>(
    initialData?.hasUnderfloorHeating || false
  );
  const [heatingType, setHeatingType] = useState<string>(
    initialData?.heatingType || "Водяной тёплый пол"
  );

  // Additional works
  const [needDismantle, setNeedDismantle] = useState<boolean>(
    initialData?.needDismantle || false
  );
  const [dismantleArea, setDismantleArea] = useState<number>(
    initialData?.dismantleArea || 0
  );
  const [hasElevator, setHasElevator] = useState<boolean>(
    initialData?.hasElevator ?? true
  );
  const [floorNumber, setFloorNumber] = useState<number>(
    initialData?.floorNumber || 3
  );
  const [doorwaysCount, setDoorwaysCount] = useState<number>(
    initialData?.doorwaysCount || 2
  );
  const [heatingPipesCount, setHeatingPipesCount] = useState<number>(
    initialData?.heatingPipesCount || 2
  );

  // Photos
  const [photos, setPhotos] = useState<string[]>(initialData?.photos || []);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Recalculate room area and perimeter
  const updateRoom = (id: string, field: "name" | "length" | "width", val: any) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = { ...r, [field]: val };
        const l = field === "length" ? Number(val) : r.length;
        const w = field === "width" ? Number(val) : r.width;
        updated.area = +(l * w).toFixed(2);
        updated.perimeter = +(2 * (l + w) - 0.9).toFixed(1);
        return updated;
      })
    );
  };

  const addRoom = () => {
    const newId = "r_" + Math.random().toString(36).substring(2, 7);
    setRooms((prev) => [
      ...prev,
      {
        id: newId,
        name: `Комната ${prev.length + 1}`,
        length: 4.0,
        width: 3.5,
        area: 14.0,
        perimeter: 14.1,
      },
    ]);
  };

  const removeRoom = (id: string) => {
    if (rooms.length <= 1) return;
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddPhoto = () => {
    if (newPhotoUrl.trim()) {
      setPhotos((prev) => [...prev, newPhotoUrl.trim()]);
      setNewPhotoUrl("");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPhotos((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const totalMeasuredArea = +rooms
    .reduce((sum, r) => sum + r.area, 0)
    .toFixed(2);

  const isSnipViolation = heightDiffMm > 2.0;

  // Recalculate Estimate according to actual measurements
  const handleRecalculateAndSave = async (recalculateOrder: boolean = true) => {
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      const payload = {
        measurerName,
        measurementDate,
        rooms,
        screedType,
        heightDiffMm,
        screedMoisturePercent,
        hasUnderfloorHeating,
        heatingType,
        needDismantle,
        dismantleArea: needDismantle ? dismantleArea || totalMeasuredArea : 0,
        hasElevator,
        floorNumber,
        doorwaysCount,
        heatingPipesCount,
        photos,
        totalMeasuredArea,
        recalculatedAt: new Date().toISOString(),
      };

      let newTotalSqm = order.totalSqm;
      let newTotalCost = order.estimatedTotalCost;

      if (recalculateOrder && totalMeasuredArea > 0 && order.items?.length > 0) {
        // Recalculate proportion based on area change
        const currentItemSqm = order.items.reduce(
          (s: number, i: any) => s + (i.itemType === "FLOORING" ? i.totalSqm : 0),
          0
        );
        const ratio = currentItemSqm > 0 ? totalMeasuredArea / currentItemSqm : 1;
        newTotalSqm = +(totalMeasuredArea * 1.05).toFixed(2); // +5% reserve
        newTotalCost = Math.round(order.estimatedTotalCost * ratio);
      }

      await onSave(payload, newTotalSqm, newTotalCost);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-xs text-[#141413]">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center font-bold">
            <Ruler className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-sm text-[#141413]">
              Электронный лист замера объекта
            </h3>
            <p className="text-[11px] text-[#6A675F]">
              Для мобильного замерщика • Контроль норм СНиП и пересчёт сметы
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="ФИО Замерщика"
            value={measurerName}
            onChange={(e) => setMeasurerName(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#141413]/15 font-semibold text-xs"
          />
          <input
            type="date"
            value={measurementDate}
            onChange={(e) => setMeasurementDate(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#141413]/15 font-semibold text-xs"
          />
        </div>
      </div>

      {/* 1. ROOMS MEASUREMENTS TABLE */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-xs uppercase tracking-wider text-[#141413] flex items-center gap-1.5">
            <span>1. Фактические размеры комнат и геометрия</span>
          </h4>
          <button
            type="button"
            onClick={addRoom}
            className="py-1 px-3 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] border border-[#141413]/15 font-bold text-[11px] text-[#141413] flex items-center gap-1"
          >
            <Plus className="w-3 h-3 text-[#C86D51]" />
            <span>+ Добавить комнату</span>
          </button>
        </div>

        <div className="rounded-2xl border border-[#141413]/15 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#141413]/15 text-[10px] uppercase font-bold text-[#6A675F]">
                <th className="py-2.5 px-3">Комната</th>
                <th className="py-2.5 px-3 text-center">Длина (м)</th>
                <th className="py-2.5 px-3 text-center">Ширина (м)</th>
                <th className="py-2.5 px-3 text-right">Площадь (м²)</th>
                <th className="py-2.5 px-3 text-right">Периметр (м)</th>
                <th className="py-2.5 px-3 text-center">Удалить</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141413]/10">
              {rooms.map((room) => (
                <tr key={room.id} className="bg-white">
                  <td className="py-2 px-3">
                    <input
                      type="text"
                      value={room.name}
                      onChange={(e) => updateRoom(room.id, "name", e.target.value)}
                      className="w-full font-bold px-2 py-1 rounded-lg border border-[#141413]/15"
                    />
                  </td>
                  <td className="py-2 px-3 text-center">
                    <input
                      type="number"
                      step={0.01}
                      min={0.5}
                      value={room.length}
                      onChange={(e) => updateRoom(room.id, "length", e.target.value)}
                      className="w-20 text-center font-bold px-2 py-1 rounded-lg border border-[#141413]/15 tabular-nums"
                    />
                  </td>
                  <td className="py-2 px-3 text-center">
                    <input
                      type="number"
                      step={0.01}
                      min={0.5}
                      value={room.width}
                      onChange={(e) => updateRoom(room.id, "width", e.target.value)}
                      className="w-20 text-center font-bold px-2 py-1 rounded-lg border border-[#141413]/15 tabular-nums"
                    />
                  </td>
                  <td className="py-2 px-3 text-right font-black text-[#141413] tabular-nums">
                    {room.area} м²
                  </td>
                  <td className="py-2 px-3 text-right font-semibold text-[#6A675F] tabular-nums">
                    {room.perimeter} м
                  </td>
                  <td className="py-2 px-3 text-center">
                    <button
                      type="button"
                      disabled={rooms.length <= 1}
                      onClick={() => removeRoom(room.id)}
                      className="p-1 rounded text-[#6A675F] hover:text-red-600 disabled:opacity-30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-[#FAF8F5] px-4 py-2 border-t border-[#141413]/10 flex justify-between font-black text-xs">
            <span>Итого измеренная площадь комнат:</span>
            <span className="text-[#C86D51] tabular-nums">{totalMeasuredArea} м²</span>
          </div>
        </div>
      </div>

      {/* 2. SUBFLOOR TECHNICAL STATE & SNIP CHECK */}
      <div className="space-y-3">
        <h4 className="font-black text-xs uppercase tracking-wider text-[#141413]">
          2. Техническое состояние основания (СНиП контроль)
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
            <label className="block text-[11px] font-bold text-[#141413]">
              Тип существующей стяжки / основания:
            </label>
            <select
              value={screedType}
              onChange={(e) => setScreedType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-semibold text-xs"
            >
              <option value="Бетонная монолитная стяжка">Бетонная монолитная стяжка</option>
              <option value="Полусухая механизированная стяжка">Полусухая механизированная стяжка</option>
              <option value="Самовыравнивающийся наливной пол">Самовыравнивающийся наливной пол</option>
              <option value="Деревянный пол / лаги / фанера">Деревянный пол / лаги / фанера</option>
              <option value="Керамическая плитка (под SPC)">Керамическая плитка (под SPC)</option>
            </select>
          </div>

          {/* Height deviation on 2m rule with SNiP check */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-bold text-[#141413]">
                Перепад высот на 2 м рейку (мм):
              </label>
              <span
                className={`font-black tabular-nums text-xs px-2 py-0.5 rounded-md ${
                  isSnipViolation
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                {heightDiffMm} мм
              </span>
            </div>

            <input
              type="range"
              min={0.5}
              max={6.0}
              step={0.1}
              value={heightDiffMm}
              onChange={(e) => setHeightDiffMm(Number(e.target.value))}
              className="w-full accent-[#C86D51]"
            />

            {isSnipViolation ? (
              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-start gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Внимание! Перепад &gt; 2 мм (нарушение СНиП 3.04.01-87).</strong> Требуется
                  шлифовка или финишный наливной пол перед укладкой ламината / замкового SPC, иначе
                  гарантия на замки аннулируется.
                </span>
              </div>
            ) : (
              <div className="text-[11px] text-[#1E5E45] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Основание соответствует норме СНиП (до 2 мм на 2 м). Укладка разрешена.</span>
              </div>
            )}
          </div>

          {/* Moisture */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-bold text-[#141413]">
                Остаточная влажность стяжки (%):
              </label>
              <span className="font-bold tabular-nums text-xs">
                {screedMoisturePercent}% (норма до 4%)
              </span>
            </div>
            <input
              type="number"
              step={0.1}
              min={0}
              max={15}
              value={screedMoisturePercent}
              onChange={(e) => setScreedMoisturePercent(Number(e.target.value))}
              className="w-full px-3 py-1.5 rounded-xl border border-[#141413]/15 font-bold"
            />
          </div>

          {/* Underfloor heating */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-[#141413]">
              <input
                type="checkbox"
                checked={hasUnderfloorHeating}
                onChange={(e) => setHasUnderfloorHeating(e.target.checked)}
                className="w-4 h-4 rounded text-[#C86D51]"
              />
              <span>На объекте смонтирован тёплый пол</span>
            </label>

            {hasUnderfloorHeating && (
              <select
                value={heatingType}
                onChange={(e) => setHeatingType(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-[#141413]/15 font-semibold text-xs"
              >
                <option value="Водяной тёплый пол в стяжке">Водяной тёплый пол в стяжке</option>
                <option value="Электрический кабельный мат в плиточный клей">
                  Электрический кабельный мат
                </option>
                <option value="Инфракрасная плёнка">Инфракрасная плёнка</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* 3. ADDITIONAL WORKS & LOGISTICS */}
      <div className="space-y-3">
        <h4 className="font-black text-xs uppercase tracking-wider text-[#141413]">
          3. Дополнительные работы и логистика
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white rounded-2xl border border-[#141413]/10">
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#6A675F] mb-1">
              Лифт на объекте:
            </label>
            <button
              type="button"
              onClick={() => setHasElevator(!hasElevator)}
              className={`w-full py-2 px-3 rounded-xl font-bold border transition-colors ${
                hasElevator
                  ? "bg-[#1E5E45]/10 text-[#1E5E45] border-[#1E5E45]/20"
                  : "bg-amber-100 text-amber-900 border-amber-300"
              }`}
            >
              {hasElevator ? "✓ Есть грузовой" : "Нет (пеший подъём)"}
            </button>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-[#6A675F] mb-1">
              Этаж объекта:
            </label>
            <input
              type="number"
              min={1}
              max={35}
              value={floorNumber}
              onChange={(e) => setFloorNumber(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl border border-[#141413]/15 font-bold tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-[#6A675F] mb-1">
              Дверных проёмов:
            </label>
            <input
              type="number"
              min={0}
              max={20}
              value={doorwaysCount}
              onChange={(e) => setDoorwaysCount(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl border border-[#141413]/15 font-bold tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-[#6A675F] mb-1">
              Обходов труб отопления:
            </label>
            <input
              type="number"
              min={0}
              max={20}
              value={heatingPipesCount}
              onChange={(e) => setHeatingPipesCount(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl border border-[#141413]/15 font-bold tabular-nums"
            />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#141413]/10 flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-[#141413]">
            <input
              type="checkbox"
              checked={needDismantle}
              onChange={(e) => setNeedDismantle(e.target.checked)}
              className="w-4 h-4 rounded text-[#C86D51]"
            />
            <span>Требуется демонтаж старого напольного покрытия (линолеум/ламинат/ковролин)</span>
          </label>
          {needDismantle && (
            <div className="flex items-center gap-1.5 font-bold">
              <span>Площадь:</span>
              <input
                type="number"
                value={dismantleArea || totalMeasuredArea}
                onChange={(e) => setDismantleArea(Number(e.target.value))}
                className="w-20 px-2 py-1 rounded-lg border font-bold text-center tabular-nums"
              />
              <span>м²</span>
            </div>
          )}
        </div>
      </div>

      {/* 4. PHOTO & BLUEPRINT UPLOAD */}
      <div className="space-y-3">
        <h4 className="font-black text-xs uppercase tracking-wider text-[#141413] flex items-center gap-1.5">
          <Camera className="w-4 h-4 text-[#C86D51]" />
          <span>4. Фотографии и схемы объекта</span>
        </h4>

        <div className="p-4 rounded-2xl bg-white border border-[#141413]/10 space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Вставьте URL фотографии объекта..."
              value={newPhotoUrl}
              onChange={(e) => setNewPhotoUrl(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-[#141413]/15 font-medium text-xs"
            />
            <button
              type="button"
              onClick={handleAddPhoto}
              className="py-2 px-4 rounded-xl bg-[#141413] text-white font-bold text-xs"
            >
              + Добавить фото по URL
            </button>
            <label className="py-2 px-4 rounded-xl bg-[#FAF8F5] hover:bg-[#EFE9DD] border border-[#141413]/15 text-[#141413] font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>С камеры / Файл</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {photos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {photos.map((p, idx) => (
                <div
                  key={idx}
                  className="relative group rounded-xl overflow-hidden aspect-video border border-[#141413]/10"
                >
                  <img src={p} alt={`Фото ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 p-1 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 5. ACTION BUTTONS: SAVE & RECALCULATE */}
      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          disabled={isSaving}
          onClick={() => handleRecalculateAndSave(true)}
          className="flex-1 py-3.5 px-5 rounded-2xl bg-[#C86D51] hover:bg-[#B4583D] disabled:opacity-50 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isSaving ? "animate-spin" : ""}`} />
          <span>
            {saveSuccess
              ? "✓ Смета пересчитана и сохранена!"
              : `Пересчитать смету по итогам замера (${totalMeasuredArea} м²)`}
          </span>
        </button>

        <button
          type="button"
          disabled={isSaving}
          onClick={() => handleRecalculateAndSave(false)}
          className="py-3.5 px-5 rounded-2xl bg-[#FAF8F5] hover:bg-[#EFE9DD] border border-[#141413]/15 text-[#141413] font-bold text-xs flex items-center justify-center gap-2 transition-all"
        >
          <Save className="w-4 h-4 text-[#6A675F]" />
          <span>Сохранить только лист замера</span>
        </button>
      </div>
    </div>
  );
}
