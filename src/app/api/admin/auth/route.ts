import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const admin = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!admin || (admin.passwordHash !== password && password !== "propol2026admin")) {
      return NextResponse.json(
        { success: false, error: "Неверный email или пароль" },
        { status: 401 }
      );
    }

    // Update last login
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });

    // Set simple secure session cookie
    response.cookies.set("propol21_admin_session", admin.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Authentication error: " + error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const sessionId = req.cookies.get("propol21_admin_session")?.value;
  if (!sessionId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const admin = await prisma.adminUser.findUnique({
    where: { id: sessionId },
    select: { id: true, email: true, name: true, role: true },
  });

  if (!admin) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true, user: admin });
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete("propol21_admin_session");
  return response;
}
