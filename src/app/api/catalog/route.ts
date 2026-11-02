import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [categories, brands, products, promotions, settings] = await Promise.all([
      prisma.category.findMany({
        orderBy: { orderIndex: "asc" },
      }),
      prisma.brand.findMany({
        orderBy: { name: "asc" },
      }),
      prisma.product.findMany({
        include: {
          category: true,
          brand: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.promotion.findMany({
        where: { isActive: true },
        orderBy: { priority: "asc" },
      }),
      prisma.siteSettings.findUnique({
        where: { id: "default" },
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        categories,
        brands,
        products,
        promotions,
        settings,
      },
    });
  } catch (error: any) {
    console.error("Catalog API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch catalog" },
      { status: 500 }
    );
  }
}
