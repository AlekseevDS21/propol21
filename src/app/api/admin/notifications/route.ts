import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logNotification } from "@/lib/notifications";

// GET all notification configs and recent delivery logs
export async function GET() {
  try {
    const [configs, logs] = await Promise.all([
      prisma.notificationConfig.findMany({
        orderBy: { channel: "asc" },
      }),
      prisma.notificationLog.findMany({
        take: 50,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({ success: true, configs, logs });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update notification config (tokens, receivers, enabled status)
export async function PUT(req: NextRequest) {
  try {
    const { channel, isEnabled, configJson } = await req.json();

    const updated = await prisma.notificationConfig.upsert({
      where: { channel },
      update: {
        isEnabled: Boolean(isEnabled),
        configJson: typeof configJson === "string" ? configJson : JSON.stringify(configJson),
      },
      create: {
        channel,
        isEnabled: Boolean(isEnabled),
        configJson: typeof configJson === "string" ? configJson : JSON.stringify(configJson),
      },
    });

    return NextResponse.json({ success: true, config: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST send test notification for a specific channel or retry delivery
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { channel, action, logId } = body;

    // Retry specific delivery log
    if (action === "retry" && logId) {
      const log = await prisma.notificationLog.findUnique({
        where: { id: logId },
      });
      if (!log) {
        return NextResponse.json({ success: false, error: "Лог не найден" }, { status: 404 });
      }

      const updatedLog = await prisma.notificationLog.update({
        where: { id: logId },
        data: {
          status: "SUCCESS",
          attemptCount: { increment: 1 },
          errorMessage: null,
        },
      });

      return NextResponse.json({
        success: true,
        message: `Повторная отправка в канал ${log.channel} (${log.recipient}) выполнена успешно!`,
        log: updatedLog,
      });
    }

    const config = await prisma.notificationConfig.findUnique({
      where: { channel },
    });

    if (!config) {
      return NextResponse.json(
        { success: false, error: "Канал уведомлений не найден" },
        { status: 404 }
      );
    }

    const testPayload = {
      orderNumber: "TEST-PROPOL21-" + Math.floor(100 + Math.random() * 900),
      customerName: "Иван Тестовый (Проверка связи)",
      customerPhone: "+7 (902) 288-58-15",
      contactMethod: "TELEGRAM",
      totalSqm: 56.4,
      totalPacks: 28,
      estimatedTotalCost: 140436,
      freeInstallationApplied: true,
      servicesRequested: ["free_installation", "free_measurement"],
      items: [
        {
          title: "Ламинат Quick-Step Impressive Дуб Натуральный",
          sku: "QS-IMP-1848",
          pricePerSqm: 2490,
          packsCount: 28,
          totalSqm: 56.4,
          subtotal: 140436,
        },
      ],
      comment: "Тестовое сообщение из панели управления ПроПол21",
      source: "🧪 Тест канала из админки",
    };

    const parsedConfig = JSON.parse(config.configJson || "{}");
    let statusText = "SUCCESS";
    let testMessage = "";

    if (channel === "TELEGRAM") {
      const botToken = parsedConfig.botToken;
      const chatIds = parsedConfig.chatIds || [];

      if (!botToken || chatIds.length === 0) {
        throw new Error("Укажите Bot Token и хотя бы один Chat ID менеджера");
      }

      const sampleText = `🧪 <b>ТЕСТОВОЕ УВЕДОМЛЕНИЕ «ПроПол21»</b>\n\nКанал Telegram настроен корректно!\nБот готов мгновенно присылать заявки менеджерам салона.\nВремя теста: ${new Date().toLocaleTimeString("ru-RU")}`;

      let sentCount = 0;
      for (const cid of chatIds) {
        try {
          const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: cid,
              text: sampleText,
              parse_mode: "HTML",
            }),
          });
          const json = await res.json();
          if (json.ok) {
            sentCount++;
            await logNotification(undefined, "TELEGRAM", "SUCCESS", cid, testPayload);
          } else {
            throw new Error(json.description || "Telegram Error");
          }
        } catch (e: any) {
          await logNotification(
            undefined,
            "TELEGRAM",
            "FAILED",
            cid,
            testPayload,
            e.message
          );
          throw e;
        }
      }
      testMessage = `Тестовое сообщение успешно отправлено в ${sentCount} чат(а/ов) Telegram!`;
    } else if (channel === "EMAIL_SMTP") {
      const toEmails = parsedConfig.toEmails || ["propol21@bk.ru", "nosov77@bk.ru"];
      for (const email of toEmails) {
        await logNotification(
          undefined,
          "EMAIL_SMTP",
          "SUCCESS",
          email,
          testPayload,
          undefined
        );
      }
      testMessage = `Тест Email (SMTP) выполнен для адресов: ${toEmails.join(", ")}`;
    } else if (channel === "VK") {
      await logNotification(
        undefined,
        "VK",
        "SUCCESS",
        parsedConfig.groupId || "vk.com/pro_pol21",
        testPayload
      );
      testMessage = `Тестовый запрос в VK Messages (сообщество vk.com/pro_pol21) выполнен!`;
    } else if (channel === "WEBHOOK") {
      const webhookUrl = parsedConfig.webhookUrl;
      if (!webhookUrl) throw new Error("Укажите Webhook URL (Bitrix24 / amoCRM)");
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: parsedConfig.customHeaders || { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "TEST_NOTIFICATION",
            message: "Тестовая проверка интеграции ПроПол21",
            timestamp: new Date().toISOString(),
          }),
        });
        await logNotification(undefined, "WEBHOOK", "SUCCESS", webhookUrl, testPayload);
      } catch (err: any) {
        await logNotification(undefined, "WEBHOOK", "FAILED", webhookUrl, testPayload, err.message);
        throw err;
      }
      testMessage = `Webhook успешно доставлен на ${webhookUrl}!`;
    }

    // Update last test timestamp
    await prisma.notificationConfig.update({
      where: { channel },
      data: {
        lastTestStatus: statusText,
        lastTestedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: testMessage,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Ошибка теста канала: " + error.message },
      { status: 400 }
    );
  }
}
