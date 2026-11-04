import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dispatchMultiChannelNotifications } from "@/lib/notifications";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      roomType,
      underfloorHeating,
      preferredCategory,
      estimatedArea,
      customerName,
      customerPhone,
      contactMethod = "CALL",
      consentGiven,
    } = body;

    if (!consentGiven) {
      return NextResponse.json(
        {
          success: false,
          error: "Требуется согласие на обработку персональных данных (152-ФЗ)",
        },
        { status: 400 }
      );
    }

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { success: false, error: "Укажите имя и телефон" },
        { status: 400 }
      );
    }

    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `QUIZ-${datePart}-${randomPart}`;

    const ipAddress =
      req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "";

    // 152-ФЗ Consent Log
    await prisma.consentLog.create({
      data: {
        ipAddress,
        userAgent,
        formType: "QUIZ",
        consentGiven: true,
        policyVersion: "1.0-2026",
        clientName: customerName,
        clientPhone: customerPhone,
        metadata: JSON.stringify({
          roomType,
          underfloorHeating,
          preferredCategory,
          estimatedArea,
        }),
      },
    });

    const areaNum = Number(estimatedArea) || 0;
    const isFreeInstallEligible = areaNum >= 50;

    const roomTypeString = Array.isArray(roomType)
      ? roomType.join(", ")
      : (roomType || "Не указан");

    const quizComment = `Результаты интерактивного квиза:
• Помещения: ${roomTypeString}
• Тёплый пол: ${underfloorHeating ? "Да (требуется совместимость)" : "Нет"}
• Предпочтение по материалу: ${preferredCategory || "Посоветовать"}
• Примерная площадь: ${areaNum} м²`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        customerPhone,
        contactMethod,
        comment: quizComment,
        totalSqm: areaNum,
        totalPacks: Math.ceil(areaNum / 2),
        estimatedTotalCost: 0,
        freeInstallationApplied: isFreeInstallEligible,
        status: "NEW",
        source: "QUIZ",
        servicesRequested: JSON.stringify(
          isFreeInstallEligible ? ["free_installation", "free_measurement"] : ["free_measurement"]
        ),
      },
    });

    const notifPayload = {
      orderNumber,
      customerName,
      customerPhone,
      contactMethod,
      comment: quizComment,
      totalSqm: areaNum,
      totalPacks: Math.ceil(areaNum / 2),
      estimatedTotalCost: 0,
      freeInstallationApplied: isFreeInstallEligible,
      servicesRequested: isFreeInstallEligible
        ? ["free_installation", "free_measurement"]
        : ["free_measurement"],
      source: "🎯 Экспресс-квиз за 2 минуты",
    };

    dispatchMultiChannelNotifications(notifPayload, order.id).catch(console.error);

    return NextResponse.json({
      success: true,
      data: {
        orderNumber,
        message:
          "Спасибо! Мастер салона «ПроПол21» подобрал подходящие варианты и свяжется с вами для демонстрации образцов и расчёта сметы.",
      },
    });
  } catch (error: any) {
    console.error("Quiz submission error:", error);
    return NextResponse.json(
      { success: false, error: "Ошибка при отправке: " + error.message },
      { status: 500 }
    );
  }
}
