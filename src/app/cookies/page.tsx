import React from "react";
import Link from "next/link";
import { Cookie, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Политика использования файлов cookie — Салон «ПроПол21»",
};

export default function CookiesPage() {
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
          <Cookie className="w-8 h-8 text-[#C86D51]" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#141413]">
              Политика использования файлов cookie и веб-аналитики
            </h1>
            <p className="text-xs text-[#6A675F] mt-0.5">
              Информация для пользователей сайта propol21.ru
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#141413]/90 leading-relaxed">
          <p>
            Настоящая Политика описывает, как сайт <strong>propol21.ru</strong> (Салон «ПроПол21», ИП
            Носов А. В.) использует файлы cookie и российские сервисы веб-аналитики (Яндекс.Метрика).
          </p>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">1. Что такое файлы cookie?</h3>
            <p>
              Cookie — это небольшие текстовые фрагменты данных, сохраняемые вашим браузером. Они позволяют
              сохранять выбранные вами товары в смете при переходе между страницами, помнить ваше согласие
              с уведомлениями и ускорять повторную загрузку каталога.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">2. Сервис веб-аналитики Яндекс.Метрика</h3>
            <p>
              Мы используем сервис веб-аналитики <strong>Яндекс.Метрика</strong> (ООО «Яндекс», Россия)
              для оценки посещаемости сайта, анализа удобства структуры каталога и выявления ошибок в
              работе калькулятора. Сервис обрабатывает обезличенные технические данные без привязки к
              конкретной личности.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-bold text-sm text-[#141413]">3. Управление cookie</h3>
            <p>
              Вы можете в любой момент отключить или удалить файлы cookie в настройках своего браузера.
              Обратите внимание: отключение cookie может повлиять на возможность добавления напольных
              покрытий в корзину и сохранение расчёта метража.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
