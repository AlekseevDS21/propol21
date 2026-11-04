"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
  Upload,
  Send,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Search,
  Percent,
  Calendar as CalendarIcon,
  Sparkles,
  QrCode,
  FileSpreadsheet,
  Printer,
  ChevronRight,
  Filter,
  Save,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import OrdersKanbanBoard from "@/components/admin/OrdersKanbanBoard";
import ScheduleCalendar from "@/components/admin/ScheduleCalendar";
import VisualSiteEditor from "@/components/admin/VisualSiteEditor";
import PromotionsManager from "@/components/admin/PromotionsManager";
import NotificationsCenter from "@/components/admin/NotificationsCenter";
import ShowroomPriceTagModal from "@/components/admin/ShowroomPriceTagModal";

export default function AdminPage() {
  return (
    <ToastProvider>
      <Suspense fallback={<div className="p-8 text-center text-xs text-[#6A675F]">Загрузка панели управления...</div>}>
        <AdminContent />
      </Suspense>
    </ToastProvider>
  );
}

function AdminContent() {
  const searchParams = useSearchParams();
  const urlTab = searchParams.get("tab") as any;

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [loginEmail, setLoginEmail] = useState("admin@propol21.ru");
  const [loginPassword, setLoginPassword] = useState("propol2026admin");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active admin tab
  const [activeTab, setActiveTab] = useState<
    "orders" | "calendar" | "catalog" | "visual-editor" | "promos" | "notifications" | "settings"
  >(urlTab || "orders");

  useEffect(() => {
    if (urlTab) setActiveTab(urlTab);
  }, [urlTab]);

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

  // Catalog specific states
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState("ALL");
  const [catalogBrandFilter, setCatalogBrandFilter] = useState("ALL");
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [isPriceTagModalOpen, setIsPriceTagModalOpen] = useState(false);
  const [priceTagProducts, setPriceTagProducts] = useState<any[]>([]);

  // Excel Import / Export modal
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [excelPreview, setExcelPreview] = useState<any | null>(null);
  const [isExcelUploading, setIsExcelUploading] = useState(false);

  // Bulk Price Modal state
  const [isBulkPriceModalOpen, setIsBulkPriceModalOpen] = useState(false);
  const [bulkBrandId, setBulkBrandId] = useState("ALL");
  const [bulkPercent, setBulkPercent] = useState<number>(5);

  // Edit / Create Product Modal state
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  const { success, error: toastError } = useToast();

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

  // Orders update handler
  const handleUpdateOrder = async (orderId: string, updates: any) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderId, ...updates }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, ...data.order } : o))
        );
        success("Заказ обновлен!", `Статус / данные заказа успешно изменены.`);
      }
    } catch (err: any) {
      toastError("Ошибка", err.message);
    }
  };

  // Settings update handler (Visual editor & site settings)
  const handleSaveSettings = async (updatedSettings: any) => {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedSettings),
    });
    const data = await res.json();
    if (data.success) {
      setSiteSettings(data.settings);
      loadAllData();
    } else {
      throw new Error(data.error || "Не удалось сохранить настройки");
    }
  };

  // Bulk Price Update Handler
  const handleBulkPriceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const targetProducts = products.filter(
        (p) => bulkBrandId === "ALL" || p.brandId === bulkBrandId
      );

      for (const p of targetProducts) {
        const factor = 1 + bulkPercent / 100;
        const newPrice = Math.round(p.pricePerSqm * factor);
        await fetch("/api/admin/products", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: p.id,
            pricePerSqm: newPrice,
            oldPricePerSqm: p.pricePerSqm,
          }),
        });
      }

      success(
        "Цены обновлены!",
        `Изменены цены для ${targetProducts.length} товаров на ${bulkPercent > 0 ? "+" : ""}${bulkPercent}%`
      );
      setIsBulkPriceModalOpen(false);
      loadAllData();
    } catch (err: any) {
      toastError("Ошибка обновления цен", err.message);
    }
  };

  // Product Edit / Create Handlers
  const openCreateProduct = () => {
    setEditingProduct({
      title: "",
      sku: `QS-${Math.floor(1000 + Math.random() * 9000)}`,
      categoryId: categories[0]?.id || "",
      brandId: brands[0]?.id || "",
      pricePerSqm: 2490,
      oldPricePerSqm: 2890,
      packSqm: 1.835,
      rollWidths: "",
      wearClass: "33",
      thicknessMm: 8.0,
      waterResistance: "Водостойкий 72ч",
      pattern: "Классическая доска",
      bevel: "4-сторонняя",
      lockType: "Uniclic",
      inStock: true,
      stockQuantitySqm: 150,
      badges: "Укладка в подарок,Хит",
      isEligibleForFreeInstall: true,
      textureImage:
        "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg",
      interiorImage:
        "/images/gallery/work_avenyu.jpg",
      description: "Официальная коллекция с повышенной защитой от царапин Scratch Guard.",
    });
    setIsProductModalOpen(true);
  };

  const openEditProduct = (p: any) => {
    setEditingProduct({ ...p });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isCreate = !editingProduct.id;
      const res = await fetch("/api/admin/products", {
        method: isCreate ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      const data = await res.json();
      if (data.success) {
        success(
          isCreate ? "Товар добавлен!" : "Товар обновлен!",
          editingProduct.title
        );
        setIsProductModalOpen(false);
        setEditingProduct(null);
        loadAllData();
      }
    } catch (err: any) {
      toastError("Ошибка", err.message);
    }
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (!confirm(`Удалить товар «${title}»?`)) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        success("Товар удален", title);
        loadAllData();
      }
    } catch (err: any) {
      toastError("Ошибка удаления", err.message);
    }
  };

  // Excel Upload & Preview Handlers
  const handleExcelFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExcelFile(file);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("execute", "false"); // preview mode

    setIsExcelUploading(true);
    try {
      const res = await fetch("/api/admin/products/excel", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setExcelPreview(data);
      } else {
        toastError("Ошибка парсинга Excel", data.error);
      }
    } catch (err: any) {
      toastError("Ошибка файла", err.message);
    } finally {
      setIsExcelUploading(false);
    }
  };

  const handleExcelExecuteUpload = async () => {
    if (!excelFile) return;
    setIsExcelUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", excelFile);
      formData.append("execute", "true");

      const res = await fetch("/api/admin/products/excel", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        success("Каталог синхронизирован!", data.message);
        setIsExcelModalOpen(false);
        setExcelPreview(null);
        setExcelFile(null);
        loadAllData();
      } else {
        toastError("Ошибка импорта", data.error);
      }
    } catch (err: any) {
      toastError("Ошибка импорта", err.message);
    } finally {
      setIsExcelUploading(false);
    }
  };

  // Showroom Price Tags
  const handlePrintPriceTags = (itemsToPrint?: any[]) => {
    const targets = itemsToPrint || products.filter((p) => selectedProductIds.includes(p.id));
    if (targets.length === 0) {
      toastError("Товары не выбраны", "Выберите хотя бы один товар галочкой для печати ценника.");
      return;
    }
    setPriceTagProducts(targets);
    setIsPriceTagModalOpen(true);
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const q = catalogSearch.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.title?.toLowerCase().includes(q) ||
      p.sku?.toLowerCase().includes(q) ||
      p.brand?.name?.toLowerCase().includes(q);

    const matchesCategory =
      catalogCategoryFilter === "ALL" || p.categoryId === catalogCategoryFilter;
    const matchesBrand =
      catalogBrandFilter === "ALL" || p.brandId === catalogBrandFilter;

    return matchesSearch && matchesCategory && matchesBrand;
  });

  // Login view
  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#141413]/10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/images/logo.png"
              alt="ПроПол21"
              className="h-12 w-auto mx-auto object-contain"
            />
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
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] p-1 flex items-center justify-center shrink-0">
              <img src="/images/logo-icon.png" alt="ПроПол21" className="w-6 h-6 object-contain" />
            </div>
            <span className="font-extrabold text-base">
              ПроПол<span className="text-[#C86D51]">21</span> <span className="text-[#C86D51] text-xs font-normal">CMS 2026</span>
            </span>
          </Link>

          <span className="hidden sm:inline text-white/30">|</span>
          <span className="hidden sm:inline text-xs text-white/70">
            {currentUser?.name || "Менеджер салона"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadAllData}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white/80 transition-colors"
            title="Обновить данные"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>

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

      {/* Main Admin Navigation Tabs (12 Modules Hub) */}
      <div className="bg-white border-b border-[#141413]/8 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto py-2">
          {[
            { id: "orders", label: "Канбан заявок", icon: Package, badge: orders.length },
            { id: "calendar", label: "Календарь выездов", icon: CalendarIcon },
            { id: "catalog", label: "Каталог и склад", icon: Layers, badge: products.length },
            { id: "visual-editor", label: "Визуальный конструктор", icon: Sparkles },
            { id: "promos", label: "Управление акциями", icon: Gift, badge: promos.length },
            { id: "notifications", label: "Центр уведомлений", icon: Bell },
            { id: "settings", label: "Реквизиты и салон", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                  isTabActive
                    ? "bg-[#141413] text-white shadow-xs"
                    : "text-[#6A675F] hover:text-[#141413] hover:bg-black/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full tabular-nums ${
                      isTabActive
                        ? "bg-[#C86D51] text-white"
                        : "bg-[#FAF8F5] text-[#6A675F]"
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
        {/* ================= TAB 1: KANBAN ORDERS ================= */}
        {activeTab === "orders" && (
          <OrdersKanbanBoard
            orders={orders}
            onUpdateOrder={handleUpdateOrder}
            onRefresh={loadAllData}
          />
        )}

        {/* ================= TAB 2: SCHEDULE CALENDAR ================= */}
        {activeTab === "calendar" && (
          <ScheduleCalendar
            orders={orders}
            onUpdateOrder={handleUpdateOrder}
            onSelectOrder={(ord) => {
              setActiveTab("orders");
            }}
          />
        )}

        {/* ================= TAB 3: CATALOG & EXCEL & SHOWROOM TAGS ================= */}
        {activeTab === "catalog" && (
          <div className="space-y-5">
            {/* Catalog Controls Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-4 rounded-3xl border border-[#141413]/10 shadow-2xs">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#141413]">
                  Каталог напольных покрытий и склад
                </h2>
                <p className="text-xs text-[#6A675F]">
                  Всего позиций: {products.length} • Excel выгрузка/загрузка • Печать ценников с QR-кодом
                </p>
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openCreateProduct}
                  className="py-2 px-3.5 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Новый товар</span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePrintPriceTags()}
                  className="py-2 px-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/15 text-[#141413] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <QrCode className="w-3.5 h-3.5 text-[#C86D51]" />
                  <span>Печать ценников ({selectedProductIds.length || "Все"})</span>
                </button>

                <a
                  href="/api/admin/products/excel"
                  className="py-2 px-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/15 text-[#141413] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Экспорт .xlsx</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsExcelModalOpen(true)}
                  className="py-2 px-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/15 text-[#141413] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  <span>Импорт .xlsx</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsBulkPriceModalOpen(true)}
                  className="py-2 px-3 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#141413]/15 text-[#141413] font-bold text-xs flex items-center gap-1 shadow-2xs"
                >
                  <Percent className="w-3.5 h-3.5 text-[#C86D51]" />
                  <span>Цены %</span>
                </button>
              </div>
            </div>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row gap-3 bg-white p-3 rounded-2xl border border-[#141413]/10 text-xs">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6A675F]" />
                <input
                  type="text"
                  placeholder="Поиск по названию или артикулу..."
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/10 font-semibold"
                />
              </div>

              <select
                value={catalogCategoryFilter}
                onChange={(e) => setCatalogCategoryFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/10 font-bold"
              >
                <option value="ALL">Все категории ({categories.length})</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={catalogBrandFilter}
                onChange={(e) => setCatalogBrandFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#141413]/10 font-bold"
              >
                <option value="ALL">Все бренды ({brands.length})</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-[#141413]/10 shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#FAF8F5] border-b border-[#141413]/10 text-[10px] uppercase font-bold text-[#6A675F]">
                      <th className="py-3 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={
                            selectedProductIds.length === filteredProducts.length &&
                            filteredProducts.length > 0
                          }
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedProductIds(filteredProducts.map((p) => p.id));
                            } else {
                              setSelectedProductIds([]);
                            }
                          }}
                          className="w-4 h-4 rounded text-[#C86D51]"
                        />
                      </th>
                      <th className="py-3 px-3">Товар / Фото</th>
                      <th className="py-3 px-3">Бренд & Категория</th>
                      <th className="py-3 px-3">Характеристики / Рулоны</th>
                      <th className="py-3 px-3">Цена за м²</th>
                      <th className="py-3 px-3 text-center">Наличие</th>
                      <th className="py-3 px-3 text-right">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/8">
                    {filteredProducts.map((p) => {
                      const isSelected = selectedProductIds.includes(p.id);
                      return (
                        <tr
                          key={p.id}
                          className={`hover:bg-[#FAF8F5]/60 transition-colors ${
                            isSelected ? "bg-[#FAF8F5]" : ""
                          }`}
                        >
                          <td className="py-3 px-3 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedProductIds((prev) => [...prev, p.id]);
                                } else {
                                  setSelectedProductIds((prev) =>
                                    prev.filter((id) => id !== p.id)
                                  );
                                }
                              }}
                              className="w-4 h-4 rounded text-[#C86D51]"
                            />
                          </td>

                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.textureImage}
                                alt={p.title}
                                className="w-12 h-12 rounded-xl object-cover border border-[#141413]/10 shrink-0"
                              />
                              <div>
                                <div className="font-bold text-[#141413] line-clamp-1">
                                  {p.title}
                                </div>
                                <div className="font-mono text-[10px] text-[#6A675F]">
                                  Арт. {p.sku}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-3">
                            <div className="font-bold text-[#141413]">{p.brand?.name}</div>
                            <div className="text-[10px] text-[#6A675F]">{p.category?.name}</div>
                          </td>

                          <td className="py-3 px-3">
                            <div className="text-[11px] text-[#141413]">
                              {p.wearClass ? `${p.wearClass} класс` : ""}{" "}
                              {p.thicknessMm ? `• ${p.thicknessMm} мм` : ""}
                            </div>
                            {p.rollWidths ? (
                              <div className="text-[10px] font-bold text-blue-800">
                                Рулоны: {p.rollWidths} м
                              </div>
                            ) : (
                              <div className="text-[10px] text-[#6A675F]">
                                {p.packSqm} м² в пачке
                              </div>
                            )}
                          </td>

                          <td className="py-3 px-3 tabular-nums">
                            <div className="font-black text-sm text-[#141413]">
                              {formatPrice(p.pricePerSqm)}
                            </div>
                            {p.oldPricePerSqm && (
                              <div className="text-[10px] text-[#6A675F] line-through">
                                {formatPrice(p.oldPricePerSqm)}
                              </div>
                            )}
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                              В наличии
                            </span>
                          </td>

                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                onClick={() => handlePrintPriceTags([p])}
                                className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10"
                                title="Печать ценника"
                              >
                                <QrCode className="w-3.5 h-3.5 text-[#C86D51]" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditProduct(p)}
                                className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10"
                                title="Редактировать"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id, p.title)}
                                className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-red-50 text-red-600 border border-[#141413]/10"
                                title="Удалить"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: VISUAL SITE EDITOR ================= */}
        {activeTab === "visual-editor" && (
          <VisualSiteEditor
            initialSettings={siteSettings}
            onSaveSettings={handleSaveSettings}
          />
        )}

        {/* ================= TAB 5: PROMOTIONS CRUD ================= */}
        {activeTab === "promos" && (
          <PromotionsManager
            promotions={promos}
            onRefresh={loadAllData}
          />
        )}

        {/* ================= TAB 6: NOTIFICATIONS HUB ================= */}
        {activeTab === "notifications" && (
          <NotificationsCenter
            configs={configs}
            logs={notifLogs}
            onRefresh={loadAllData}
          />
        )}

        {/* ================= TAB 7: SETTINGS & LEGAL ================= */}
        {activeTab === "settings" && siteSettings && (
          <div className="bg-white rounded-3xl p-6 border border-[#141413]/10 shadow-2xs space-y-6 text-xs">
            <div>
              <h2 className="text-lg font-black text-[#141413]">
                Реквизиты салона и параметры магазина
              </h2>
              <p className="text-[11px] text-[#6A675F]">
                Чебоксары, ТСК «Чувашгосснаб» • 152-ФЗ и контакты менеджеров
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Название бренда:
                </label>
                <input
                  type="text"
                  value={siteSettings.brandName}
                  onChange={(e) =>
                    setSiteSettings({ ...siteSettings, brandName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Основной телефон салона:
                </label>
                <input
                  type="text"
                  value={siteSettings.phonePrimary}
                  onChange={(e) =>
                    setSiteSettings({ ...siteSettings, phonePrimary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Телефон директора / менеджера:
                </label>
                <input
                  type="text"
                  value={siteSettings.phoneSecondary}
                  onChange={(e) =>
                    setSiteSettings({ ...siteSettings, phoneSecondary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Основной Email:
                </label>
                <input
                  type="email"
                  value={siteSettings.emailPrimary}
                  onChange={(e) =>
                    setSiteSettings({ ...siteSettings, emailPrimary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Фактический адрес шоурума:
                </label>
                <input
                  type="text"
                  value={siteSettings.addressFull}
                  onChange={(e) =>
                    setSiteSettings({ ...siteSettings, addressFull: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings(siteSettings)}
                className="py-3 px-5 rounded-2xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs shadow-md"
              >
                Сохранить настройки салона
              </button>
            </div>
          </div>
        )}
      </main>

      {/* EXCEL IMPORT PREVIEW MODAL */}
      {isExcelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-[#FAF8F5] border-b border-[#141413]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                <h3 className="font-black text-sm text-[#141413]">
                  Синхронизация каталога через Excel (.xlsx)
                </h3>
              </div>
              <button
                onClick={() => setIsExcelModalOpen(false)}
                className="p-1.5 rounded-lg text-[#6A675F] hover:text-[#141413]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto text-xs">
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#141413]/10 space-y-2">
                <span className="font-bold text-[#141413] block">
                  Инструкция по загрузке:
                </span>
                <p className="text-[#6A675F] leading-relaxed">
                  Загрузите файл Excel (.xlsx) с колонками: SKU, Категория, Бренд, Название, Цена за м2, Класс, Толщина, Ширины рулонов и Фото. Существующие товары по SKU обновятся, новые — создадутся автоматически.
                </p>
                <a
                  href="/api/admin/products/excel?template=true"
                  className="inline-flex items-center gap-1.5 font-bold text-[#C86D51] hover:underline pt-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Скачать образец шаблона Excel (.xlsx)</span>
                </a>
              </div>

              {/* Upload Input */}
              <div className="border-2 border-dashed border-[#141413]/15 rounded-2xl p-6 text-center space-y-2 hover:border-[#C86D51]/50 transition-colors">
                <FileSpreadsheet className="w-8 h-8 text-[#6A675F] mx-auto" />
                <div className="font-bold text-[#141413]">
                  {excelFile ? excelFile.name : "Выберите файл .xlsx для синхронизации"}
                </div>
                <input
                  type="file"
                  accept=".xlsx, .xls"
                  onChange={handleExcelFileSelect}
                  className="hidden"
                  id="excel-file-input"
                />
                <label
                  htmlFor="excel-file-input"
                  className="inline-block py-2 px-4 rounded-xl bg-[#141413] text-white font-bold text-xs cursor-pointer hover:bg-[#C86D51] transition-colors"
                >
                  Выбрать файл на диске
                </label>
              </div>

              {/* Preview Stats */}
              {excelPreview && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
                  <div className="font-black text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Файл проверен! Найдено {excelPreview.totalRows} строк:</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-xl bg-white border border-emerald-150">
                      Обновится существующих: <strong>{excelPreview.willUpdateCount}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-emerald-150">
                      Добавится новых: <strong>{excelPreview.willCreateCount}</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-[#FAF8F5] border-t border-[#141413]/10 flex gap-2">
              <button
                type="button"
                disabled={!excelPreview || isExcelUploading}
                onClick={handleExcelExecuteUpload}
                className="flex-1 py-3 px-4 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>
                  {isExcelUploading ? "Загружаем в базу..." : "Применить изменения в базе"}
                </span>
              </button>
              <button
                onClick={() => setIsExcelModalOpen(false)}
                className="py-3 px-4 rounded-xl bg-white border border-[#141413]/15 font-bold text-xs"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BULK PRICE MODAL */}
      {isBulkPriceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#141413]/10 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-sm text-[#141413]">
                Пакетное изменение цен на каталог
              </h3>
              <button
                onClick={() => setIsBulkPriceModalOpen(false)}
                className="p-1 rounded text-[#6A675F]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBulkPriceSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#141413] mb-1">Бренд:</label>
                <select
                  value={bulkBrandId}
                  onChange={(e) => setBulkBrandId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                >
                  <option value="ALL">Все бренды</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#141413] mb-1">
                  Процент изменения (%):
                </label>
                <input
                  type="number"
                  value={bulkPercent}
                  onChange={(e) => setBulkPercent(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold text-sm tabular-nums"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#C86D51] text-white font-bold text-xs"
              >
                Применить изменение
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT / CREATE PRODUCT MODAL */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#141413]/10 overflow-hidden flex flex-col max-h-[92vh]">
            <div className="p-4 bg-[#FAF8F5] border-b border-[#141413]/10 flex justify-between items-center">
              <h3 className="font-black text-sm text-[#141413]">
                {editingProduct.id ? "Редактирование товара" : "Новый товар"}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded text-[#6A675F]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-5 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block font-bold mb-1">Название:</label>
                <input
                  type="text"
                  required
                  value={editingProduct.title}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, title: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Артикул (SKU):</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.sku}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, sku: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Категория:</label>
                  <select
                    value={editingProduct.categoryId}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, categoryId: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold mb-1">Цена / м²:</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.pricePerSqm}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        pricePerSqm: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Старая цена:</label>
                  <input
                    type="number"
                    value={editingProduct.oldPricePerSqm || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        oldPricePerSqm: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">м² в упаковке:</label>
                  <input
                    type="number"
                    step={0.001}
                    value={editingProduct.packSqm}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        packSqm: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">
                  Ширины рулонов (для линолеума через запятую):
                </label>
                <input
                  type="text"
                  placeholder="2.5, 3.0, 3.5, 4.0"
                  value={editingProduct.rollWidths || ""}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      rollWidths: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Класс:</label>
                  <input
                    type="text"
                    value={editingProduct.wearClass || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, wearClass: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Толщина (мм):</label>
                  <input
                    type="number"
                    step={0.1}
                    value={editingProduct.thicknessMm || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        thicknessMm: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Фото текстуры (URL):</label>
                <input
                  type="text"
                  value={editingProduct.textureImage || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, textureImage: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs"
                >
                  Сохранить товар
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SHOWROOM PRICE TAGS PRINT MODAL */}
      <ShowroomPriceTagModal
        products={priceTagProducts}
        isOpen={isPriceTagModalOpen}
        onClose={() => setIsPriceTagModalOpen(false)}
      />
    </div>
  );
}
