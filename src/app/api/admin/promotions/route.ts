import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const promotions = await prisma.promotion.findMany({
      orderBy: { priority: "asc" },
    });
    return NextResponse.json({ success: true, promotions });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const promo = await prisma.promotion.create({
      data: {
        title: data.title,
        slug: data.slug || data.title.toLowerCase().replace(/[^a-zа-я0-9]+/g, "-"),
        shortBadge: data.shortBadge || "Акция",
        description: data.description,
        conditionText: data.conditionText,
        savingText: data.savingText,
        minSqmThreshold: Number(data.minSqmThreshold) || 50,
        discountType: data.discountType || "FREE_INSTALLATION",
        erid: data.erid || null,
        bannerImage: data.bannerImage || null,
        ctaText: data.ctaText || "Выбрать покрытие",
        ctaLink: data.ctaLink || "#catalog",
        hasCountdown: Boolean(data.hasCountdown),
        expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
        isActive: Boolean(data.isActive),
        isHighlighted: Boolean(data.isHighlighted),
        priority: Number(data.priority) || 1,
      },
    });
    return NextResponse.json({ success: true, promo });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const updated = await prisma.promotion.update({
      where: { id: data.id },
      data: {
        title: data.title,
        shortBadge: data.shortBadge,
        description: data.description,
        conditionText: data.conditionText,
        savingText: data.savingText,
        minSqmThreshold: Number(data.minSqmThreshold),
        discountType: data.discountType,
        erid: data.erid !== undefined ? data.erid : undefined,
        bannerImage: data.bannerImage !== undefined ? data.bannerImage : undefined,
        ctaText: data.ctaText !== undefined ? data.ctaText : undefined,
        ctaLink: data.ctaLink !== undefined ? data.ctaLink : undefined,
        hasCountdown: data.hasCountdown !== undefined ? Boolean(data.hasCountdown) : undefined,
        expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
        isActive: data.isActive !== undefined ? Boolean(data.isActive) : undefined,
        isHighlighted: data.isHighlighted !== undefined ? Boolean(data.isHighlighted) : undefined,
        priority: data.priority !== undefined ? Number(data.priority) : 1,
      },
    });
    return NextResponse.json({ success: true, promo: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await prisma.promotion.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
