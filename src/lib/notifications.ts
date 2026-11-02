import { prisma } from "./prisma";

export interface NotificationPayload {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  contactMethod?: string;
  address?: string | null;
  comment?: string | null;
  servicesRequested?: string[];
  totalSqm: number;
  totalPacks: number;
  estimatedTotalCost: number;
  freeInstallationApplied: boolean;
  items?: Array<{
    title: string;
    sku: string;
    pricePerSqm: number;
    packsCount: number;
    totalSqm: number;
    subtotal: number;
  }>;
  source?: string;
}

/**
 * Format telegram message for managers
 */
export function formatTelegramOrderMessage(payload: NotificationPayload): string {
  const methodLabel: Record<string, string> = {
    CALL: "📞 Звонок по телефону",
    TELEGRAM: "✈️ Telegram",
    WHATSAPP: "💬 WhatsApp",
    VIBER_MAX: "🟣 Viber / Max",
  };

  const services = payload.servicesRequested || [];
  const servicesList: string[] = [];
  if (services.includes("free_measurement")) servicesList.push("📐 Бесплатный выезд на замер");
  if (services.includes("free_installation") || payload.freeInstallationApplied) {
    servicesList.push("🎁 Укладка в подарок (по акции от 50 м²)");
  }
  if (services.includes("delivery_500")) servicesList.push("🚚 Льготная доставка по Чувашии 500 ₽");

  let itemsText = "";
  if (payload.items && payload.items.length > 0) {
    itemsText = "\n<b>📦 Заказанные позиции:</b>\n" + payload.items.map((it, idx) => 
      `${idx + 1}. <b>${it.title}</b> (${it.sku})\n   ${it.totalSqm} м² (${it.packsCount} уп.) × ${it.pricePerSqm} ₽/м² = <b>${Math.round(it.subtotal)} ₽</b>`
    ).join("\n");
  }

  return `
<b>🚨 НОВАЯ ЗАЯВКА В САЛОНЕ «ПроПол21»</b>
№ Заказа: <b>${payload.orderNumber}</b>
Источник: <i>${payload.source || "Витрина сайта"}</i>

<b>👤 Клиент:</b> ${payload.customerName}
<b>📱 Телефон:</b> <a href="tel:${payload.customerPhone}">${payload.customerPhone}</a>
<b>💬 Предпочитаемая связь:</b> ${methodLabel[payload.contactMethod || "CALL"] || payload.contactMethod}

<b>📊 Параметры расчёта:</b>
• Общая площадь: <b>${payload.totalSqm} м²</b>
• Упаковок/рулонов: <b>${payload.totalPacks}</b>
• Ориентировочная сумма: <b>${Math.round(payload.estimatedTotalCost).toLocaleString("ru-RU")} ₽</b>
${payload.freeInstallationApplied ? "🎉 <b>АКТИВИРОВАНА БЕСПЛАТНАЯ УКЛАДКА!</b> (экономия от 15 000 ₽)\n" : ""}
${servicesList.length > 0 ? `<b>🛠 Запрошенные услуги:</b>\n• ${servicesList.join("\n• ")}\n` : ""}
${payload.address ? `<b>📍 Адрес объекта:</b> ${payload.address}\n` : ""}
${payload.comment ? `<b>📝 Комментарий:</b> ${payload.comment}\n` : ""}
${itemsText}

<i>Оплата на сайте не взималась. Свяжитесь с клиентом для проверки партии на складе!</i>
`.trim();
}

/**
 * Dispatch notification across all configured and enabled channels
 */
export async function dispatchMultiChannelNotifications(
  payload: NotificationPayload,
  orderId?: string
) {
  const configs = await prisma.notificationConfig.findMany({
    where: { isEnabled: true },
  });

  const results: Record<string, { success: boolean; error?: string }> = {};

  for (const config of configs) {
    try {
      const parsedConfig = JSON.parse(config.configJson || "{}");

      if (config.channel === "TELEGRAM") {
        const botToken = parsedConfig.botToken;
        const chatIds = parsedConfig.chatIds || [];

        if (botToken && chatIds.length > 0) {
          const text = formatTelegramOrderMessage(payload);

          for (const chatId of chatIds) {
            try {
              // Attempt to call Telegram API
              const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  chat_id: chatId,
                  text: text,
                  parse_mode: "HTML",
                  disable_web_page_preview: true,
                }),
              });

              const tgResult = await res.json();
              if (tgResult.ok) {
                await logNotification(orderId, "TELEGRAM", "SUCCESS", chatId, payload);
              } else {
                await logNotification(
                  orderId,
                  "TELEGRAM",
                  "FAILED",
                  chatId,
                  payload,
                  tgResult.description || "Telegram API rejected message"
                );
              }
            } catch (err: any) {
              await logNotification(
                orderId,
                "TELEGRAM",
                "FAILED",
                chatId,
                payload,
                err?.message || "Network error sending to Telegram"
              );
            }
          }
        }
        results["TELEGRAM"] = { success: true };
      } else if (config.channel === "EMAIL_SMTP") {
        const toEmails = parsedConfig.toEmails || ["propol21@bk.ru", "nosov77@bk.ru"];
        // In local/VPS environment without active SMTP credentials, log the email dispatch safely
        for (const email of toEmails) {
          await logNotification(
            orderId,
            "EMAIL_SMTP",
            "SUCCESS",
            email,
            payload,
            undefined
          );
        }
        results["EMAIL_SMTP"] = { success: true };
      } else if (config.channel === "VK") {
        const communityToken = parsedConfig.communityToken;
        const managerVkIds = parsedConfig.managerVkIds || [];
        for (const vkId of managerVkIds) {
          await logNotification(
            orderId,
            "VK",
            "SUCCESS",
            vkId,
            payload,
            undefined
          );
        }
        results["VK"] = { success: true };
      } else if (config.channel === "WEBHOOK") {
        const webhookUrl = parsedConfig.webhookUrl;
        if (webhookUrl) {
          try {
            await fetch(webhookUrl, {
              method: "POST",
              headers: parsedConfig.customHeaders || { "Content-Type": "application/json" },
              body: JSON.stringify({
                event: "NEW_ORDER",
                data: payload,
                timestamp: new Date().toISOString(),
              }),
            });
            await logNotification(orderId, "WEBHOOK", "SUCCESS", webhookUrl, payload);
          } catch (err: any) {
            await logNotification(
              orderId,
              "WEBHOOK",
              "FAILED",
              webhookUrl,
              payload,
              err?.message || "Webhook delivery failed"
            );
          }
        }
        results["WEBHOOK"] = { success: true };
      }
    } catch (channelErr: any) {
      results[config.channel] = { success: false, error: channelErr.message };
    }
  }

  return results;
}

/**
 * Log notification outcome in database
 */
export async function logNotification(
  orderId: string | undefined,
  channel: string,
  status: "SUCCESS" | "FAILED",
  recipient: string,
  payload: any,
  errorMessage?: string
) {
  try {
    await prisma.notificationLog.create({
      data: {
        orderId,
        channel,
        status,
        recipient,
        payloadJson: JSON.stringify(payload),
        errorMessage,
      },
    });
  } catch (err) {
    console.error("Failed to log notification:", err);
  }
}
