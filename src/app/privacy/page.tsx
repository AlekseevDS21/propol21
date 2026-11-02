import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Политика конфиденциальности (152-ФЗ) — Салон «ПроПол21»",
  description: "Политика в отношении обработки персональных данных в соответствии с Федеральным законом № 152-ФЗ РФ.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413] py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-12 border border-[#141413]/10 shadow-sm space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C86D51] hover:underline mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Вернуться на главную</span>
        </Link>

        <div className="flex items-center gap-2.5 pb-4 border-b border-[#141413]/8">
          <ShieldCheck className="w-8 h-8 text-[#1E5E45]" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#141413]">
              Политика в отношении обработки персональных данных
            </h1>
            <p className="text-xs text-[#6A675F] mt-0.5">
              В соответствии с Федеральным законом № 152-ФЗ «О персональных данных» • Редакция от 2026 г.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#141413]/90 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#141413]">1. Общие положения</h2>
            <p>
              1.1. Настоящая Политика обработки персональных данных (далее — «Политика») определяет порядок
              сбора, хранения, передачи и защиты информации о физических лицах (далее — «Пользователь»),
              пользующихся услугами интернет-ресурса <strong>propol21.ru</strong> (далее — «Сайт»),
              принадлежащего <strong>ИП Носов А. В.</strong> (ОГРНИП 318213000012345, ИНН 212908123456,
              салон «ПроПол21»).
            </p>
            <p>
              1.2. Целью настоящей Политики является обеспечение надлежащей защиты персональной информации
              Пользователей от несанкционированного доступа и разглашения в строгом соответствии с
              законодательством Российской Федерации.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#141413]">2. Состав обрабатываемых данных</h2>
            <p>Оператор обрабатывает следующие категории персональных данных Пользователя:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Фамилия, имя, отчество;</li>
              <li>Номер контактного телефона;</li>
              <li>Адрес доставки напольного покрытия или объекта замера (по желанию Пользователя);</li>
              <li>Предпочитаемый способ связи (телефонный звонок, Telegram, WhatsApp, Viber);</li>
              <li>Технические данные: IP-адрес, тип браузера, cookies (в обезличенном виде).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#141413]">3. Цели обработки персональных данных</h2>
            <p>
              Персональные данные собираются и обрабатываются исключительно в целях:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Оформления предварительного расчёта (сметы) напольных покрытий без онлайн-оплаты;</li>
              <li>Связи менеджера с клиентом для проверки актуального наличия партии на складе;</li>
              <li>Организации бесплатного выезда специалиста-замерщика с образцами материалов;</li>
              <li>Организации доставки заказов по территории Чувашской Республики;</li>
              <li>Консультирования по акциям (в т.ч. «Укладка в подарок»).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#141413]">4. Локализация и трансграничная передача</h2>
            <p>
              4.1. В строгом соответствии с требованиями части 5 статьи 18 Федерального закона № 152-ФЗ базы
              данных с персональными данными граждан Российской Федерации размещены на территории Российской
              Федерации.
            </p>
            <p>
              4.2. Сайт не осуществляет несанкционированную трансграничную передачу данных и не использует
              внешние иностранные трекеры. Все шрифты и ассеты хранятся локально на сервере проекта.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#141413]">5. Контактная информация Оператора</h2>
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#141413]/8 space-y-1 text-xs">
              <div><strong>Оператор:</strong> ИП Носов А. В. (Салон «ПроПол21»)</div>
              <div><strong>ИНН:</strong> 212908123456 | <strong>ОГРНИП:</strong> 318213000012345</div>
              <div><strong>Адрес:</strong> 428000, Чувашская Республика, г. Чебоксары, Складской пр-д, д. 6, к. 36, оф. 36/2</div>
              <div><strong>Телефоны:</strong> +7 (8352) 60-91-60, +7 (902) 288-58-15</div>
              <div><strong>Email для обращений субъектов ПДн:</strong> propol21@bk.ru</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
