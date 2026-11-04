import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dispatchMultiChannelNotifications } from "@/lib/notifications";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerPhone,
      contactMethod = "CALL",
      address,
      comment,
      servicesRequested = [],
      totalSqm,
      totalPacks,
      estimatedTotalCost,
      freeInstallationApplied,
      items = [],
      roomsData,
      source = "CART",
      consentGiven,
    } = body;

    // 152-ФЗ check
    if (!consentGiven) {
      return NextResponse.json(
        {
          success: false,
          error:
            "В соответствии с 152-ФЗ РФ требуется обязательное согласие на обработку персональных данных",
        },
        { status: 400 }
      );
    }

    if (!customerName?.trim() || !customerPhone?.trim()) {
      return NextResponse.json(
        { success: false, error: "Укажите имя и контактный телефон" },
        { status: 400 }
      );
    }

    // Generate readable order number
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `PP-${datePart}-${randomPart}`;

    // Get client IP for legal consent logging
    const ipAddress =
      req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "";

    // Save Consent Log in DB (Strict 152-ФЗ compliance)
    await prisma.consentLog.create({
      data: {
        ipAddress,
        userAgent,
        formType: source,
        consentGiven: true,
        policyVersion: "1.0-2026",
        clientName: customerName,
        clientPhone: customerPhone,
        metadata: JSON.stringify({
          orderNumber,
          totalSqm,
          estimatedTotalCost,
        }),
      },
    });

    // Create Order with Items
    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        customerPhone,
        contactMethod,
        address: address?.trim() || null,
        comment: comment?.trim() || null,
        servicesRequested: JSON.stringify(servicesRequested),
        totalSqm: Number(totalSqm) || 0,
        totalPacks: Number(totalPacks) || 1,
        estimatedTotalCost: Number(estimatedTotalCost) || 0,
        freeInstallationApplied: Boolean(freeInstallationApplied),
        roomsData: roomsData ? (typeof roomsData === "string" ? roomsData : JSON.stringify(roomsData)) : null,
        status: "NEW",
        source,
        items: {
          create: items.map((it: any) => ({
            productId: it.productId || (typeof it.id === "string" && !it.id.includes("__") ? it.id : null),
            title: it.title || "Напольное покрытие",
            sku: it.sku || "N/A",
            pricePerSqm: Number(it.pricePerSqm) || 0,
            packSqm: Number(it.packSqm) || 1,
            packsCount: Number(it.packsCount) || 1,
            totalSqm: Number(it.totalSqm) || 1,
            subtotal: Number(it.subtotal) || 0,
            roomName: it.roomName || "Гостиная",
            itemType: it.itemType || "FLOORING",
          })),
        },
      },
      include: {
        items: true,
      },
    });

    // Dispatch instant multi-channel notifications
    const notifPayload = {
      orderNumber,
      customerName,
      customerPhone,
      contactMethod,
      address,
      comment,
      servicesRequested,
      totalSqm: Number(totalSqm) || 0,
      totalPacks: Number(totalPacks) || 1,
      estimatedTotalCost: Number(estimatedTotalCost) || 0,
      freeInstallationApplied: Boolean(freeInstallationApplied),
      items: items.map((i: any) => ({
        title: i.title,
        sku: i.sku,
        pricePerSqm: i.pricePerSqm,
        packsCount: i.packsCount,
        totalSqm: i.totalSqm,
        subtotal: i.subtotal,
      })),
      source,
    };

    // Non-blocking notification dispatch
    dispatchMultiChannelNotifications(notifPayload, order.id).catch((err) =>
      console.error("Async notification dispatch error:", err)
    );

    return NextResponse.json({
      success: true,
      data: {
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        message:
          "Заявка успешно принята! Менеджер салона «ПроПол21» свяжется с вами в течение 15 минут для подтверждения наличия партии на складе и согласования деталей.",
      },
    });
  } catch (error: any) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { success: false, error: "Ошибка при оформлении заявки: " + error.message },
      { status: 500 }
    );
  }
}
