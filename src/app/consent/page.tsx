import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Согласие на обработку персональных данных — Салон «ПроПол21»",
};

export default function ConsentPage() {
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
          <CheckCircle2 className="w-8 h-8 text-[#1E5E45]" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#141413]">
              Согласие на обработку персональных данных
            </h1>
            <p className="text-xs text-[#6A675F] mt-0.5">
              Предоставляется посетителем сайта propol21.ru при отправке форм
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#141413]/90 leading-relaxed">
          <p>
            Настоящим я, действуя свободно, своей волей и в своем интересе, при заполнении и отправке
            интернет-формы (заявки на расчёт сметы, вызова замерщика, квиза или заказа без онлайн-оплаты)
            на сайте <strong>propol21.ru</strong>, даю согласие индивидуальному предпринимателю{" "}
            <strong>Носову А. В.</strong> (ИНН 212908123456, ОГРНИП 318213000012345, адрес: 428000,
            Чувашская Республика, г. Чебоксары, Складской пр-д, д. 6, к. 36, оф. 36/2, салон «ПроПол21»)
            на обработку моих персональных данных на следующих условиях:
          </p>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">1. Перечень персональных данных:</h3>
            <p>
              Имя, номер телефона, адрес объекта для выезда замерщика или доставки, выбранный способ
              связи в мессенджерах.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">2. Действия с персональными данными:</h3>
            <p>
              Сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение),
              извлечение, использование, удаление, уничтожение (без трансграничной передачи третьим
              лицам, за исключением случаев, предусмотренных законодательством РФ).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">3. Срок действия согласия и отзыв:</h3>
            <p>
              Согласие действует с момента его предоставления до момента достижения целей обработки или
              до момента отзыва согласия. Отзыв согласия может быть направлен в свободной форме на
              электронную почту: <strong>propol21@bk.ru</strong> с пометкой «Отзыв согласия на обработку ПДн».
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
