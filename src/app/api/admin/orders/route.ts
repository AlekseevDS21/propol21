import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format");

    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    // CSV Export option
    if (format === "csv") {
      const headers = [
        "№ Заказа",
        "Дата",
        "Клиент",
        "Телефон",
        "Способ связи",
        "Площадь (м²)",
        "Сумма (₽)",
        "Статус",
        "Услуги",
        "Адрес",
        "Заметки менеджера",
      ];

      const rows = orders.map((o) => [
        `"${o.orderNumber}"`,
        `"${new Date(o.createdAt).toLocaleString("ru-RU")}"`,
        `"${o.customerName.replace(/"/g, '""')}"`,
        `"${o.customerPhone}"`,
        `"${o.contactMethod}"`,
        `"${o.totalSqm}"`,
        `"${Math.round(o.estimatedTotalCost)}"`,
        `"${o.status}"`,
        `"${(o.servicesRequested || "").replace(/"/g, '""')}"`,
        `"${(o.address || "").replace(/"/g, '""')}"`,
        `"${(o.managerNotes || "").replace(/"/g, '""')}"`,
      ]);

      const csvContent =
        "\uFEFF" + [headers.join(";"), ...rows.map((r) => r.join(";"))].join("\n");

      return new Response(csvContent, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="propol21-orders-${new Date()
            .toISOString()
            .slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({ success: true, orders });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const {
      id,
      status,
      managerNotes,
      measurementDate,
      installationDate,
      assignedWorker,
      measurerSheet,
      estimatedTotalCost,
      totalSqm,
      items,
    } = await req.json();

    const updated = await prisma.order.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(managerNotes !== undefined && { managerNotes }),
        ...(measurementDate !== undefined && {
          measurementDate: measurementDate ? new Date(measurementDate) : null,
        }),
        ...(installationDate !== undefined && {
          installationDate: installationDate ? new Date(installationDate) : null,
        }),
        ...(assignedWorker !== undefined && { assignedWorker }),
        ...(measurerSheet !== undefined && {
          measurerSheet:
            typeof measurerSheet === "string" ? measurerSheet : JSON.stringify(measurerSheet),
        }),
        ...(estimatedTotalCost !== undefined && {
          estimatedTotalCost: Number(estimatedTotalCost),
        }),
        ...(totalSqm !== undefined && { totalSqm: Number(totalSqm) }),
      },
      include: { items: true },
    });

    return NextResponse.json({ success: true, order: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await prisma.order.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
