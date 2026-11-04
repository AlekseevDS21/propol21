"use client";

import React, { useState } from "react";
import {
  Bell,
  Send,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Save,
  MessageSquare,
  Mail,
  Share2,
  Webhook,
  RotateCw,
  Code,
  Copy,
  Check,
} from "lucide-react";
import { useToast } from "../ui/Toast";

interface NotificationConfig {
  id: string;
  channel: string;
  isEnabled: boolean;
  configJson: string;
  lastTestStatus?: string;
  lastTestedAt?: string;
}

interface NotificationsCenterProps {
  configs: NotificationConfig[];
  logs: any[];
  onRefresh: () => void;
}

export default function NotificationsCenter({
  configs,
  logs,
  onRefresh,
}: NotificationsCenterProps) {
  const { success, error } = useToast();

  const [activeChannelTab, setActiveChannelTab] = useState<
    "TELEGRAM" | "EMAIL_SMTP" | "VK" | "WEBHOOK"
  >("TELEGRAM");

  // Local editable states per channel
  const [channelsData, setChannelsData] = useState(() => {
    const map: Record<string, { isEnabled: boolean; config: any }> = {
      TELEGRAM: {
        isEnabled: true,
        config: {
          botToken: "7123456789:AAHq...",
          chatIds: ["-1002233445566", "456789012"],
          template:
            "🚨 *НОВАЯ ЗАЯВКА #{{order_id}}*\n\nКлиент: *{{client_name}}*\nТелефон: {{phone}}\n\n*Комнаты и объём:*\n{{rooms_summary}}\nОбщая площадь: *{{total_area}} м²*\nСумма сметы: *{{total_price}} ₽*\n\n{{promo_applied}}",
        },
      },
      EMAIL_SMTP: {
        isEnabled: true,
        config: {
          toEmails: ["propol21@bk.ru", "nosov77@bk.ru"],
          host: "smtp.bk.ru",
          port: 465,
          user: "propol21@bk.ru",
          secure: true,
          subjectTemplate: "Смета #{{order_id}} — {{client_name}} ({{total_area}} м²)",
        },
      },
      VK: {
        isEnabled: false,
        config: {
          communityToken: "vk1.a.xxxx...",
          groupId: "pro_pol21",
          managerVkIds: ["210987654"],
          template: "Новая смета #{{order_id}} от {{client_name}} на {{total_price}} ₽",
        },
      },
      WEBHOOK: {
        isEnabled: false,
        config: {
          webhookUrl: "https://b24-propol21.bitrix24.ru/rest/1/xxxx/crm.lead.add.json",
          httpMethod: "POST",
          customHeaders: {
            "Content-Type": "application/json",
            "Authorization": "Bearer propol21-secret-token",
          },
          payloadTemplate: JSON.stringify(
            {
              order_id: "{{order_id}}",
              title: "Смета ПроПол21 #{{order_id}}",
              name: "{{client_name}}",
              phone: "{{phone}}",
              area_sqm: "{{total_area}}",
              total_price: "{{total_price}}",
              promo: "{{promo_applied}}",
              rooms: "{{rooms_summary}}",
            },
            null,
            2
          ),
        },
      },
    };

    // Populate from DB configs
    configs.forEach((c) => {
      try {
        const parsed = JSON.parse(c.configJson || "{}");
        map[c.channel] = {
          isEnabled: c.isEnabled,
          config: { ...map[c.channel]?.config, ...parsed },
        };
      } catch (e) {
        console.error(e);
      }
    });

    return map;
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [retryingLogId, setRetryingLogId] = useState<string | null>(null);

  const activeData = channelsData[activeChannelTab];

  const handleUpdateConfigField = (field: string, val: any) => {
    setChannelsData((prev) => ({
      ...prev,
      [activeChannelTab]: {
        ...prev[activeChannelTab],
        config: {
          ...prev[activeChannelTab].config,
          [field]: val,
        },
      },
    }));
  };

  const handleToggleChannel = (channel: string) => {
    setChannelsData((prev) => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        isEnabled: !prev[channel].isEnabled,
      },
    }));
  };

  const handleSaveChannel = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: activeChannelTab,
          isEnabled: activeData.isEnabled,
          configJson: activeData.config,
        }),
      });
      const data = await res.json();
      if (data.success) {
        success(
          "Конфигурация сохранена!",
          `Канал ${activeChannelTab} обновлён и сохранён в базе.`
        );
        onRefresh();
      } else {
        error("Ошибка сохранения", data.error);
      }
    } catch (err: any) {
      error("Сетевая ошибка", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendTestNotification = async () => {
    setIsTesting(true);
    try {
      // First save active config
      await fetch("/api/admin/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: activeChannelTab,
          isEnabled: activeData.isEnabled,
          configJson: activeData.config,
        }),
      });

      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel: activeChannelTab }),
      });
      const data = await res.json();
      if (data.success) {
        success("Тест успешно отправлен!", data.message);
        onRefresh();
      } else {
        error("Тест не прошёл", data.error);
      }
    } catch (err: any) {
      error("Ошибка теста", err.message);
    } finally {
      setIsTesting(false);
    }
  };

  const handleRetryLog = async (logId: string) => {
    setRetryingLogId(logId);
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "retry", logId }),
      });
      const data = await res.json();
      if (data.success) {
        success("Повторная отправка успешна!", data.message);
        onRefresh();
      } else {
        error("Ошибка повтора", data.error);
      }
    } catch (err: any) {
      error("Сетевая ошибка", err.message);
    } finally {
      setRetryingLogId(null);
    }
  };

  const insertVariable = (varName: string) => {
    if (activeChannelTab === "TELEGRAM") {
      const cur = activeData.config.template || "";
      handleUpdateConfigField("template", cur + ` {{${varName}}}`);
    } else if (activeChannelTab === "WEBHOOK") {
      const cur = activeData.config.payloadTemplate || "";
      handleUpdateConfigField("payloadTemplate", cur + ` {{${varName}}}`);
    }
  };

  return (
    <div className="space-y-6 text-xs text-[#141413]">
      {/* Top Banner */}
      <div className="p-4 rounded-3xl bg-white border border-[#141413]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C86D51] text-white flex items-center justify-center font-bold">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-sm text-[#141413]">
              Кастомизируемый Центр уведомлений
            </h3>
            <p className="text-[11px] text-[#6A675F]">
              Мгновенная синхронная отправка новых заказов в Telegram, Email, VK и Webhook (CRM)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isTesting}
            onClick={handleSendTestNotification}
            className="py-2.5 px-4 rounded-xl bg-white border border-[#141413]/15 text-[#141413] hover:bg-[#FAF8F5] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Send className={`w-3.5 h-3.5 text-[#C86D51] ${isTesting ? "animate-bounce" : ""}`} />
            <span>{isTesting ? "Отправка..." : "Тестовое уведомление"}</span>
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSaveChannel}
            className="py-2.5 px-4 rounded-xl bg-[#141413] hover:bg-[#C86D51] text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "Сохранение..." : "Сохранить канал"}</span>
          </button>
        </div>
      </div>

      {/* Channels Tab Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: "TELEGRAM", label: "Telegram Бот", icon: MessageSquare, color: "text-blue-500" },
          { id: "EMAIL_SMTP", label: "Email (SMTP)", icon: Mail, color: "text-amber-500" },
          { id: "VK", label: "ВКонтакте (VK)", icon: Share2, color: "text-indigo-500" },
          { id: "WEBHOOK", label: "Кастомный Webhook", icon: Webhook, color: "text-emerald-500" },
        ].map((ch) => {
          const isSelected = activeChannelTab === ch.id;
          const isEnabled = channelsData[ch.id]?.isEnabled;
          const Icon = ch.icon;

          return (
            <div
              key={ch.id}
              onClick={() => setActiveChannelTab(ch.id as any)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-white border-[#C86D51] ring-2 ring-[#C86D51]/20 shadow-xs"
                  : "bg-white border-[#141413]/10 hover:border-[#141413]/25"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${ch.color}`} />
                  <span className="font-black text-xs text-[#141413]">{ch.label}</span>
                </div>
                <input
                  type="checkbox"
                  checked={isEnabled}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleToggleChannel(ch.id);
                  }}
                  className="w-4 h-4 rounded text-[#C86D51] cursor-pointer"
                  title="Включить / отключить канал"
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#6A675F] pt-2 border-t border-[#141413]/6">
                <span>{isEnabled ? "Включён" : "Отключён"}</span>
                <span className="font-bold text-[#141413]">
                  {isSelected ? "● Настройка" : "Выбрать"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ACTIVE CHANNEL CONFIGURATION PANEL */}
      <div className="p-6 rounded-3xl bg-white border border-[#141413]/10 space-y-5 shadow-2xs">
        {/* Dynamic Variable Pills Helper */}
        <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#141413]/8 space-y-1.5">
          <span className="text-[11px] font-bold text-[#141413] block">
            Динамические переменные шаблона (кликните, чтобы вставить):
          </span>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
            {[
              "order_id",
              "client_name",
              "phone",
              "rooms_summary",
              "total_area",
              "total_price",
              "promo_applied",
            ].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => insertVariable(v)}
                className="px-2 py-0.5 rounded-md bg-white border border-[#141413]/10 text-[#C86D51] font-bold hover:bg-[#EFE9DD] transition-colors"
              >
                + &#123;&#123;{v}&#125;&#125;
              </button>
            ))}
          </div>
        </div>

        {/* 1. TELEGRAM CONFIG */}
        {activeChannelTab === "TELEGRAM" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Telegram Bot Token:
                </label>
                <input
                  type="text"
                  placeholder="7123456789:AAHq..."
                  value={activeData.config.botToken || ""}
                  onChange={(e) => handleUpdateConfigField("botToken", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Chat ID / Thread ID получателей (через запятую):
                </label>
                <input
                  type="text"
                  placeholder="-1002233445566, 456789012"
                  value={
                    Array.isArray(activeData.config.chatIds)
                      ? activeData.config.chatIds.join(", ")
                      : activeData.config.chatIds || ""
                  }
                  onChange={(e) =>
                    handleUpdateConfigField(
                      "chatIds",
                      e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#141413] mb-1">
                Шаблон сообщения менеджерам (Markdown / HTML):
              </label>
              <textarea
                rows={6}
                value={activeData.config.template || ""}
                onChange={(e) => handleUpdateConfigField("template", e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px] leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* 2. EMAIL SMTP CONFIG */}
        {activeChannelTab === "EMAIL_SMTP" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Email получателей заказов (через запятую):
                </label>
                <input
                  type="text"
                  placeholder="propol21@bk.ru, nosov77@bk.ru"
                  value={
                    Array.isArray(activeData.config.toEmails)
                      ? activeData.config.toEmails.join(", ")
                      : activeData.config.toEmails || ""
                  }
                  onChange={(e) =>
                    handleUpdateConfigField(
                      "toEmails",
                      e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  SMTP Сервер (Host):
                </label>
                <input
                  type="text"
                  placeholder="smtp.bk.ru / smtp.yandex.ru"
                  value={activeData.config.host || ""}
                  onChange={(e) => handleUpdateConfigField("host", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  SMTP Логин / Email:
                </label>
                <input
                  type="text"
                  placeholder="propol21@bk.ru"
                  value={activeData.config.user || ""}
                  onChange={(e) => handleUpdateConfigField("user", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Шаблон темы письма:
                </label>
                <input
                  type="text"
                  value={activeData.config.subjectTemplate || ""}
                  onChange={(e) =>
                    handleUpdateConfigField("subjectTemplate", e.target.value)
                  }
                  placeholder="Новая смета #{{order_id}} — {{client_name}}"
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15"
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. VK CONFIG */}
        {activeChannelTab === "VK" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  VK Community Access Token:
                </label>
                <input
                  type="text"
                  placeholder="vk1.a.xxxx..."
                  value={activeData.config.communityToken || ""}
                  onChange={(e) =>
                    handleUpdateConfigField("communityToken", e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  VK Group ID / Короткий адрес:
                </label>
                <input
                  type="text"
                  placeholder="pro_pol21"
                  value={activeData.config.groupId || ""}
                  onChange={(e) => handleUpdateConfigField("groupId", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. WEBHOOK CONFIG */}
        {activeChannelTab === "WEBHOOK" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  Webhook URL (Bitrix24 / amoCRM / WhatsApp Gateway):
                </label>
                <input
                  type="text"
                  placeholder="https://your-crm.ru/webhook..."
                  value={activeData.config.webhookUrl || ""}
                  onChange={(e) => handleUpdateConfigField("webhookUrl", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#141413] mb-1">
                  HTTP Метод:
                </label>
                <select
                  value={activeData.config.httpMethod || "POST"}
                  onChange={(e) => handleUpdateConfigField("httpMethod", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-bold text-xs"
                >
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="PATCH">PATCH</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#141413] mb-1">
                JSON Payload Template:
              </label>
              <textarea
                rows={6}
                value={activeData.config.payloadTemplate || ""}
                onChange={(e) =>
                  handleUpdateConfigField("payloadTemplate", e.target.value)
                }
                className="w-full px-3 py-2 rounded-xl border border-[#141413]/15 font-mono text-[11px] leading-relaxed"
              />
            </div>
          </div>
        )}
      </div>

      {/* DELIVERY LOGS TABLE WITH RETRY */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-xs uppercase tracking-wider text-[#141413]">
            Журнал отправки и доставки уведомлений (Delivery Log)
          </h4>
          <span className="text-[11px] text-[#6A675F]">
            Последние 50 событий
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-[#141413]/10 overflow-hidden shadow-2xs">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#141413]/10 text-[10px] uppercase font-bold text-[#6A675F]">
                <th className="py-2.5 px-4">Время</th>
                <th className="py-2.5 px-4">Канал</th>
                <th className="py-2.5 px-4">Получатель</th>
                <th className="py-2.5 px-4 text-center">Статус</th>
                <th className="py-2.5 px-4">Попыток</th>
                <th className="py-2.5 px-4">Детали / Ошибка</th>
                <th className="py-2.5 px-4 text-center">Действие</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141413]/10">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-[#6A675F]">
                    Журнал пока пуст
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const isSuccess = log.status === "SUCCESS";
                  return (
                    <tr key={log.id} className="hover:bg-[#FAF8F5]/50">
                      <td className="py-2.5 px-4 text-[#6A675F] tabular-nums whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString("ru-RU")}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-[#141413]">
                        {log.channel}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-[11px] text-[#6A675F] truncate max-w-[150px]">
                        {log.recipient}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isSuccess
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {isSuccess ? "Доставлено" : "Ошибка"}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-center font-bold tabular-nums">
                        {log.attemptCount || 1}
                      </td>
                      <td className="py-2.5 px-4 text-[11px] text-[#6A675F] truncate max-w-[200px]">
                        {log.errorMessage || "Успешно отправлено"}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <button
                          type="button"
                          disabled={retryingLogId === log.id}
                          onClick={() => handleRetryLog(log.id)}
                          className="p-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE9DD] text-[#141413] border border-[#141413]/10 text-[10px] font-bold inline-flex items-center gap-1"
                          title="Повторить отправку"
                        >
                          <RotateCw
                            className={`w-3 h-3 ${
                              retryingLogId === log.id ? "animate-spin" : ""
                            }`}
                          />
                          <span>Повторить</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
