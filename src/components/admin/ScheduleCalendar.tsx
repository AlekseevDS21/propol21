"use client";

import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  MapPin,
  Ruler,
  CheckCircle2,
  Plus,
  AlertCircle,
  Truck,
  Layers,
  X,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface ScheduleCalendarProps {
  orders: any[];
  onUpdateOrder: (orderId: string, updates: any) => Promise<void>;
  onSelectOrder?: (order: any) => void;
}

export default function ScheduleCalendar({
  orders,
  onUpdateOrder,
  onSelectOrder,
}: ScheduleCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState<"month" | "week" | "day">("month");
  const [selectedSlotOrder, setSelectedSlotOrder] = useState<any | null>(null);
  const [assignmentModalOpen, setAssignmentModalOpen] = useState(false);
  const [selectedDateForNewSlot, setSelectedDateForNewSlot] = useState<string>("");

  // Assignment form state
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [eventType, setEventType] = useState<"MEASUREMENT" | "INSTALLATION" | "DELIVERY">("MEASUREMENT");
  const [slotDate, setSlotDate] = useState("");
  const [slotTime, setSlotTime] = useState("10:00");
  const [assignedWorker, setAssignedWorker] = useState("Замерщик Алексей");
  const [isSaving, setIsSaving] = useState(false);

  // Month navigation
  const prevMonth = () => {
    setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Calendar days grid
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7; // Monday = 0

  // Build events mapped by YYYY-MM-DD
  const eventsByDate = useMemo(() => {
    const map = new Map<string, any[]>();

    orders.forEach((order) => {
      // Measurement event
      if (order.measurementDate) {
        const dStr = new Date(order.measurementDate).toISOString().slice(0, 10);
        const list = map.get(dStr) || [];
        list.push({
          type: "MEASUREMENT",
          title: `Замер: ${order.customerName}`,
          order,
          time: new Date(order.measurementDate).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
          worker: order.assignedWorker || "Замерщик Алексей",
          color: "bg-blue-100 text-blue-900 border-blue-300",
        });
        map.set(dStr, list);
      }

      // Installation event
      if (order.installationDate) {
        const dStr = new Date(order.installationDate).toISOString().slice(0, 10);
        const list = map.get(dStr) || [];
        list.push({
          type: "INSTALLATION",
          title: `Укладка (${order.totalSqm} м²): ${order.customerName}`,
          order,
          time: new Date(order.installationDate).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
          worker: order.assignedWorker || "Бригада №1",
          color: "bg-emerald-100 text-emerald-900 border-emerald-300",
        });
        map.set(dStr, list);
      }
    });

    return map;
  }, [orders]);

  const handleOpenAssignModal = (dateStr?: string) => {
    const d = dateStr || new Date().toISOString().slice(0, 10);
    setSlotDate(d);
    setAssignmentModalOpen(true);
  };

  const handleSaveAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) return;
    setIsSaving(true);
    try {
      const fullDate = new Date(`${slotDate}T${slotTime}:00`);
      const updates: any = {
        assignedWorker,
      };

      if (eventType === "MEASUREMENT") {
        updates.measurementDate = fullDate;
        updates.status = "MEASUREMENT_SCHEDULED";
      } else if (eventType === "INSTALLATION") {
        updates.installationDate = fullDate;
        updates.status = "INSTALLATION_DELIVERY";
      } else {
        updates.installationDate = fullDate;
        updates.status = "INSTALLATION_DELIVERY";
      }

      await onUpdateOrder(selectedOrderId, updates);
      setAssignmentModalOpen(false);
      setSelectedOrderId("");
    } finally {
      setIsSaving(false);
    }
  };

  const monthName = currentDate.toLocaleString("ru-RU", { month: "long", year: "numeric" });

  return (
    <div className="space-y-4 text-xs text-[#141413]">
      {/* Top Header Controls */}
      <div className="p-4 rounded-3xl bg-white border border-[#141413]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#141413] text-white flex items-center justify-center font-bold">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black capitalize text-[#141413]">
              {monthName}
            </h3>
            <p className="text-[11px] text-[#6A675F]">
              График выездов на замер и монтажных бригад салона «ПроПол21»
            </p>
          </div>
        </div>

        {/* Legend & Navigation */}
        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
          <div className="flex items-center gap-2 mr-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-800">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Замер
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Укладка
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Доставка
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-1.5 rounded-xl border border-[#141413]/10 hover:bg-[#FAF8F5] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-2.5 py-1.5 rounded-xl border border-[#141413]/10 font-bold text-[11px] hover:bg-[#FAF8F5]"
            >
              Сегодня
            </button>
            <button
              onClick={nextMonth}
              className="p-1.5 rounded-xl border border-[#141413]/10 hover:bg-[#FAF8F5] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => handleOpenAssignModal()}
            className="py-2 px-3.5 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Назначить выезд</span>
          </button>
        </div>
      </div>

      {/* MONTH GRID */}
      <div className="bg-white rounded-3xl border border-[#141413]/10 overflow-hidden shadow-2xs">
        {/* Day of Week Headers */}
        <div className="grid grid-cols-7 bg-[#FAF8F5] border-b border-[#141413]/10 text-center font-black text-[11px] text-[#6A675F] py-2.5">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar Day Cells */}
        <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-[#141413]/8">
          {/* Empty cells before 1st day */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-28 bg-[#FAF8F5]/40 p-2" />
          ))}

          {/* Actual days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(
              dayNum
            ).padStart(2, "0")}`;
            const dayEvents = eventsByDate.get(dateStr) || [];
            const isToday =
              new Date().toISOString().slice(0, 10) === dateStr;

            return (
              <div
                key={dayNum}
                onClick={() => handleOpenAssignModal(dateStr)}
                className={`min-h-28 p-2 flex flex-col justify-between hover:bg-[#FAF8F5]/80 transition-colors cursor-pointer group ${
                  isToday ? "bg-amber-50/40" : "bg-white"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                      isToday
                        ? "bg-[#C86D51] text-white"
                        : "text-[#141413] group-hover:bg-[#141413]/5"
                    }`}
                  >
                    {dayNum}
                  </span>
                  {dayEvents.length > 0 && (
                    <span className="text-[10px] text-[#6A675F] font-bold">
                      {dayEvents.length} выезд{dayEvents.length > 1 ? "а" : ""}
                    </span>
                  )}
                </div>

                {/* Events list */}
                <div className="space-y-1 mt-1 flex-1">
                  {dayEvents.map((ev, idx) => (
                    <div
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectOrder) onSelectOrder(ev.order);
                      }}
                      className={`p-1 rounded-md text-[10px] font-bold border truncate shadow-2xs ${ev.color}`}
                      title={`${ev.time} • ${ev.title} (${ev.worker})`}
                    >
                      <div className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 shrink-0" />
                        <span className="tabular-nums">{ev.time}</span>
                        <span className="truncate">{ev.title}</span>
                      </div>
                      <div className="text-[9px] opacity-80 truncate pl-3.5">
                        {ev.worker}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ASSIGNMENT MODAL */}
      {assignmentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col">
            <div className="p-4 bg-[#FAF8F5] border-b border-[#141413]/10 flex justify-between items-center">
              <h3 className="font-black text-sm text-[#141413]">
                Назначить выезд замерщика или монтаж
              </h3>
              <button
                onClick={() => setAssignmentModalOpen(false)}
                className="p-1.5 rounded-lg text-[#6A675F] hover:text-[#141413]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAssignment} className="p-5 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Выберите заказ из базы:
                </label>
                <select
                  required
                  value={selectedOrderId}
                  onChange={(e) => setSelectedOrderId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-semibold text-xs"
                >
                  <option value="">-- Выберите заказчикa --</option>
                  {orders.map((o) => (
                    <option key={o.id} value={o.id}>
                      № {o.orderNumber} • {o.customerName} ({o.totalSqm} м² — {formatPrice(o.estimatedTotalCost)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Тип выезда:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEventType("MEASUREMENT");
                      setAssignedWorker("Замерщик Алексей");
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border text-center transition-all ${
                      eventType === "MEASUREMENT"
                        ? "bg-blue-100 text-blue-900 border-blue-400 shadow-2xs"
                        : "bg-white text-[#6A675F] border-[#141413]/10"
                    }`}
                  >
                    📐 Замер
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEventType("INSTALLATION");
                      setAssignedWorker("Бригада №1");
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border text-center transition-all ${
                      eventType === "INSTALLATION"
                        ? "bg-emerald-100 text-emerald-900 border-emerald-400 shadow-2xs"
                        : "bg-white text-[#6A675F] border-[#141413]/10"
                    }`}
                  >
                    🛠 Укладка
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEventType("DELIVERY");
                      setAssignedWorker("Служба доставки (Газель)");
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border text-center transition-all ${
                      eventType === "DELIVERY"
                        ? "bg-amber-100 text-amber-900 border-amber-400 shadow-2xs"
                        : "bg-white text-[#6A675F] border-[#141413]/10"
                    }`}
                  >
                    🚚 Доставка
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Дата:
                  </label>
                  <input
                    type="date"
                    required
                    value={slotDate}
                    onChange={(e) => setSlotDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#141413] mb-1">
                    Время:
                  </label>
                  <input
                    type="time"
                    required
                    value={slotTime}
                    onChange={(e) => setSlotTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Назначенная бригада / специалист:
                </label>
                <select
                  value={assignedWorker}
                  onChange={(e) => setAssignedWorker(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-semibold text-xs"
                >
                  <option value="Замерщик Алексей">Замерщик Алексей</option>
                  <option value="Замерщик Сергей">Замерщик Сергей</option>
                  <option value="Бригада №1 (Николай & Андрей)">
                    Бригада №1 (Николай & Андрей)
                  </option>
                  <option value="Бригада №2 (Владимир & Михаил)">
                    Бригада №2 (Владимир & Михаил)
                  </option>
                  <option value="Служба доставки (Газель)">Служба доставки (Газель)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-3 px-4 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Сохранить в расписание</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
