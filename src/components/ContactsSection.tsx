"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Send,
  MessageSquare,
  Share2,
} from "lucide-react";

interface ContactsSectionProps {
  settings: any;
  onOpenMeasurement: () => void;
}

export default function ContactsSection({ settings, onOpenMeasurement }: ContactsSectionProps) {
  return (
    <section className="py-12 lg:py-16 bg-white border-t border-[#141413]/8" id="contacts">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-[#C86D51] uppercase tracking-wider">
            Ждём вас в гости
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
            Салон и склад в Чебоксарах
          </h2>
          <p className="text-xs sm:text-sm text-[#6A675F]">
            Приезжайте лично оценить образцы ламината, SPC плитки и линолеума при профессиональном освещении.
          </p>
        </div>

        {/* Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Hours, Messengers */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#141413]/8 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C86D51]/10 text-[#C86D51] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#141413]">Точный адрес салона:</h3>
                  <p className="text-xs text-[#141413] font-medium mt-1 leading-relaxed">
                    {settings?.addressFull ||
                      "Чувашская Республика, г. Чебоксары, Складской проезд, д. 6, корп. 36, этаж 2, офис 36/2"}
                  </p>
                  <p className="text-[11px] text-[#6A675F] mt-1.5 leading-relaxed bg-white p-2.5 rounded-xl border border-[#141413]/6">
                    🧭 <strong>Как нас найти:</strong> ТСК «Чувашгосснаб» — въезд через центральные
                    ворота, первое здание справа, вход с торца, 2 этаж, салон «ПроПол21».
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3 border-t border-[#141413]/6 pt-4">
                <div className="w-10 h-10 rounded-xl bg-[#141413]/10 text-[#141413] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs space-y-1">
                  <h4 className="font-bold text-[#141413]">График работы:</h4>
                  <div className="text-[#6A675F] space-y-0.5">
                    <div>Понедельник — Пятница: 08:00–17:30</div>
                    <div>Суббота: 08:00–17:00</div>
                    <div>Воскресенье: 09:00–16:00</div>
                  </div>
                </div>
              </div>

              {/* Phones & Emails */}
              <div className="flex items-start gap-3 border-t border-[#141413]/6 pt-4">
                <div className="w-10 h-10 rounded-xl bg-[#1E5E45]/10 text-[#1E5E45] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs space-y-1">
                  <h4 className="font-bold text-[#141413]">Телефоны менеджеров:</h4>
                  <div className="flex flex-col gap-1 font-semibold text-[#141413]">
                    <a href="tel:+78352609160" className="hover:text-[#C86D51]">
                      +7 (8352) 60-91-60 (многоканальный)
                    </a>
                    <a href="tel:+79022885815" className="hover:text-[#C86D51]">
                      +7 (902) 288-58-15
                    </a>
                    <a href="tel:+79176513728" className="hover:text-[#C86D51]">
                      +7 (917) 651-37-28
                    </a>
                  </div>
                  <div className="pt-1 text-[11px] text-[#6A675F]">
                    Email: propol21@bk.ru, nosov77@bk.ru
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Messengers Row */}
            <div className="p-4 rounded-3xl bg-[#FAF8F5] border border-[#141413]/8 space-y-2">
              <div className="text-xs font-bold text-[#141413]">Быстрая связь в мессенджерах:</div>
              <div className="grid grid-cols-4 gap-2">
                <a
                  href="https://vk.com/pro_pol21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-[#0077FF] text-white text-center text-xs font-bold hover:opacity-90 transition-opacity flex flex-col items-center gap-1"
                >
                  <span>VK</span>
                </a>
                <a
                  href="https://t.me/propol21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-[#24A1DE] text-white text-center text-xs font-bold hover:opacity-90 transition-opacity flex flex-col items-center gap-1"
                >
                  <span>Telegram</span>
                </a>
                <a
                  href="https://wa.me/79022885815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-[#25D366] text-white text-center text-xs font-bold hover:opacity-90 transition-opacity flex flex-col items-center gap-1"
                >
                  <span>WhatsApp</span>
                </a>
                <a
                  href="viber://chat?number=%2B79022885815"
                  className="py-2.5 px-3 rounded-xl bg-[#7360F2] text-white text-center text-xs font-bold hover:opacity-90 transition-opacity flex flex-col items-center gap-1"
                >
                  <span>Viber / Max</span>
                </a>
              </div>
            </div>

            {/* Fast Action */}
            <button
              type="button"
              onClick={onOpenMeasurement}
              className="w-full py-3.5 px-4 rounded-2xl bg-[#C86D51] hover:bg-[#B4583D] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Вызвать замерщика на объект (бесплатно)</span>
            </button>
          </div>

          {/* Right Column: Embedded Real Yandex Map Widget */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-[#141413]/10 shadow-lg bg-[#FAF8F5] relative h-[480px] sm:h-[520px]">
              <div style={{ position: "relative", overflow: "hidden", width: "100%", height: "100%" }}>
                <a
                  href="https://yandex.ru/maps/org/propol21/175461234971/?utm_medium=mapframe&utm_source=maps"
                  style={{ color: "#eee", fontSize: "12px", position: "absolute", top: "0px", zIndex: 1 }}
                >
                  ПроПол21
                </a>
                <a
                  href="https://yandex.ru/maps/45/cheboksary/category/flooring/184107717/?utm_medium=mapframe&utm_source=maps"
                  style={{ color: "#eee", fontSize: "12px", position: "absolute", top: "14px", zIndex: 1 }}
                >
                  Напольные покрытия в Чебоксарах
                </a>
                <a
                  href="https://yandex.ru/maps/45/cheboksary/category/linoleum/184107707/?utm_medium=mapframe&utm_source=maps"
                  style={{ color: "#eee", fontSize: "12px", position: "absolute", top: "28px", zIndex: 1 }}
                >
                  Линолеум в Чебоксарах
                </a>
                <iframe
                  title="Салон напольных покрытий ПроПол21 на Яндекс Картах"
                  src="https://yandex.ru/map-widget/v1/org/propol21/175461234971/?ll=47.294366%2C56.134442&z=15"
                  width="100%"
                  height="100%"
                  frameBorder="1"
                  allowFullScreen={true}
                  style={{ position: "relative", width: "100%", height: "100%", border: "none" }}
                />
              </div>

              {/* Floating Location Card */}
              <div className="absolute bottom-4 left-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#141413]/10 shadow-lg max-w-xs text-xs pointer-events-auto">
                <div className="font-bold text-[#141413] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#1E5E45]" />
                  ТСК «Чувашгосснаб», салон «ПроПол21»
                </div>
                <div className="text-[11px] text-[#6A675F] mt-1">
                  Складской проезд, 6к36, 2 этаж • Бесплатная парковка прямо перед входом
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
