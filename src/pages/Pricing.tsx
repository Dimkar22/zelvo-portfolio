import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ArrowRight,
  Send,
  Sparkles,
  Layers,
  Image as ImageIcon,
  ShoppingBag,
  FileText,
  MessageSquare,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { OrderModal } from '../components/OrderModal';
import { PricingFaq } from '../components/PricingFaq';
import { contacts } from '../data/contacts';

const packages = [
  {
    name: 'СТАРТ',
    price: 'от 3 000 ₽',
    subtitle: 'Для быстрого запуска личного бренда или проекта',
    features: [
      'Логотип (2 концепции на выбор)',
      'Подбор фирменных шрифтов и палитры',
      'Визитка и аватар для соцсетей',
      'До 2 кругов бесплатных правок',
      'Исходники: SVG, PDF, PNG + Figma',
      'Предоплата 50% · Срок: 3–5 дней',
    ],
    popular: false,
  },
  {
    name: 'ПРОЕКТ',
    price: 'от 8 000 ₽',
    subtitle: 'Цельная визуальная упаковка для бизнеса и блогов',
    features: [
      'Фирменный стиль (5–7 носителей)',
      'Оформление соцсетей (VK / Telegram)',
      'Мини-гайдлайн и презентация бренда',
      'До 3 кругов бесплатных правок',
      'Все исходники: Figma, AI, SVG, PNG',
      'Предоплата 50% · Срок: 7–10 дней',
    ],
    popular: true,
  },
  {
    name: 'ZELVO PRO',
    price: 'от 15 000 ₽',
    subtitle: 'Комплексный брендинг или дизайн цифрового продукта',
    features: [
      'Полная айдентика или UI/UX-дизайн сайта / приложения',
      'UI Kit компонентов и адаптивные макеты',
      'Подробный гайдлайн по использованию стиля',
      'До 5 кругов правок и приоритетная связь',
      'Полный пакет исходников и передача прав',
      'Поэтапная оплата (40 / 30 / 30%) · Срок: от 10 дней',
    ],
    popular: false,
  },
];
const singleServices = [
  {
    name: 'Оформление соцсетей',
    price: 'от 2 500 ₽',
    desc: 'Обложка, аватар, шаблоны постов и сторис для Telegram или VK. 2 круга правок, исходники в Figma.',
    time: '2–3 дня',
    icon: Layers,
  },
  {
    name: 'Рекламные баннеры',
    price: 'от 1 500 ₽',
    desc: 'Креативы для рекламы, сторис и сайтов (до 3 ресайзов). 2 круга правок, исходники PNG / Figma.',
    time: '1–2 дня',
    icon: ImageIcon,
  },
  {
    name: 'Карточки товаров',
    price: 'от 1 200 ₽',
    desc: 'Инфографика и слайды для Wildberries и Ozon с акцентом на выгоды. 2 круга правок и исходники.',
    time: '1–3 дня',
    icon: ShoppingBag,
  },
  {
    name: 'Полиграфия и печать',
    price: 'от 1 800 ₽',
    desc: 'Визитки, флаеры, сертификаты и плакаты с допечатной подготовкой (CMYK, PDF/X, вылеты).',
    time: '2–4 дня',
    icon: FileText,
  },
];

const taskOptions = [
  'Фирменный стиль / Логотип',
  'Оформление соцсетей (VK / TG)',
  'Рекламные баннеры',
  'Карточки товаров (WB / Ozon)',
  'Полиграфия / Визитки / Постеры',
  'UI/UX дизайн интерфейса',
];

const assetOptions = [
  'Есть только идея, нужно с нуля',
  'Есть текст и примеры (референсы)',
  'Есть логотип, нужно оформить носители',
  'Нужен редизайн текущего оформления',
];

const deadlineOptions = [
  'Срочно (1-2 дня)',
  'В течение недели',
  '1-2 недели, без спешки',
  'Пока прицениваюсь',
];

export const Pricing = () => {
  const [selectedPackage, setSelectedPackage] = useState<{ name: string; price: string } | null>(null);
  const [briefTask, setBriefTask] = useState(taskOptions[0]);
  const [briefAssets, setBriefAssets] = useState(assetOptions[0]);
  const [briefDeadline, setBriefDeadline] = useState(deadlineOptions[1]);
  const [briefNote, setBriefNote] = useState('');
  const buildBriefText = () =>
    [
      'Привет, Дмитрий! Хочу обсудить задачу по дизайну:',
      `• Услуга: ${briefTask}`,
      `• Исходники: ${briefAssets}`,
      `• Сроки: ${briefDeadline}`,
      briefNote.trim() ? `• Детали: ${briefNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSendBrief = () => {
    const tgLink = `${contacts.telegram.url}?text=${encodeURIComponent(buildBriefText())}`;
    window.open(tgLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="min-h-screen px-6 py-32 max-w-7xl mx-auto relative">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black text-center mb-6 tracking-tight"
      >
        УСЛУГИ И <span className="text-zelvo-green">ЦЕНЫ</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center text-gray-400 max-w-2xl mx-auto mb-16 text-lg"
      >
        Фиксируем объём, число правок и список исходников до старта. Точная стоимость определяется после короткого брифа.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            whileHover={{ y: -8 }}
            className={`relative p-8 rounded-2xl border backdrop-blur-sm flex flex-col ${
              pkg.popular
                ? 'bg-zelvo-green/5 border-zelvo-green/50 shadow-[0_0_40px_rgba(57,255,139,0.1)]'
                : 'bg-white/5 border-white/10 hover:border-white/20'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-zelvo-green text-zelvo-dark text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                Популярный выбор
              </div>
            )}
            <h3 className="text-2xl font-black tracking-tight mb-1">{pkg.name}</h3>
            <p className="text-xs text-gray-400 mb-4">{pkg.subtitle}</p>
            <p className="text-3xl font-bold text-zelvo-green mb-6">{pkg.price}</p>
            <ul className="space-y-3.5 mb-8 flex-grow">
              {pkg.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check className="w-5 h-5 text-zelvo-green shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSelectedPackage({ name: pkg.name, price: pkg.price })}
              className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                pkg.popular
                  ? 'bg-zelvo-green text-zelvo-dark hover:shadow-[0_0_30px_rgba(57,255,139,0.4)]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Выбрать пакет <ArrowRight size={18} />
            </button>
          </motion.div>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10 mb-24">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-zelvo-green shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Понятная оплата</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Старт работы после согласования ТЗ и предоплаты 50%. Остаток — после утверждения финального макета.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-zelvo-green shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Бесплатные правки</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              В каждый пакет заложено от 2 до 5 итераций правок. Дополнительные изменения обсуждаются отдельно.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-zelvo-green shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Чистые исходники</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Передаю структурированные файлы в Figma / AI, векторные логотипы (SVG, PDF) и готовые экспорты.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="text-zelvo-green w-5 h-5" />
          <h2 className="text-2xl md:text-4xl font-black tracking-tight">
            ОТДЕЛЬНЫЕ <span className="text-zelvo-green">УСЛУГИ</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {singleServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-zelvo-green/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-zelvo-green/10 text-zelvo-green flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-2xl font-black text-zelvo-green mb-3">{service.price}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Срок: {service.time}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage({ name: service.name, price: service.price })}
                    className="text-sm font-bold text-zelvo-green hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Заказать <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <PricingFaq />
      <div className="p-6 md:p-10 rounded-3xl bg-zelvo-gray/60 border border-white/10 backdrop-blur-md">
        <div className="max-w-3xl mb-8">
          <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest block mb-2">
            Быстрый старт
          </span>
          <h2 className="text-2xl md:text-4xl font-black mb-3">
            МИНИ-БРИФ ДЛЯ <span className="text-zelvo-green">ЗАКАЗЧИКА</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Отметьте параметры задачи — я сформирую готовое текстовое сообщение для Telegram.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              1. Что нужно сделать?
            </label>
            <select
              value={briefTask}
              onChange={(e) => setBriefTask(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {taskOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              2. Что уже есть?
            </label>
            <select
              value={briefAssets}
              onChange={(e) => setBriefAssets(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {assetOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              3. Желаемые сроки
            </label>
            <select
              value={briefDeadline}
              onChange={(e) => setBriefDeadline(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {deadlineOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
            4. Коротко о проекте или пожелания (необязательно)
          </label>
          <input
            type="text"
            value={briefNote}
            onChange={(e) => setBriefNote(e.target.value)}
            placeholder="Например: нужна обложка и 3 шаблона постов для канала..."
            className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-zelvo-green"
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={handleSendBrief}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zelvo-green text-zelvo-dark font-bold inline-flex items-center justify-center gap-2.5 hover:shadow-[0_0_30px_rgba(57,255,139,0.4)] transition-all cursor-pointer"
          >
            Отправить бриф в {contacts.telegram.label} <Send size={18} />
          </button>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span>Или напишите напрямую:</span>
            <a
              href={`${contacts.whatsapp.url}?text=${encodeURIComponent(buildBriefText())}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:border-zelvo-green/50 inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare size={14} className="text-zelvo-green" />
              {contacts.whatsapp.label}
            </a>
            <a
              href={`${contacts.email.url}?subject=${encodeURIComponent(`Заказ дизайна: ${briefTask}`)}&body=${encodeURIComponent(buildBriefText())}`}
              className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:border-zelvo-green/50 inline-flex items-center gap-1.5 transition-colors"
            >
              <Mail size={14} className="text-zelvo-green" />
              {contacts.email.handle}
            </a>
          </div>
        </div>
      </div>

      <OrderModal
        isOpen={!!selectedPackage}
        onClose={() => setSelectedPackage(null)}
        packageName={selectedPackage?.name || ''}
        price={selectedPackage?.price || ''}
      />
    </section>
  );
};
