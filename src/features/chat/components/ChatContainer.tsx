import * as React from "react";
import { Send, FileText, Paperclip, Mic } from "lucide-react";

export function ChatContainer() {
  return (
    <div className="flex flex-col min-h-full bg-slate-50 relative">
      {/* Messages Area */}
      <div className="flex-1 py-6">
        <div className="max-w-5xl mx-auto w-full px-4 md:px-6 space-y-6">
          {/* User Message */}
          <div className="flex justify-end">
            <div className="w-full bg-slate-200 text-slate-900 px-6 py-4 rounded-2xl rounded-tr-sm shadow-sm md:text-[15px]">
              Можете проанализировать этот договор поставки и выделить основные риски для поставщика?
            </div>
          </div>

          {/* System Reference */}
          <div className="flex justify-start">
            <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-lg text-sm font-medium border border-emerald-200">
              <FileText className="w-4 h-4" />
              dogovor_postavki_v2.docx
            </div>
          </div>

          {/* AI Message */}
          <div className="flex justify-start">
            <div className="w-full bg-white border border-slate-200 px-6 py-5 rounded-2xl rounded-tl-sm shadow-sm">
              <p className="text-slate-700 md:text-[15px] leading-relaxed mb-4">
                Основываясь на загруженном документе, я выявил 3 ключевых риска для поставщика:
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-rose-500 font-bold mt-0.5">•</span>
                  <span className="text-slate-600 text-sm">
                    <strong className="text-slate-800">Пункт 4.2 (Штрафные санкции):</strong> Предусмотрена асимметричная ответственность. Пени за просрочку поставки составляют 0.5% в день, в то время как за просрочку оплаты — всего 0.1%.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-500 font-bold mt-0.5">•</span>
                  <span className="text-slate-600 text-sm">
                    <strong className="text-slate-800">Пункт 5.1 (Переход права собственности):</strong> Риск случайной гибели товара переходит к покупателю только после подписания акта приема-передачи на складе покупателя, а не в момент передачи перевозчику (базис поставки).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-rose-500 font-bold mt-0.5">•</span>
                  <span className="text-slate-600 text-sm">
                    <strong className="text-slate-800">Пункт 8.3 (Односторонний отказ):</strong> Покупатель имеет право на немотивированный односторонний отказ от договора с уведомлением за 5 дней без возмещения убытков поставщику.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 bg-white border-t border-slate-200 py-4 z-10 w-full">
        <div className="max-w-5xl mx-auto w-full px-4 md:px-6">
          <div className="relative rounded-xl border border-slate-300 bg-background shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/50 focus-within:border-emerald-500 transition-all">
            <textarea 
              className="w-full min-h-[56px] max-h-32 p-4 pb-14 bg-transparent resize-none outline-none text-sm placeholder:text-slate-400"
              placeholder="Введите сообщение или задайте вопрос..."
              rows={1}
            />
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
              <div className="flex gap-1">
                <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              <button className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="text-center mt-3">
            <p className="text-xs text-slate-400">
              Angelica AI может допускать ошибки. Проверяйте важную юридическую информацию.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
