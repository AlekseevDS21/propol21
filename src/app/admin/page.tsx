"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Layers,
  Gift,
  Bell,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  X,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Search,
  DollarSign,
  TrendingUp,
  Percent,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function AdminPage() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [loginEmail, setLoginEmail] = useState("admin@propol21.ru");
  const [loginPassword, setLoginPassword] = useState("propol2026admin");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active admin tab
  const [activeTab, setActiveTab] = useState<
    "orders" | "catalog" | "promos" | "notifications" | "settings"
  >("orders");

  // Data states
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [promos, setPromos] = useState<any[]>([]);
  const [configs, setConfigs] = useState<any[]>([]);
  const [notifLogs, setNotifLogs] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  // Bulk Price Modal state
  const [isBulkPriceModalOpen, setIsBulkPriceModalOpen] = useState(false);
  const [bulkBrandId, setBulkBrandId] = useState("ALL");
  const [bulkPercent, setBulkPercent] = useState<number>(5);

  // Edit / Create Product Modal state
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        loadAllData();
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        loadAllData();
      } else {
        setLoginError(data.error || "Ошибка входа");
      }
    } catch (err: any) {
      setLoginError(err.message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [ordRes, prodRes, promoRes, notifRes, setRes] = await Promise.all([
        fetch("/api/admin/orders").then((r) => r.json()),
        fetch("/api/admin/products").then((r) => r.json()),
        fetch("/api/admin/promotions").then((r) => r.json()),
        fetch("/api/admin/notifications").then((r) => r.json()),
        fetch("/api/admin/settings").then((r) => r.json()),
      ]);

      if (ordRes.success) setOrders(ordRes.orders);
      if (prodRes.success) {
        setProducts(prodRes.products);
        setCategories(prodRes.categories);
        setBrands(prodRes.brands);
      }
      if (promoRes.success) setPromos(promoRes.promotions);
      if (notifRes.success) {
        setConfigs(notifRes.configs);
        setNotifLogs(notifRes.logs);
      }
      if (setRes.success) setSiteSettings(setRes.settings);
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Status changer for orders
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
        showMessage("Статус заказа обновлен");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Bulk price changer
  const handleApplyBulkPrice = async () => {
    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandId: bulkBrandId,
          percentageChange: bulkPercent,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showMessage(data.message);
        setIsBulkPriceModalOpen(false);
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Send Test Notification
  const handleTestNotification = async (channel: string) => {
    try {
      showMessage(`Отправка тестового запроса в ${channel}...`);
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel }),
      });
      const data = await res.json();
      if (data.success) {
        showMessage(`✅ ${data.message}`);
        // Reload logs
        const notifRes = await fetch("/api/admin/notifications").then((r) => r.json());
        if (notifRes.success) setNotifLogs(notifRes.logs);
      } else {
        showMessage(`❌ Ошибка: ${data.error}`);
      }
    } catch (err: any) {
      showMessage(`❌ Сетевая ошибка: ${err.message}`);
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteSettings),
      });
      const data = await res.json();
      if (data.success) {
        showMessage("Настройки сайта успешно сохранены!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const showMessage = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(""), 4000);
  };

  // ── Product CRUD ───────────────────────────────────────────────
  const emptyProduct = {
    title: "",
    sku: "",
    categoryId: "",
    brandId: "",
    pricePerSqm: 0,
    oldPricePerSqm: null as number | null,
    packSqm: 1.98,
    thicknessMm: null as number | null,
    wearClass: null as string | null,
    pattern: null as string | null,
    waterResistance: null as string | null,
    textureImage: "",
    interiorImage: null as string | null,
    description: null as string | null,
    badges: null as string | null,
    isEligibleForFreeInstall: false,
    isInStock: true,
  };

  const openCreateProduct = () => {
    setEditingProduct({ ...emptyProduct });
    setIsProductModalOpen(true);
  };

  const openEditProduct = (p: any) => {
    setEditingProduct({ ...p });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const isNew = !editingProduct.id;
    try {
      const res = await fetch("/api/admin/products", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      const data = await res.json();
      if (data.success) {
        showMessage(isNew ? "Товар создан!" : "Товар обновлён!");
        setIsProductModalOpen(false);
        setEditingProduct(null);
        loadAllData();
      } else {
        showMessage(`❌ Ошибка: ${data.error}`);
      }
    } catch (err: any) {
      showMessage(`❌ ${err.message}`);
    }
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (!confirm(`Удалить товар «${title}»? Это действие необратимо.`)) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showMessage("Товар удалён.");
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        showMessage(`❌ ${data.error}`);
      }
    } catch (err: any) {
      showMessage(`❌ ${err.message}`);
    }
  };

  // Login view
  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#141413]/10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#141413] text-[#FAF8F5] flex items-center justify-center font-black text-xl">
              ПП
            </div>
            <h1 className="text-2xl font-black text-[#141413]">Панель управления</h1>
            <p className="text-xs text-[#6A675F]">
              Салон «ПроПол21» • ТСК «Чувашгосснаб», Чебоксары
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#141413] mb-1">
                Email администратора:
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#141413] mb-1">Пароль:</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-sm shadow-md transition-colors"
            >
              {isLoggingIn ? "Вход..." : "Войти в систему"}
            </button>
          </form>

          <div className="text-center">
            <Link href="/" className="text-xs font-bold text-[#C86D51] hover:underline">
              ← Вернуться на витрину магазина
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center text-sm font-semibold text-[#6A675F]">
        Загрузка панели управления...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-[#141413] text-white px-4 py-3 flex items-center justify-between border-b border-white/10 sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#C86D51] text-white flex items-center justify-center font-black text-sm">
              ПП
            </div>
            <span className="font-extrabold text-base">
              ПроПол21 <span className="text-[#C86D51] text-xs font-normal">CMS</span>
            </span>
          </Link>

          <span className="hidden sm:inline text-white/30">|</span>

          <span className="hidden sm:inline text-xs text-white/70">
            {currentUser?.name || "Администратор"}
          </span>
        </div>

        {/* Global Feedback Banner */}
        {actionMessage && (
          <div className="px-3 py-1 rounded-lg bg-[#1E5E45] text-white text-xs font-semibold animate-fade-in">
            {actionMessage}
          </div>
        )}

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="text-xs font-semibold text-white/80 hover:text-white px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
          >
            Открыть сайт ↗
          </Link>

          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-white/60 hover:text-red-400 hover:bg-white/5 transition-colors"
            title="Выйти"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Admin Navigation Tabs */}
      <div className="bg-white border-b border-[#141413]/8 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2">
          {[
            { id: "orders", label: "Заявки и заказы", icon: Package, badge: orders.length },
            { id: "catalog", label: "Каталог товаров", icon: Layers, badge: products.length },
            { id: "promos", label: "Акции и промо", icon: Gift, badge: promos.length },
            { id: "notifications", label: "Мультиканальный Hub", icon: Bell },
            { id: "settings", label: "Реквизиты и настройки", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-[#141413] text-white shadow-xs"
                    : "text-[#6A675F] hover:text-[#141413] hover:bg-black/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full tabular-nums ${
                      activeTab === tab.id ? "bg-[#C86D51] text-white" : "bg-[#FAF8F5] text-[#6A675F]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {/* ================= TAB 1: ORDERS DASHBOARD ================= */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-[#141413]">
                  Управление заказами и заявками
                </h2>
                <p className="text-xs text-[#6A675F]">
                  Все входящие заявки на бронирование, замер и результаты 2-минутного квиза
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/api/admin/orders?format=csv"
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#141413]/10 hover:border-[#141413]/25 font-bold text-xs text-[#141413] flex items-center gap-1.5 shadow-2xs"
                >
                  <Download className="w-4 h-4 text-[#C86D51]" />
                  <span>Экспорт в Excel / CSV</span>
                </a>

                <button
                  onClick={loadAllData}
                  className="p-2 rounded-xl bg-white border border-[#141413]/10 hover:bg-black/5 text-[#6A675F]"
                  title="Обновить список"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-3xl border border-[#141413]/10 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF8F5] border-b border-[#141413]/8 text-[#6A675F] font-bold">
                    <tr>
                      <th className="p-3.5">№ Заказа / Источник</th>
                      <th className="p-3.5">Клиент / Связь</th>
                      <th className="p-3.5">Параметры</th>
                      <th className="p-3.5">Сумма сметы</th>
                      <th className="p-3.5">Запрошенные услуги</th>
                      <th className="p-3.5">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/6">
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#6A675F]">
                          Новых заявок пока нет
                        </td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                          <td className="p-3.5 align-top">
                            <div className="font-bold text-[#141413]">{o.orderNumber}</div>
                            <div className="text-[10px] text-[#6A675F] mt-0.5">
                              {new Date(o.createdAt).toLocaleString("ru-RU")}
                            </div>
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#EFE9DD] text-[#141413]">
                              {o.source}
                            </span>
                          </td>

                          <td className="p-3.5 align-top">
                            <div className="font-bold text-[#141413]">{o.customerName}</div>
                            <a
                              href={`tel:${o.customerPhone}`}
                              className="text-[#C86D51] font-semibold hover:underline block"
                            >
                              {o.customerPhone}
                            </a>
                            <div className="text-[10px] text-[#6A675F] mt-0.5">
                              Связь: {o.contactMethod}
                            </div>
                            {o.address && (
                              <div className="text-[10px] text-[#6A675F] mt-1 max-w-xs">
                                📍 {o.address}
                              </div>
                            )}
                          </td>

                          <td className="p-3.5 align-top tabular-nums">
                            <div className="font-bold text-[#141413]">{o.totalSqm} м²</div>
                            <div className="text-[10px] text-[#6A675F]">
                              {o.totalPacks} уп.
                            </div>
                            {o.comment && (
                              <div className="text-[10px] text-[#6A675F] mt-1 max-w-xs whitespace-pre-line">
                                💬 {o.comment}
                              </div>
                            )}
                          </td>

                          <td className="p-3.5 align-top tabular-nums">
                            <div className="font-black text-sm text-[#141413]">
                              {formatPrice(o.estimatedTotalCost)}
                            </div>
                            <div className="text-[10px] text-[#1E5E45] font-semibold">
                              Без предоплаты
                            </div>
                          </td>

                          <td className="p-3.5 align-top">
                            <div className="space-y-1">
                              {o.freeInstallationApplied && (
                                <span className="inline-block px-2 py-0.5 rounded-full bg-[#EBF5F0] text-[#1E5E45] text-[10px] font-bold">
                                  🎁 Укладка в подарок
                                </span>
                              )}
                              {o.servicesRequested && (
                                <div className="text-[10px] text-[#6A675F]">
                                  {o.servicesRequested}
                                </div>
                              )}
                            </div>
                          </td>

                          <td className="p-3.5 align-top">
                            <select
                              value={o.status}
                              onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                                o.status === "NEW"
                                  ? "bg-amber-50 text-amber-700 border-amber-300"
                                  : o.status === "IN_PROGRESS"
                                  ? "bg-blue-50 text-blue-700 border-blue-300"
                                  : o.status === "COMPLETED"
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                  : "bg-gray-100 text-gray-700 border-gray-300"
                              }`}
                            >
                              <option value="NEW">Новая заявка</option>
                              <option value="IN_PROGRESS">В работе</option>
                              <option value="MEASUREMENT_SCHEDULED">Замер назначен</option>
                              <option value="WAREHOUSE_PICKING">Комплектуется</option>
                              <option value="COMPLETED">Завершена</option>
                              <option value="CANCELLED">Отменена</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: CATALOG MANAGEMENT ================= */}
        {activeTab === "catalog" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-[#141413]">Каталог напольных покрытий</h2>
                <p className="text-xs text-[#6A675F]">
                  Всего товаров: {products.length} • Quick-Step, Clix Floor, Alta Step, Tarkett
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={openCreateProduct}
                  className="px-3.5 py-2 rounded-xl bg-[#141413] text-white hover:bg-[#C86D51] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Новый товар</span>
                </button>
                <button
                  onClick={() => setIsBulkPriceModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#141413]/10 hover:border-[#141413]/25 font-bold text-xs text-[#141413] flex items-center gap-1.5 shadow-2xs"
                >
                  <Percent className="w-4 h-4 text-[#C86D51]" />
                  <span>Пакетное изменение цен</span>
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-[#141413]/10 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF8F5] border-b border-[#141413]/8 text-[#6A675F] font-bold">
                    <tr>
                      <th className="p-3.5">Товар / Фото</th>
                      <th className="p-3.5">Бренд & Категория</th>
                      <th className="p-3.5">Характеристики</th>
                      <th className="p-3.5">Цена / м²</th>
                      <th className="p-3.5">Наличие</th>
                      <th className="p-3.5 text-right">Уп. / Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/6">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.textureImage}
                              alt={p.title}
                              className="w-12 h-12 rounded-xl object-cover border border-[#141413]/6 shrink-0"
                            />
                            <div>
                              <div className="font-bold text-[#141413] line-clamp-1">{p.title}</div>
                              <div className="text-[10px] text-[#6A675F] font-mono">
                                Арт. {p.sku}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="p-3.5">
                          <div className="font-bold text-[#141413]">{p.brand?.name}</div>
                          <div className="text-[10px] text-[#6A675F]">{p.category?.name}</div>
                        </td>

                        <td className="p-3.5">
                          <div className="text-[11px] text-[#141413]">
                            {p.wearClass ? `${p.wearClass} класс` : ""}{" "}
                            {p.thicknessMm ? `• ${p.thicknessMm} мм` : ""}
                          </div>
                          <div className="text-[10px] text-[#6A675F]">
                            {p.waterResistance || ""}
                          </div>
                        </td>

                        <td className="p-3.5 tabular-nums">
                          <div className="font-black text-sm text-[#141413]">
                            {formatPrice(p.pricePerSqm)}
                          </div>
                          {p.oldPricePerSqm && (
                            <div className="text-[10px] text-[#6A675F] line-through">
                              {formatPrice(p.oldPricePerSqm)}
                            </div>
                          )}
                        </td>

                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded-full bg-[#EBF5F0] text-[#1E5E45] font-bold text-[10px]">
                            В наличии
                          </span>
                        </td>

                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openEditProduct(p)}
                              className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#141413] hover:text-white border border-[#141413]/10 transition-colors"
                              title="Редактировать"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.title)}
                              className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-red-500 hover:text-white border border-[#141413]/10 transition-colors"
                              title="Удалить"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: PROMOTIONS ================= */}
        {activeTab === "promos" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-[#141413]">Управление промо-акциями</h2>
              <p className="text-xs text-[#6A675F]">
                Флагманские скидки, порог для бесплатной укладки (50 м²) и маркировка интернет-рекламы (ERID)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {promos.map((pr) => (
                <div
                  key={pr.id}
                  className="p-5 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C86D51] text-white text-[10px] font-bold">
                      {pr.shortBadge}
                    </span>
                    <span className="text-[11px] font-bold text-[#1E5E45]">Активна</span>
                  </div>

                  <h3 className="font-bold text-sm text-[#141413]">{pr.title}</h3>
                  <p className="text-xs text-[#6A675F] leading-relaxed">{pr.description}</p>

                  <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#141413]/6 text-xs space-y-1">
                    <div>
                      <strong>Порог активации:</strong> {pr.minSqmThreshold} м²
                    </div>
                    {pr.savingText && (
                      <div className="text-[#C86D51] font-bold">
                        {pr.savingText}
                      </div>
                    )}
                    {pr.erid && (
                      <div className="text-[10px] text-[#6A675F]">ERID: {pr.erid}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: MULTI-CHANNEL NOTIFICATIONS HUB ================= */}
        {activeTab === "notifications" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-[#141413]">
                Центр мультиканальных уведомлений
              </h2>
              <p className="text-xs text-[#6A675F]">
                Мгновенное оповещение менеджеров салона «ПроПол21» при поступлении новых заказов
              </p>
            </div>

            {/* Channels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Telegram Bot */}
              <div className="p-5 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#24A1DE] text-white flex items-center justify-center font-bold text-sm">
                      TG
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#141413]">Telegram Bot</h3>
                      <p className="text-[11px] text-[#6A675F]">Группа менеджеров и личные чаты</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#EBF5F0] text-[#1E5E45] font-bold text-[10px]">
                    Подключен
                  </span>
                </div>

                <p className="text-xs text-[#6A675F] leading-relaxed">
                  Отправляет отформатированную карточку заказа: номер телефона, выбранный ламинат/кварц-винил,
                  квадратные метры, флаг «Укладка в подарок» и адрес объекта.
                </p>

                <button
                  onClick={() => handleTestNotification("TELEGRAM")}
                  className="w-full py-2.5 rounded-xl bg-[#24A1DE] hover:bg-[#1C82B5] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Отправить тестовое уведомление в Telegram</span>
                </button>
              </div>

              {/* Email SMTP */}
              <div className="p-5 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#141413] text-white flex items-center justify-center font-bold text-sm">
                      @
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#141413]">Email (SMTP)</h3>
                      <p className="text-[11px] text-[#6A675F]">
                        propol21@bk.ru, nosov77@bk.ru
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#EBF5F0] text-[#1E5E45] font-bold text-[10px]">
                    Подключен
                  </span>
                </div>

                <p className="text-xs text-[#6A675F] leading-relaxed">
                  Дублирует подробные спецификации заказов на официальные почтовые ящики руководителей для
                  архивирования и бухгалтерской сверки.
                </p>

                <button
                  onClick={() => handleTestNotification("EMAIL_SMTP")}
                  className="w-full py-2.5 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Отправить тестовое письмо на propol21@bk.ru</span>
                </button>
              </div>

              {/* VK Messages */}
              <div className="p-5 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#0077FF] text-white flex items-center justify-center font-bold text-sm">
                      VK
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#141413]">ВКонтакте (vk.com/pro_pol21)</h3>
                      <p className="text-[11px] text-[#6A675F]">Сообщения сообщества</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#EBF5F0] text-[#1E5E45] font-bold text-[10px]">
                    Подключен
                  </span>
                </div>

                <p className="text-xs text-[#6A675F] leading-relaxed">
                  Оповещает администраторов официального сообщества ВКонтакте о новых клиентах из соцсетей.
                </p>

                <button
                  onClick={() => handleTestNotification("VK")}
                  className="w-full py-2.5 rounded-xl bg-[#0077FF] hover:bg-[#0062D6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Отправить тест в VK</span>
                </button>
              </div>

              {/* CRM Webhook */}
              <div className="p-5 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#1E5E45] text-white flex items-center justify-center font-bold text-sm">
                      API
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#141413]">Custom CRM Webhook</h3>
                      <p className="text-[11px] text-[#6A675F]">Bitrix24 / amoCRM / Green-API</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[#6A675F] font-bold text-[10px]">
                    Готов к включению
                  </span>
                </div>

                <p className="text-xs text-[#6A675F] leading-relaxed">
                  Автоматическая передача структурированного JSON-лида во внешнюю CRM-систему салона по REST API.
                </p>

                <button
                  onClick={() => handleTestNotification("WEBHOOK")}
                  className="w-full py-2.5 rounded-xl bg-[#1E5E45] hover:bg-[#164734] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Проверить отправку Webhook</span>
                </button>
              </div>
            </div>

            {/* Notification Delivery Log Table */}
            <div className="bg-white rounded-3xl border border-[#141413]/10 shadow-sm overflow-hidden space-y-3 p-5">
              <h3 className="font-black text-sm text-[#141413]">
                Журнал доставки уведомлений (Audit Log)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF8F5] border-b border-[#141413]/8 text-[#6A675F] font-bold">
                    <tr>
                      <th className="p-2.5">Время</th>
                      <th className="p-2.5">Канал</th>
                      <th className="p-2.5">Получатель</th>
                      <th className="p-2.5">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/6">
                    {notifLogs.slice(0, 10).map((lg) => (
                      <tr key={lg.id}>
                        <td className="p-2.5 text-[#6A675F] tabular-nums">
                          {new Date(lg.createdAt).toLocaleTimeString("ru-RU")}
                        </td>
                        <td className="p-2.5 font-bold text-[#141413]">{lg.channel}</td>
                        <td className="p-2.5 text-[#6A675F] font-mono text-[11px]">
                          {lg.recipient}
                        </td>
                        <td className="p-2.5">
                          {lg.status === "SUCCESS" ? (
                            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold text-[10px]">
                              Успешно доставлено
                            </span>
                          ) : (
                            <span className="text-red-700 bg-red-50 px-2 py-0.5 rounded font-bold text-[10px]">
                              Ошибка
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: SITE SETTINGS & REQUISITES ================= */}
        {activeTab === "settings" && siteSettings && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-[#141413]">
                  Реквизиты и глобальные контакты
                </h2>
                <p className="text-xs text-[#6A675F]">
                  Эти данные автоматически отображаются в шапке, футере, контактах и юридических соглашениях
                </p>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md transition-colors"
              >
                Сохранить настройки
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phones & Hours */}
              <div className="p-6 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-[#141413] border-b border-[#141413]/8 pb-2">
                  Телефоны и график работы
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-[#6A675F] mb-1">
                    Основной телефон салона:
                  </label>
                  <input
                    type="text"
                    value={siteSettings.phonePrimary || ""}
                    onChange={(e) =>
                      setSiteSettings({ ...siteSettings, phonePrimary: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6A675F] mb-1">
                    Второй рабочий телефон:
                  </label>
                  <input
                    type="text"
                    value={siteSettings.phoneSecondary || ""}
                    onChange={(e) =>
                      setSiteSettings({ ...siteSettings, phoneSecondary: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs font-bold"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#6A675F] mb-1">Будни:</label>
                    <input
                      type="text"
                      value={siteSettings.workingHoursWeekdays || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, workingHoursWeekdays: e.target.value })
                      }
                      className="w-full px-2 py-1.5 rounded-lg border border-[#141413]/15 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#6A675F] mb-1">Суббота:</label>
                    <input
                      type="text"
                      value={siteSettings.workingHoursSaturday || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, workingHoursSaturday: e.target.value })
                      }
                      className="w-full px-2 py-1.5 rounded-lg border border-[#141413]/15 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#6A675F] mb-1">Воскресенье:</label>
                    <input
                      type="text"
                      value={siteSettings.workingHoursSunday || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, workingHoursSunday: e.target.value })
                      }
                      className="w-full px-2 py-1.5 rounded-lg border border-[#141413]/15 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Legal Entity (ЗоЗПП / 152-ФЗ) */}
              <div className="p-6 rounded-3xl bg-white border border-[#141413]/10 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-[#141413] border-b border-[#141413]/8 pb-2">
                  Юридические реквизиты (Закон РФ)
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-[#6A675F] mb-1">
                    Наименование юридического лица / ИП:
                  </label>
                  <input
                    type="text"
                    value={siteSettings.legalEntityName || ""}
                    onChange={(e) =>
                      setSiteSettings({ ...siteSettings, legalEntityName: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#6A675F] mb-1">ИНН:</label>
                    <input
                      type="text"
                      value={siteSettings.inn || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, inn: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6A675F] mb-1">
                      ОГРНИП:
                    </label>
                    <input
                      type="text"
                      value={siteSettings.ogrnip || ""}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, ogrnip: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6A675F] mb-1">
                    Фактический адрес салона в Чебоксарах:
                  </label>
                  <input
                    type="text"
                    value={siteSettings.addressFull || ""}
                    onChange={(e) =>
                      setSiteSettings({ ...siteSettings, addressFull: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs"
                  />
                </div>
              </div>
            </div>
          </form>
        )}
      </main>

      {/* Bulk Price Update Modal */}
      {isBulkPriceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="font-black text-base text-[#141413]">
              Пакетное изменение цен на покрытия
            </h3>
            <p className="text-xs text-[#6A675F]">
              Позволяет быстро переоценить товары при изменении прайс-листов заводов-изготовителей.
            </p>

            <div>
              <label className="block text-xs font-bold text-[#141413] mb-1">Выберите бренд:</label>
              <select
                value={bulkBrandId}
                onChange={(e) => setBulkBrandId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-xs font-bold"
              >
                <option value="ALL">Все бренды (весь каталог)</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#141413] mb-1">
                Изменение в процентах (%):
              </label>
              <input
                type="number"
                step={1}
                value={bulkPercent}
                onChange={(e) => setBulkPercent(Number(e.target.value))}
                placeholder="+5 или -10"
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 text-sm font-bold tabular-nums"
              />
              <span className="text-[10px] text-[#6A675F] mt-1 block">
                Введите положительное число для повышения (+5%) или отрицательное для скидки (-10%).
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsBulkPriceModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#6A675F] hover:bg-black/5"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleApplyBulkPrice}
                className="px-5 py-2.5 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md"
              >
                Применить переоценку
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PRODUCT EDIT / CREATE MODAL ================= */}
      {isProductModalOpen && editingProduct !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-[#141413]/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#141413]/8">
              <h3 className="text-lg font-black text-[#141413]">
                {editingProduct.id ? "Редактировать товар" : "Добавить новый товар"}
              </h3>
              <button
                onClick={() => { setIsProductModalOpen(false); setEditingProduct(null); }}
                className="p-2 rounded-xl hover:bg-[#FAF8F5] transition-colors"
              >
                <X className="w-5 h-5 text-[#141413]" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveProduct} className="overflow-y-auto flex-1 p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#141413] mb-1">Название товара *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.title || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                    placeholder="Напр.: Quick-Step Eligna U896 Дуб светлый лакированный"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Артикул (SKU) *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.sku || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                    placeholder="Напр.: QS-ELI-U896"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Цена за м² (₽) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editingProduct.pricePerSqm || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, pricePerSqm: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Старая цена за м² (₽)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingProduct.oldPricePerSqm ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, oldPricePerSqm: e.target.value ? Number(e.target.value) : null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none tabular-nums"
                    placeholder="Оставьте пустым если нет скидки"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">м² в упаковке *</label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    step={0.01}
                    value={editingProduct.packSqm || 1.98}
                    onChange={(e) => setEditingProduct({ ...editingProduct, packSqm: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Категория *</label>
                  <select
                    required
                    value={editingProduct.categoryId || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none bg-white"
                  >
                    <option value="">— Выберите категорию —</option>
                    {categories.map((c: any) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Бренд *</label>
                  <select
                    required
                    value={editingProduct.brandId || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, brandId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none bg-white"
                  >
                    <option value="">— Выберите бренд —</option>
                    {brands.map((b: any) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Класс износостойкости</label>
                  <select
                    value={editingProduct.wearClass ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, wearClass: e.target.value || null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none bg-white"
                  >
                    <option value="">— Не указан —</option>
                    <option value="32">32</option>
                    <option value="33">33</option>
                    <option value="34">34</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Толщина (мм)</label>
                  <select
                    value={editingProduct.thicknessMm ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, thicknessMm: e.target.value ? Number(e.target.value) : null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none bg-white"
                  >
                    <option value="">— Не указана —</option>
                    <option value="8">8 мм</option>
                    <option value="10">10 мм</option>
                    <option value="12">12 мм</option>
                    <option value="4">4 мм (SPC)</option>
                    <option value="5">5 мм (SPC)</option>
                    <option value="6">6 мм (SPC)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Рисунок / Декор</label>
                  <select
                    value={editingProduct.pattern ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, pattern: e.target.value || null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none bg-white"
                  >
                    <option value="">— Любой —</option>
                    <option value="Классическая доска">Классическая доска</option>
                    <option value="Английская ёлка">Английская ёлка</option>
                    <option value="Мрамор / Камень">Мрамор / Камень</option>
                    <option value="Бетон / Лофт">Бетон / Лофт</option>
                    <option value="Ромб">Ромб</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#141413] mb-1">URL фото текстуры *</label>
                  <input
                    type="url"
                    required
                    value={editingProduct.textureImage || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, textureImage: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#141413] mb-1">URL фото в интерьере</label>
                  <input
                    type="url"
                    value={editingProduct.interiorImage ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, interiorImage: e.target.value || null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#141413] mb-1">Описание</label>
                  <textarea
                    rows={3}
                    value={editingProduct.description ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value || null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none resize-none"
                    placeholder="Краткое описание товара..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#141413] mb-1">Бейджи (через запятую)</label>
                  <input
                    type="text"
                    value={editingProduct.badges ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, badges: e.target.value || null })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#141413]/15 text-sm focus:border-[#C86D51] focus:outline-none"
                    placeholder="Хит, Акция, Новинка"
                  />
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProduct.isEligibleForFreeInstall}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isEligibleForFreeInstall: e.target.checked })}
                      className="w-4 h-4 rounded accent-[#C86D51]"
                    />
                    <span className="text-xs font-bold text-[#141413]">Укладка в подарок</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProduct.isInStock}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isInStock: e.target.checked })}
                      className="w-4 h-4 rounded accent-[#1E5E45]"
                    />
                    <span className="text-xs font-bold text-[#141413]">В наличии</span>
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#141413]/8">
                <button
                  type="button"
                  onClick={() => { setIsProductModalOpen(false); setEditingProduct(null); }}
                  className="px-5 py-2.5 rounded-xl border border-[#141413]/15 font-bold text-sm text-[#141413] hover:bg-[#FAF8F5] transition-colors"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-sm shadow-md transition-colors"
                >
                  {editingProduct.id ? "Сохранить изменения" : "Создать товар"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
