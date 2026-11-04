import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });
    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();

    const updated = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {
        brandName: data.brandName,
        heroHeadline: data.heroHeadline,
        heroSubheadline: data.heroSubheadline,
        phonePrimary: data.phonePrimary,
        phoneSecondary: data.phoneSecondary,
        phoneMobile: data.phoneMobile,
        emailPrimary: data.emailPrimary,
        emailSecondary: data.emailSecondary,
        workingHoursWeekdays: data.workingHoursWeekdays,
        workingHoursSaturday: data.workingHoursSaturday,
        workingHoursSunday: data.workingHoursSunday,
        addressFull: data.addressFull,
        addressDirections: data.addressDirections,
        vkUrl: data.vkUrl,
        telegramUrl: data.telegramUrl,
        whatsappUrl: data.whatsappUrl,
        maxViberUrl: data.maxViberUrl,
        legalEntityName: data.legalEntityName,
        inn: data.inn,
        ogrnip: data.ogrnip,
        legalAddress: data.legalAddress,
        factualAddress: data.factualAddress,
        freeInstallMinSqm: Number(data.freeInstallMinSqm),
        linoleumDeliveryPrice: Number(data.linoleumDeliveryPrice),
        ...(data.visualSections !== undefined && {
          visualSections:
            typeof data.visualSections === "string"
              ? data.visualSections
              : JSON.stringify(data.visualSections),
        }),
      },
      create: {
        id: "default",
        ...data,
        ...(data.visualSections !== undefined && {
          visualSections:
            typeof data.visualSections === "string"
              ? data.visualSections
              : JSON.stringify(data.visualSections),
        }),
      },
    });

    return NextResponse.json({ success: true, settings: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
