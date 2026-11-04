import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const templateOnly = searchParams.get("template") === "true";

    const [products, categories, brands] = await Promise.all([
      templateOnly
        ? []
        : prisma.product.findMany({
            include: { category: true, brand: true },
            orderBy: { createdAt: "desc" },
          }),
      prisma.category.findMany(),
      prisma.brand.findMany(),
    ]);

    const rows = templateOnly
      ? [
          {
            "SKU (Артикул)": "QS-IMP-1848",
            "Категория": "Ламинат",
            "Бренд": "Quick-Step",
            "Название": "Ламинат Quick-Step Impressive Дуб Натуральный",
            "Цена за м2": 2490,
            "Старая цена": 2890,
            "Площадь упаковки м2": 1.835,
            "Ширины рулонов (для линолеума)": "",
            "Класс": "33",
            "Толщина мм": 8.0,
            "Водостойкость": "Водостойкий 72ч",
            "Тип рисунка": "Классическая доска",
            "Наличие (Да/Нет)": "Да",
            "Акция Укладка в подарок (Да/Нет)": "Да",
            "Бейджи": "Укладка в подарок,Хит",
            "Описание": "Фирменный водостойкий ламинат с замком Uniclic и защитой HydroSeal",
            "Фото текстуры": "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg",
          },
          {
            "SKU (Артикул)": "TAR-IDY-30",
            "Категория": "Линолеум",
            "Бренд": "Tarkett",
            "Название": "Линолеум полукоммерческий Tarkett Идиллия Нова Атланта 1",
            "Цена за м2": 1050,
            "Старая цена": 1250,
            "Площадь упаковки м2": 1.0,
            "Ширины рулонов (для линолеума)": "2.5, 3.0, 3.5, 4.0",
            "Класс": "Полукоммерческий (32)",
            "Толщина мм": 3.7,
            "Водостойкость": "100% влагостойкий",
            "Тип рисунка": "Дерево",
            "Наличие (Да/Нет)": "Да",
            "Акция Укладка в подарок (Да/Нет)": "Нет",
            "Бейджи": "Доставка 500 ₽",
            "Описание": "Толстый линолеум на двойной основе с повышенной звукоизоляцией",
            "Фото текстуры": "/images/products/quick-step-alpha-vinyl-mramor-karrara-texture.jpg",
          },
        ]
      : products.map((p) => ({
          "SKU (Артикул)": p.sku,
          "Категория": p.category?.name || "Ламинат",
          "Бренд": p.brand?.name || "Quick-Step",
          "Название": p.title,
          "Цена за м2": p.pricePerSqm,
          "Старая цена": p.oldPricePerSqm || "",
          "Площадь упаковки м2": p.packSqm,
          "Ширины рулонов (для линолеума)": p.rollWidths || "",
          "Класс": p.wearClass || "",
          "Толщина мм": p.thicknessMm || "",
          "Водостойкость": p.waterResistance || "",
          "Тип рисунка": p.pattern || "",
          "Наличие (Да/Нет)": p.inStock ? "Да" : "Нет",
          "Акция Укладка в подарок (Да/Нет)": p.isEligibleForFreeInstall ? "Да" : "Нет",
          "Бейджи": p.badges || "",
          "Описание": p.description || "",
          "Фото текстуры": p.textureImage || "",
        }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    // Set column widths
    worksheet["!cols"] = [
      { wch: 16 }, // SKU
      { wch: 16 }, // Category
      { wch: 16 }, // Brand
      { wch: 45 }, // Title
      { wch: 12 }, // Price
      { wch: 12 }, // Old price
      { wch: 18 }, // Pack sqm
      { wch: 25 }, // Roll widths
      { wch: 14 }, // Wear class
      { wch: 12 }, // Thickness
      { wch: 20 }, // Water
      { wch: 20 }, // Pattern
      { wch: 16 }, // Stock
      { wch: 26 }, // Free install
      { wch: 25 }, // Badges
      { wch: 40 }, // Description
      { wch: 35 }, // Photo
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Каталог ПроПол21");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    const filename = templateOnly
      ? "propol21-catalog-template.xlsx"
      : `propol21-catalog-${new Date().toISOString().slice(0, 10)}.xlsx`;

    return new Response(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Parse uploaded Excel and Preview or Upsert
export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let rows: any[] = [];
    let isActionExecute = false;

    if (contentType.includes("application/json")) {
      const body = await req.json();
      rows = body.rows || [];
      isActionExecute = Boolean(body.execute);
    } else {
      // Multipart form data
      const formData = await req.formData();
      const file = formData.get("file") as File;
      const executeParam = formData.get("execute") as string;
      isActionExecute = executeParam === "true";

      if (!file) {
        return NextResponse.json({ success: false, error: "Файл не передан" }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const workbook = XLSX.read(buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      rows = XLSX.utils.sheet_to_json(worksheet);
    }

    if (!rows || rows.length === 0) {
      return NextResponse.json({ success: false, error: "Таблица пуста" }, { status: 400 });
    }

    const [categories, brands, existingProducts] = await Promise.all([
      prisma.category.findMany(),
      prisma.brand.findMany(),
      prisma.product.findMany({ select: { id: true, sku: true } }),
    ]);

    const existingSkus = new Set(existingProducts.map((p) => p.sku));

    // Normalize rows
    const normalizedRows = rows.map((r: any) => {
      const sku = String(r["SKU (Артикул)"] || r["SKU"] || r["sku"] || "").trim();
      const title = String(r["Название"] || r["title"] || "").trim();
      const categoryName = String(r["Категория"] || r["category"] || "Ламинат").trim();
      const brandName = String(r["Бренд"] || r["brand"] || "Quick-Step").trim();
      const price = parseFloat(r["Цена за м2"] || r["price"] || "0") || 0;
      const oldPrice = parseFloat(r["Старая цена"] || r["oldPrice"] || "0") || null;
      const packSqm = parseFloat(r["Площадь упаковки м2"] || r["packSqm"] || "2.0") || 2.0;
      const rollWidths = String(r["Ширины рулонов (для линолеума)"] || r["rollWidths"] || "").trim() || null;
      const wearClass = String(r["Класс"] || r["wearClass"] || "").trim() || null;
      const thicknessMm = parseFloat(r["Толщина мм"] || r["thicknessMm"] || "0") || null;
      const waterResistance = String(r["Водостойкость"] || r["waterResistance"] || "").trim() || null;
      const pattern = String(r["Тип рисунка"] || r["pattern"] || "").trim() || null;
      const inStock = String(r["Наличие (Да/Нет)"] || "").toLowerCase().includes("да") || true;
      const isEligibleForFreeInstall =
        String(r["Акция Укладка в подарок (Да/Нет)"] || "").toLowerCase().includes("да") || false;
      const badges = String(r["Бейджи"] || r["badges"] || "").trim() || null;
      const description = String(r["Описание"] || "").trim() || null;
      const textureImage =
        String(r["Фото текстуры"] || r["Фото"] || "").trim() ||
        "/images/products/quick-step-impressive-dub-naturalnyj-texture.jpg";

      return {
        sku,
        title,
        categoryName,
        brandName,
        price,
        oldPrice,
        packSqm,
        rollWidths,
        wearClass,
        thicknessMm,
        waterResistance,
        pattern,
        inStock,
        isEligibleForFreeInstall,
        badges,
        description,
        textureImage,
        isExisting: existingSkus.has(sku),
      };
    }).filter((r) => r.sku && r.title && r.price > 0);

    const willUpdateCount = normalizedRows.filter((r) => r.isExisting).length;
    const willCreateCount = normalizedRows.filter((r) => !r.isExisting).length;

    // If just preview
    if (!isActionExecute) {
      return NextResponse.json({
        success: true,
        preview: true,
        totalRows: normalizedRows.length,
        willUpdateCount,
        willCreateCount,
        items: normalizedRows.slice(0, 10), // first 10 for sample
        allRows: normalizedRows,
      });
    }

    // Execute upsert into DB
    let updatedCount = 0;
    let createdCount = 0;

    for (const item of normalizedRows) {
      // Find or create category
      let category = categories.find(
        (c) => c.name.toLowerCase() === item.categoryName.toLowerCase()
      );
      if (!category) {
        category = await prisma.category.create({
          data: {
            name: item.categoryName,
            slug: item.categoryName.toLowerCase().replace(/[^a-zа-я0-9]+/g, "-"),
          },
        });
        categories.push(category);
      }

      // Find or create brand
      let brand = brands.find(
        (b) => b.name.toLowerCase() === item.brandName.toLowerCase()
      );
      if (!brand) {
        brand = await prisma.brand.create({
          data: {
            name: item.brandName,
            slug: item.brandName.toLowerCase().replace(/[^a-zа-я0-9]+/g, "-"),
          },
        });
        brands.push(brand);
      }

      const slug = `${item.sku.toLowerCase()}-${item.title
        .toLowerCase()
        .replace(/[^a-zа-я0-9]+/g, "-")}`.slice(0, 80);

      const dataToSave = {
        title: item.title,
        categoryId: category.id,
        brandId: brand.id,
        pricePerSqm: item.price,
        oldPricePerSqm: item.oldPrice,
        packSqm: item.packSqm,
        rollWidths: item.rollWidths,
        wearClass: item.wearClass,
        thicknessMm: item.thicknessMm,
        waterResistance: item.waterResistance,
        pattern: item.pattern,
        inStock: item.inStock,
        isEligibleForFreeInstall: item.isEligibleForFreeInstall,
        badges: item.badges,
        description: item.description,
        textureImage: item.textureImage,
        interiorImage:
          item.textureImage ||
          "/images/gallery/work_avenyu.jpg",
      };

      if (item.isExisting) {
        await prisma.product.update({
          where: { sku: item.sku },
          data: dataToSave,
        });
        updatedCount++;
      } else {
        await prisma.product.create({
          data: {
            sku: item.sku,
            slug,
            ...dataToSave,
          },
        });
        createdCount++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Каталог успешно синхронизирован: обновлено ${updatedCount} товаров, добавлено ${createdCount} новых!`,
      updatedCount,
      createdCount,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
