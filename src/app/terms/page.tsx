import React from "react";
import Link from "next/link";
import { FileText, ArrowLeft, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Пользовательское соглашение и условия заказа — Салон «ПроПол21»",
};

export default function TermsPage() {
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
          <FileText className="w-8 h-8 text-[#C86D51]" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#141413]">
              Пользовательское соглашение и условия заказа
            </h1>
            <p className="text-xs text-[#6A675F] mt-0.5">
              Порядок оформления предзаказа и бронирования без онлайн-оплаты
            </p>
          </div>
        </div>

        {/* Public offer disclaimer box */}
        <div className="p-4 rounded-2xl bg-[#EFE9DD]/50 border border-[#C86D51]/20 flex items-start gap-3 text-xs leading-relaxed">
          <AlertCircle className="w-5 h-5 text-[#C86D51] shrink-0 mt-0.5" />
          <div>
            <strong>Уведомление об отказе от публичной оферты:</strong> В соответствии со статьями 435 и
            ч. 2 ст. 437 Гражданского кодекса РФ информация, представленная на сайте propol21.ru, носит
            справочный характер и не является публичной офертой.
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#141413]/90 leading-relaxed">
          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">1. Принцип работы цифровой витрины</h3>
            <p>
              1.1. Сайт <strong>propol21.ru</strong> функционирует как цифровой шоурум салона напольных
              покрытий «ПроПол21» (ИП Носов А. В.).
            </p>
            <p>
              1.2. Оплата банковскими картами или электронными деньгами непосредственно на Сайте не
              производится. Оформление корзины является предварительной заявкой на бронирование партии
              товара и вызов специалиста для замера.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">2. Подтверждение заказа и оплата</h3>
            <p>
              2.1. После получения электронной заявки менеджер салона связывается с клиентом по указанному
              номеру телефона или в мессенджере, проверяет наличие необходимого количества упаковок одной
              партии (тона и калибра) на складе в ТСК «Чувашгосснаб» и согласовывает итоговую смету.
            </p>
            <p>
              2.2. Оплата товара производится в салоне «ПроПол21» либо при доставке на объект после
              визуального осмотра целостности упаковок и проверки качества.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">3. Условия акций</h3>
            <p>
              3.1. <strong>Акция «Укладка в подарок»:</strong> действует при покупке от 50 кв. м ламината
              или кварц-винила из регулярных коллекций, не участвующих в распродажах. Укладка
              осуществляется сертифицированными мастерами салона.
            </p>
            <p>
              3.2. <strong>Льготная доставка линолеума:</strong> фиксированная стоимость доставки
              рулонов линолеума в любой район Чувашской Республики составляет 500 рублей до подъезда или
              ворот дома.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
