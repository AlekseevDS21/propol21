import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET products with brands and categories
export async function GET() {
  try {
    const [products, categories, brands] = await Promise.all([
      prisma.product.findMany({
        include: { category: true, brand: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
      prisma.brand.findMany({ orderBy: { name: "asc" } }),
    ]);

    return NextResponse.json({ success: true, products, categories, brands });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create product
export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const product = await prisma.product.create({
      data: {
        title: data.title,
        slug: data.slug || data.title.toLowerCase().replace(/[^a-zа-я0-9]+/g, "-"),
        sku: data.sku,
        categoryId: data.categoryId,
        brandId: data.brandId,
        pricePerSqm: Number(data.pricePerSqm),
        oldPricePerSqm: data.oldPricePerSqm ? Number(data.oldPricePerSqm) : null,
        packSqm: Number(data.packSqm) || 2.0,
        wearClass: data.wearClass,
        thicknessMm: data.thicknessMm ? Number(data.thicknessMm) : null,
        waterResistance: data.waterResistance,
        pattern: data.pattern,
        bevel: data.bevel,
        lockType: data.lockType,
        inStock: Boolean(data.inStock),
        stockQuantitySqm: Number(data.stockQuantitySqm) || 100,
        badges: data.badges,
        isEligibleForFreeInstall: Boolean(data.isEligibleForFreeInstall),
        textureImage: data.textureImage || "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        interiorImage: data.interiorImage || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        description: data.description,
      },
    });

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update single product
export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.id) {
      return NextResponse.json({ success: false, error: "Product ID required" }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id: data.id },
      data: {
        title: data.title,
        sku: data.sku,
        categoryId: data.categoryId,
        brandId: data.brandId,
        pricePerSqm: Number(data.pricePerSqm),
        oldPricePerSqm: data.oldPricePerSqm ? Number(data.oldPricePerSqm) : null,
        packSqm: Number(data.packSqm),
        wearClass: data.wearClass,
        thicknessMm: data.thicknessMm ? Number(data.thicknessMm) : null,
        waterResistance: data.waterResistance,
        pattern: data.pattern,
        bevel: data.bevel,
        lockType: data.lockType,
        inStock: Boolean(data.inStock),
        stockQuantitySqm: Number(data.stockQuantitySqm),
        badges: data.badges,
        isEligibleForFreeInstall: Boolean(data.isEligibleForFreeInstall),
        textureImage: data.textureImage,
        interiorImage: data.interiorImage,
        description: data.description,
      },
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE product
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
    }

    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PATCH bulk price update (e.g. +5%, -10%, or fixed addition for a brand)
export async function PATCH(req: NextRequest) {
  try {
    const { brandId, percentageChange, fixedChange } = await req.json();

    const whereClause: any = {};
    if (brandId && brandId !== "ALL") {
      whereClause.brandId = brandId;
    }

    const products = await prisma.product.findMany({ where: whereClause });
    let updatedCount = 0;

    for (const p of products) {
      let newPrice = p.pricePerSqm;
      if (percentageChange) {
        newPrice = Math.round(newPrice * (1 + Number(percentageChange) / 100));
      }
      if (fixedChange) {
        newPrice = Math.round(newPrice + Number(fixedChange));
      }

      await prisma.product.update({
        where: { id: p.id },
        data: {
          oldPricePerSqm: p.pricePerSqm,
          pricePerSqm: Math.max(10, newPrice),
        },
      });
      updatedCount++;
    }

    return NextResponse.json({
      success: true,
      message: `Успешно обновлены цены у ${updatedCount} товаров`,
      updatedCount,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
