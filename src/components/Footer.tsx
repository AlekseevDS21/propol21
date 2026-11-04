"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, ShieldCheck, Lock } from "lucide-react";

interface FooterProps {
  settings?: any;
}

export default function Footer({ settings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#141413] text-[#FAF8F5] pt-12 pb-8 border-t border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand & Status */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] p-1 flex items-center justify-center shadow-xs shrink-0">
                <img src="/images/logo-icon.png" alt="ПроПол21" className="w-7 h-7 object-contain" />
              </div>
              <span className="font-extrabold text-lg text-white">
                ПроПол<span className="text-[#C86D51]">21</span>
              </span>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              Салон напольных покрытий в Чебоксарах. Официальный партнёр европейского бренда
              Quick-Step в РФ с 2020 года.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1E5E45] text-white text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Официальный дилер Quick-Step
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white text-sm">Каталог и разделы</h4>
            <ul className="space-y-1.5 text-white/70">
              <li>
                <Link href="#catalog" className="hover:text-[#C86D51] transition-colors">
                  Ламинат 32, 33, 34 класса
                </Link>
              </li>
              <li>
                <Link href="#catalog" className="hover:text-[#C86D51] transition-colors">
                  Кварц-винил SPC и плитка LVT
                </Link>
              </li>
              <li>
                <Link href="#catalog" className="hover:text-[#C86D51] transition-colors">
                  Бытовой и полукоммерческий линолеум
                </Link>
              </li>
              <li>
                <Link href="#quickstep-partner" className="hover:text-[#C86D51] transition-colors">
                  Подложка Quick-Step «Тихий дом»
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="hover:text-[#C86D51] transition-colors">
                  Галерея укладки в Чебоксарах
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Promos & Services */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white text-sm">Акции и сервис</h4>
            <ul className="space-y-1.5 text-white/70">
              <li>
                <Link href="#promos" className="text-[#C86D51] font-semibold hover:underline">
                  🎁 Укладка в подарок (от 50 м²)
                </Link>
              </li>
              <li>
                <Link href="#promos" className="hover:text-[#C86D51] transition-colors">
                  🚚 Доставка линолеума по Чувашии 500 ₽
                </Link>
              </li>
              <li>
                <Link href="#promos" className="hover:text-[#C86D51] transition-colors">
                  📐 Бесплатный замер специалиста с образцами
                </Link>
              </li>
              <li>
                <Link href="#reviews" className="hover:text-[#C86D51] transition-colors">
                  ⭐ Отзывы реальных клиентов
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-[#C86D51] transition-colors">
                  📚 Советы экспертов по уходу за полом
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts & Requisites */}
          <div className="space-y-2.5 text-white/70">
            <h4 className="font-bold text-white text-sm">Контакты и адрес</h4>
            <div className="space-y-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C86D51] shrink-0 mt-0.5" />
                <span>
                  {settings?.addressFull ||
                    "Чебоксары, Складской проезд, д. 6, к. 36 (ТСК «Чувашгосснаб»)"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
                <a href="tel:+78352609160" className="hover:text-white font-semibold">
                  +7 (8352) 60-91-60
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
                <span>propol21@bk.ru</span>
              </div>
            </div>

            {/* Legal Entity Details */}
            <div className="p-3 rounded-xl bg-white/5 border border-white/8 text-[11px] space-y-0.5 text-white/60">
              <div className="font-semibold text-white/80">
                {settings?.legalEntityName || "ИП Носов А. В."}
              </div>
              <div>ИНН: {settings?.inn || "212908123456"}</div>
              <div>ОГРНИП: {settings?.ogrnip || "318213000012345"}</div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer: Public Offer Article 437 GK RF */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/8 text-[11px] text-white/50 leading-relaxed space-y-1.5">
          <p className="font-semibold text-white/70">
            Правовая информация и отказ от публичной оферты (ст. 435, ч. 2 ст. 437 ГК РФ):
          </p>
          <p>
            Обращаем ваше внимание на то, что данный интернет-сайт носит исключительно информационный
            характер и ни при каких условиях не является публичной офертой, определяемой положениями
            ч. 2 ст. 437 Гражданского кодекса Российской Федерации. Для получения подробной информации
            о наличии и актуальной стоимости указанных товаров и (или) услуг, пожалуйста, обращайтесь
            к менеджерам салона «ПроПол21» по телефону{" "}
            <a href="tel:+78352609160" className="text-white/80 underline">
              +7 (8352) 60-91-60
            </a>
            .
          </p>
        </div>

        {/* Bottom Legal Links Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
          <div>
            © 2020–{currentYear} Салон «ПроПол21». Все права защищены. Законодательство РФ.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-white/70">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Политика конфиденциальности (152-ФЗ)
            </Link>
            <Link href="/consent" className="hover:text-white transition-colors">
              Согласие на обработку ПДн
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Файлы cookie
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Пользовательское соглашение
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-1 text-white/40 hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Панель управления</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
