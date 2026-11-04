"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Phone,
  MessageSquare,
  Printer,
  Calendar,
  Layers,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  FileText,
  User,
  MapPin,
  ChevronRight,
  Ruler,
  Eye,
  Check,
  LayoutGrid,
  List,
  Flame,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import DigitalMeasurerSheet from "./DigitalMeasurerSheet";
import ManagerOrderPrintModal from "./ManagerOrderPrintModal";

export const ORDER_STATUSES: Array<{
  id: string;
  label: string;
  color: string;
  badgeBg: string;
}> = [
  { id: "NEW", label: "Новые заявки", color: "#3B82F6", badgeBg: "bg-blue-50 text-blue-800 border-blue-200" },
  { id: "IN_PROGRESS", label: "В обработке / Звонок", color: "#F59E0B", badgeBg: "bg-amber-50 text-amber-800 border-amber-200" },
  { id: "MEASUREMENT_SCHEDULED", label: "Выезд на замер", color: "#6366F1", badgeBg: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  { id: "WAREHOUSE_PICKING", label: "Комплектация на складе", color: "#8B5CF6", badgeBg: "bg-purple-50 text-purple-800 border-purple-200" },
  { id: "INSTALLATION_DELIVERY", label: "Укладка / Доставка", color: "#10B981", badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  { id: "COMPLETED", label: "Успешно завершён", color: "#059669", badgeBg: "bg-green-50 text-green-850 border-green-200" },
  { id: "CANCELLED", label: "Отменён", color: "#EF4444", badgeBg: "bg-red-50 text-red-800 border-red-200" },
];

interface OrdersKanbanBoardProps {
  orders: any[];
  onUpdateOrder: (orderId: string, updates: any) => Promise<void>;
  onRefresh: () => void;
}

export default function OrdersKanbanBoard({
  orders,
  onUpdateOrder,
  onRefresh,
}: OrdersKanbanBoardProps) {
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeOrder, setActiveOrder] = useState<any | null>(null);
  const [activeDrawerTab, setActiveDrawerTab] = useState<"details" | "measurer">("details");
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Filtered orders
  const filteredOrders = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.orderNumber?.toLowerCase().includes(q) ||
        o.customerName?.toLowerCase().includes(q) ||
        o.customerPhone?.replace(/\D/g, "").includes(q) ||
        o.address?.toLowerCase().includes(q)
    );
  }, [orders, searchQuery]);

  // Handle Drag & Drop / Fast Status Switch
  const handleMoveStatus = async (orderId: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      await onUpdateOrder(orderId, { status: newStatus });
      if (activeOrder && activeOrder.id === orderId) {
        setActiveOrder((prev: any) => ({ ...prev, status: newStatus }));
      }
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle Save Measurer Sheet
  const handleSaveMeasurer = async (measurerData: any, newTotalSqm?: number, newTotalCost?: number) => {
    if (!activeOrder) return;
    await onUpdateOrder(activeOrder.id, {
      measurerSheet: measurerData,
      totalSqm: newTotalSqm,
      estimatedTotalCost: newTotalCost,
      status: activeOrder.status === "NEW" ? "MEASUREMENT_SCHEDULED" : activeOrder.status,
    });
    setActiveOrder((prev: any) => ({
      ...prev,
      measurerSheet: measurerData,
      ...(newTotalSqm && { totalSqm: newTotalSqm }),
      ...(newTotalCost && { estimatedTotalCost: newTotalCost }),
    }));
  };

  return (
    <div className="space-y-4">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#141413]/10 shadow-2xs">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6A675F]" />
          <input
            type="text"
            placeholder="Поиск по имени, телефону, № сметы или адресу..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#141413]/10 text-xs font-semibold focus:outline-none focus:border-[#C86D51]"
          />
        </div>

        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
          <div className="flex items-center p-1 rounded-xl bg-[#FAF8F5] border border-[#141413]/10">
            <button
              type="button"
              onClick={() => setViewMode("kanban")}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                viewMode === "kanban"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#6A675F] hover:text-[#141413]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Канбан-доска</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                viewMode === "table"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#6A675F] hover:text-[#141413]"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Таблица ({filteredOrders.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW: KANBAN BOARD */}
      {viewMode === "kanban" ? (
        <div className="flex gap-4 overflow-x-auto pb-4 pt-1 min-h-[70vh]">
          {ORDER_STATUSES.map((status) => {
            const columnOrders = filteredOrders.filter(
              (o) => (o.status || "NEW") === status.id
            );
            const colTotalSum = columnOrders.reduce(
              (sum, o) => sum + (Number(o.estimatedTotalCost) || 0),
              0
            );
            const colTotalSqm = +columnOrders
              .reduce((sum, o) => sum + (Number(o.totalSqm) || 0), 0)
              .toFixed(1);

            return (
              <div
                key={status.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const droppedOrderId = e.dataTransfer.getData("text/plain");
                  if (droppedOrderId) handleMoveStatus(droppedOrderId, status.id);
                }}
                className="w-76 shrink-0 flex flex-col rounded-3xl bg-[#FAF8F5] border border-[#141413]/10 max-h-[82vh]"
              >
                {/* Column Header */}
                <div className="p-3.5 bg-white rounded-t-3xl border-b border-[#141413]/8 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: status.color }}
                      />
                      <h4 className="font-black text-xs text-[#141413]">
                        {status.label}
                      </h4>
                    </div>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#141413]/8 text-[#141413]">
                      {columnOrders.length}
                    </span>
                  </div>

                  <div className="flex justify-between text-[11px] text-[#6A675F] pt-1">
                    <span>Объём: {colTotalSqm} м²</span>
                    <span className="font-bold text-[#141413] tabular-nums">
                      {formatPrice(colTotalSum)}
                    </span>
                  </div>
                </div>

                {/* Column Cards Container */}
                <div className="p-2.5 overflow-y-auto space-y-2.5 flex-1">
                  {columnOrders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#6A675F]/60 border border-dashed border-[#141413]/10 rounded-2xl">
                      Нет заказов
                    </div>
                  ) : (
                    columnOrders.map((order) => {
                      const cleanPhone = order.customerPhone?.replace(/\D/g, "");
                      return (
                        <div
                          key={order.id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData("text/plain", order.id);
                          }}
                          onClick={() => {
                            setActiveOrder(order);
                            setActiveDrawerTab("details");
                          }}
                          className="group p-3 rounded-2xl bg-white border border-[#141413]/8 hover:border-[#C86D51]/40 hover:shadow-md transition-all cursor-pointer space-y-2.5"
                        >
                          {/* Order Header */}
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="font-mono text-[11px] font-black text-[#141413]">
                                № {order.orderNumber}
                              </span>
                              <div className="font-bold text-xs text-[#141413] line-clamp-1 mt-0.5">
                                {order.customerName}
                              </div>
                            </div>
                            <span className="text-[10px] text-[#6A675F]">
                              {new Date(order.createdAt).toLocaleDateString("ru-RU", {
                                day: "numeric",
                                month: "short",
                              })}
                            </span>
                          </div>

                          {/* Order Metrics & Free Install Badge */}
                          <div className="flex items-center justify-between text-xs pt-1 border-t border-[#141413]/6">
                            <span className="text-[#6A675F] font-medium">
                              {order.totalSqm} м²
                            </span>
                            <span className="font-black text-[#141413] tabular-nums">
                              {formatPrice(order.estimatedTotalCost)}
                            </span>
                          </div>

                          {order.freeInstallationApplied && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EBF5F0] text-[#1E5E45]">
                              🎁 Укладка в подарок
                            </span>
                          )}

                          {/* Fast Action Buttons: Call & Chat */}
                          <div className="flex items-center justify-between pt-1 border-t border-[#141413]/6 text-xs">
                            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <a
                                href={`tel:${order.customerPhone}`}
                                className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-emerald-50 hover:text-emerald-700 text-[#141413] border border-[#141413]/10 transition-colors"
                                title="Позвонить"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={`https://wa.me/${cleanPhone}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-green-50 hover:text-green-700 text-[#141413] border border-[#141413]/10 transition-colors"
                                title="Написать в WhatsApp"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </a>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveOrder(order);
                                setActiveDrawerTab("measurer");
                              }}
                              className="text-[11px] font-bold text-[#C86D51] hover:underline flex items-center gap-1"
                            >
                              <Ruler className="w-3 h-3" />
                              <span>Лист замера</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* VIEW: TABLE */
        <div className="bg-white rounded-3xl border border-[#141413]/10 overflow-hidden shadow-2xs">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#141413]/10 text-[10px] uppercase font-bold text-[#6A675F]">
                <th className="py-3 px-4">№ Сметы</th>
                <th className="py-3 px-4">Дата</th>
                <th className="py-3 px-4">Клиент</th>
                <th className="py-3 px-4">Телефон</th>
                <th className="py-3 px-4 text-center">Статус</th>
                <th className="py-3 px-4 text-right">Площадь</th>
                <th className="py-3 px-4 text-right">Сумма</th>
                <th className="py-3 px-4 text-center">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141413]/10">
              {filteredOrders.map((order) => {
                const statusObj =
                  ORDER_STATUSES.find((s) => s.id === order.status) || ORDER_STATUSES[0];
                return (
                  <tr
                    key={order.id}
                    onClick={() => {
                      setActiveOrder(order);
                      setActiveDrawerTab("details");
                    }}
                    className="hover:bg-[#FAF8F5]/60 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-[#141413]">
                      {order.orderNumber}
                    </td>
                    <td className="py-3 px-4 text-[#6A675F]">
                      {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#141413]">
                      {order.customerName}
                    </td>
                    <td className="py-3 px-4 font-mono text-[#6A675F]">
                      {order.customerPhone}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusObj.badgeBg}`}>
                        {statusObj.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-semibold">
                      {order.totalSqm} м²
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-black text-[#141413]">
                      {formatPrice(order.estimatedTotalCost)}
                    </td>
                    <td className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => {
                          setActiveOrder(order);
                          setIsPrintModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10 inline-flex items-center gap-1 text-[11px] font-bold"
                      >
                        <Printer className="w-3.5 h-3.5 text-[#C86D51]" />
                        <span>Печать</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ORDER DETAILS & MEASURER SHEET DRAWER */}
      <AnimatePresence>
        {activeOrder && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveOrder(null)}
              className="absolute inset-0"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
              className="relative w-full max-w-2xl bg-white shadow-2xl border-l border-[#141413]/10 h-full flex flex-col z-10"
            >
              {/* Drawer Header */}
              <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#141413]/8 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black px-2 py-0.5 rounded-md bg-[#141413] text-white">
                      № {activeOrder.orderNumber}
                    </span>
                    <span className="text-xs text-[#6A675F]">
                      {new Date(activeOrder.createdAt).toLocaleString("ru-RU")}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#141413] mt-1">
                    {activeOrder.customerName} • {activeOrder.customerPhone}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPrintModalOpen(true)}
                    className="py-1.5 px-3 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/15 text-xs font-bold text-[#141413] flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#C86D51]" />
                    <span>Печать сметы</span>
                  </button>
                  <button
                    onClick={() => setActiveOrder(null)}
                    className="p-2 rounded-xl text-[#6A675F] hover:text-[#141413] hover:bg-black/5 transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Status Switcher Tabs in Drawer */}
              <div className="px-4 py-3 bg-white border-b border-[#141413]/6 flex items-center gap-1.5 overflow-x-auto">
                <span className="text-[11px] font-bold text-[#6A675F] mr-1 shrink-0">Статус:</span>
                {ORDER_STATUSES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleMoveStatus(activeOrder.id, s.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                      activeOrder.status === s.id
                        ? "bg-[#141413] text-white border-[#141413] shadow-xs"
                        : "bg-[#FAF8F5] text-[#6A675F] border-[#141413]/10 hover:text-[#141413]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Drawer View Mode Switcher */}
              <div className="px-5 pt-3 bg-white flex gap-2 border-b border-[#141413]/8">
                <button
                  type="button"
                  onClick={() => setActiveDrawerTab("details")}
                  className={`pb-2.5 px-3 font-bold text-xs border-b-2 transition-all ${
                    activeDrawerTab === "details"
                      ? "border-[#C86D51] text-[#C86D51]"
                      : "border-transparent text-[#6A675F] hover:text-[#141413]"
                  }`}
                >
                  Детали заказа и материалы
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDrawerTab("measurer")}
                  className={`pb-2.5 px-3 font-bold text-xs border-b-2 transition-all flex items-center gap-1.5 ${
                    activeDrawerTab === "measurer"
                      ? "border-[#C86D51] text-[#C86D51]"
                      : "border-transparent text-[#6A675F] hover:text-[#141413]"
                  }`}
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Лист замера (Объект)</span>
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {activeDrawerTab === "details" ? (
                  <div className="space-y-5">
                    {/* Customer & Address */}
                    <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 text-xs">
                      <div>
                        <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Адрес:</span>
                        <span className="font-semibold text-[#141413]">
                          {activeOrder.address || "Не указан"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Связь:</span>
                        <span className="font-semibold text-[#141413]">{activeOrder.contactMethod}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-[#6A675F] block text-[10px] uppercase font-bold">Комментарий:</span>
                        <span className="text-[#141413]">{activeOrder.comment || "Нет"}</span>
                      </div>
                    </div>

                    {/* Items table */}
                    <div className="space-y-2">
                      <h4 className="font-black text-xs uppercase tracking-wider text-[#141413]">
                        Спецификация по комнатам:
                      </h4>
                      <div className="rounded-2xl border border-[#141413]/10 overflow-hidden text-xs">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-[#FAF8F5] border-b border-[#141413]/10 text-[10px] uppercase font-bold text-[#6A675F]">
                              <th className="py-2 px-3">Комната</th>
                              <th className="py-2 px-3">Позиция</th>
                              <th className="py-2 px-3 text-center">Кол-во</th>
                              <th className="py-2 px-3 text-right">Площадь</th>
                              <th className="py-2 px-3 text-right">Сумма</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#141413]/8">
                            {activeOrder.items?.map((item: any) => (
                              <tr key={item.id} className="bg-white">
                                <td className="py-2.5 px-3 font-semibold text-[#141413]">
                                  {item.roomName || "Гостиная"}
                                </td>
                                <td className="py-2.5 px-3">
                                  <div className="font-bold text-[#141413]">{item.title}</div>
                                  <div className="font-mono text-[10px] text-[#6A675F]">{item.sku}</div>
                                </td>
                                <td className="py-2.5 px-3 text-center font-bold">
                                  {item.packsCount} {item.itemType === "SKIRTING" ? "пл." : "уп."}
                                </td>
                                <td className="py-2.5 px-3 text-right text-[#6A675F] tabular-nums">
                                  {item.totalSqm} {item.itemType === "SKIRTING" ? "пог.м" : "м²"}
                                </td>
                                <td className="py-2.5 px-3 text-right font-black text-[#141413] tabular-nums">
                                  {formatPrice(item.subtotal)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Total Box */}
                    <div className="p-4 rounded-2xl bg-[#141413] text-white flex justify-between items-center">
                      <div>
                        <span className="text-xs text-white/70">Итоговая стоимость сметы:</span>
                        {activeOrder.freeInstallationApplied && (
                          <span className="text-xs text-emerald-400 font-bold block">
                            ✓ Укладка в подарок
                          </span>
                        )}
                      </div>
                      <span className="text-2xl font-black text-amber-300 font-mono tabular-nums">
                        {formatPrice(activeOrder.estimatedTotalCost)}
                      </span>
                    </div>
                  </div>
                ) : (
                  /* TAB 2: DIGITAL MEASURER SHEET */
                  <DigitalMeasurerSheet
                    order={activeOrder}
                    onSave={handleSaveMeasurer}
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Printable Manager Official Blank */}
      {activeOrder && (
        <ManagerOrderPrintModal
          order={activeOrder}
          isOpen={isPrintModalOpen}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}
    </div>
  );
}
