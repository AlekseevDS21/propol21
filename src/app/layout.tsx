import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "ПроПол21 — Салон напольных покрытий в Чебоксарах | Официальный партнёр Quick-Step",
  description:
    "Напольные покрытия в Чебоксарах по низким ценам. Ламинат, кварц-винил SPC, линолеум, подложка «Тихий дом». Укладка в подарок при покупке от 50 м²! Доставка по Чувашии 500 ₽.",
  keywords: [
    "ламинат чебоксары",
    "кварц винил чебоксары",
    "линолеум чебоксары дешево",
    "купить ламинат чебоксары",
    "quick-step чебоксары",
    "укладка ламината чебоксары",
    "чувашгосснаб ламинат",
    "пропол21",
  ],
  authors: [{ name: "Салон напольных покрытий «ПроПол21»" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/favicon-192x192.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141413]">
        {children}
      </body>
    </html>
  );
}
