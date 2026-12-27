import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Как формируется точная стоимость проекта?',
    a: 'В прайсе указаны стартовые цены. Финальная сумма зависит от числа экранов или носителей, сложности графики и срочности — фиксирую её в ТЗ до начала работы, и она не меняется в процессе.',
  },
  {
    q: 'Как проходит оплата?',
    a: 'Старт после согласования брифа и предоплаты 50%. Остаток 50% переводится после утверждения финального макета перед отправкой архива с исходниками. Для крупных проектов возможна поэтапная оплата 40 / 30 / 30%.',
  },
  {
    q: 'Что входит в «круг правок»?',
    a: 'Один круг правок — это сводный список комментариев по текущему варианту (цвет, шрифт, композиция, текст), который вы присылаете одним сообщением. В пакеты заложено от 2 до 5 кругов — этого обычно хватает с запасом.',
  },
  {
    q: 'В каких форматах я получу готовые файлы?',
    a: 'Вы получаете структурированный исходник в Figma или Adobe Illustrator, векторные форматы для печати и масштабирования (SVG, PDF, EPS), а также готовые растровые экспорты (PNG, JPG, WebP).',
  },
  {
    q: 'Почему общение ведётся в переписке?',
    a: 'Текстовый формат в Telegram и по Email позволяет фиксировать все договорённости, ссылки, референсы и правки в одном месте — ничего не теряется на словах и работа идёт быстрее.',
  },
];

export const PricingFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="mb-24">
      <div className="flex items-center gap-3 mb-8">
        <HelpCircle className="text-zelvo-green w-5 h-5" />
        <h2 className="text-2xl md:text-4xl font-black tracking-tight">
          ЧАСТЫЕ <span className="text-zelvo-green">ВОПРОСЫ</span>
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? 'bg-zelvo-green/[0.04] border-zelvo-green/40'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green rounded-2xl"
              >
                <span className="text-base md:text-lg font-bold text-white">{item.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-zelvo-green shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm md:text-base text-gray-300 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
