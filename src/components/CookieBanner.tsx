"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, Check } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem("propol21_cookie_consent");
      if (!accepted) {
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // localStorage may fail in restricted environments
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("propol21_cookie_consent", "true");
    } catch (e) {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40">
      <div className="p-4 rounded-2xl bg-[#141413]/95 backdrop-blur-md text-white border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-2.5">
          <Cookie className="w-5 h-5 text-[#C86D51] shrink-0 mt-0.5" />
          <p className="text-white/80 leading-relaxed text-[11px]">
            Мы используем файлы cookie и сервис Яндекс.Метрика для корректной работы каталога и расчёта
            сметы. Подробнее в нашей{" "}
            <Link href="/cookies" className="underline text-[#C86D51] hover:text-white">
              Политике cookie
            </Link>
            .
          </p>
        </div>

        <button
          onClick={handleAccept}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-xs whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 shrink-0"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Понятно</span>
        </button>
      </div>
    </div>
  );
}
