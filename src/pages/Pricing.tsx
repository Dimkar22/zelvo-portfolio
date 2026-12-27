import { useState, useEffect } from 'react';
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
  Clock,
} from 'lucide-react';
import { OrderModal } from '../components/OrderModal';
import { PricingFaq } from '../components/PricingFaq';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

const pricingContent = {
  ru: {
    titleStart: 'УСЛУГИ И',
    titleAccent: 'ЦЕНЫ',
    subtitle:
      'Фиксируем объём, число правок и список исходников до старта. Точная стоимость определяется после короткого брифа.',
    popularBadge: 'Популярный выбор',
    chooseBtn: 'Выбрать пакет',
    orderBtn: 'Заказать',
    timePrefix: 'Срок:',
    singleStart: 'ОТДЕЛЬНЫЕ',
    singleAccent: 'УСЛУГИ',
    packages: [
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
    ],
    terms: [
      {
        title: 'Понятная оплата',
        desc: 'Старт работы после согласования ТЗ и предоплаты 50%. Остаток — после утверждения финального макета.',
      },
      {
        title: 'Бесплатные правки',
        desc: 'В каждый пакет заложено от 2 до 5 итераций правок. Дополнительные изменения обсуждаются отдельно.',
      },
      {
        title: 'Чистые исходники',
        desc: 'Передаю структурированные файлы в Figma / AI, векторные логотипы (SVG, PDF) и готовые экспорты.',
      },
    ],
    singleServices: [
      {
        name: 'Оформление соцсетей',
        price: 'от 2 500 ₽',
        desc: 'Обложка, аватар, шаблоны постов и сторис для Telegram или VK. 2 круга правок, исходники в Figma.',
        time: '2–3 дня',
      },
      {
        name: 'Рекламные баннеры',
        price: 'от 1 500 ₽',
        desc: 'Креативы для рекламы, сторис и сайтов (до 3 ресайзов). 2 круга правок, исходники PNG / Figma.',
        time: '1–2 дня',
      },
      {
        name: 'Карточки товаров',
        price: 'от 1 200 ₽',
        desc: 'Инфографика и слайды для Wildberries и Ozon с акцентом на выгоды. 2 круга правок и исходники.',
        time: '1–3 дня',
      },
      {
        name: 'Полиграфия и печать',
        price: 'от 1 800 ₽',
        desc: 'Визитки, флаеры, сертификаты и плакаты с допечатной подготовкой (CMYK, PDF/X, вылеты).',
        time: '2–4 дня',
      },
    ],
    brief: {
      badge: 'Быстрый старт',
      titleStart: 'МИНИ-БРИФ ДЛЯ',
      titleAccent: 'ЗАКАЗЧИКА',
      subtitle: 'Отметьте параметры задачи — я сформирую готовое текстовое сообщение для Telegram.',
      q1: '1. Что нужно сделать?',
      q2: '2. Что уже есть?',
      q3: '3. Желаемые сроки',
      q4: '4. Коротко о проекте или пожелания (необязательно)',
      placeholder: 'Например: нужна обложка и 3 шаблона постов для канала...',
      sendBtn: 'Отправить бриф в',
      directLabel: 'Или напишите напрямую:',
      tasks: [
        'Фирменный стиль / Логотип',
        'Оформление соцсетей (VK / TG)',
        'Рекламные баннеры',
        'Карточки товаров (WB / Ozon)',
        'Полиграфия / Визитки / Постеры',
        'UI/UX дизайн интерфейса',
      ],
      assets: [
        'Есть только идея, нужно с нуля',
        'Есть текст и примеры (референсы)',
        'Есть логотип, нужно оформить носители',
        'Нужен редизайн текущего оформления',
      ],
      deadlines: ['Срочно (1-2 дня)', 'В течение недели', '1-2 недели, без спешки', 'Пока прицениваюсь'],
    },
    estimate: {
      title: 'Не нашли подходящий пакет? Сделаю расчёт за 15 минут',
      desc: 'Пришлите короткое описание задачи или пример того, что нравится — оценю объём, назову точную стоимость и сроки без лишних созвонов.',
      btn: 'Запросить расчёт',
      pkgName: 'Индивидуальный расчёт за 15 минут',
      pkgPrice: 'Оценка по ТЗ',
    },
  },
  en: {
    titleStart: 'SERVICES &',
    titleAccent: 'PRICING',
    subtitle:
      'Scope, revision rounds, and source files are locked before start. Exact pricing is confirmed after a short brief.',
    popularBadge: 'Most Popular',
    chooseBtn: 'Select Package',
    orderBtn: 'Order',
    timePrefix: 'Timeline:',
    singleStart: 'INDIVIDUAL',
    singleAccent: 'SERVICES',
    packages: [
      {
        name: 'START',
        price: 'from 3 000 ₽',
        subtitle: 'For a fast launch of a personal brand or project',
        features: [
          'Logo design (2 concepts to choose from)',
          'Brand typography & color palette selection',
          'Business card & social media avatar',
          'Up to 2 free revision rounds',
          'Source files: SVG, PDF, PNG + Figma',
          '50% deposit · Timeline: 3–5 days',
        ],
        popular: false,
      },
      {
        name: 'PROJECT',
        price: 'from 8 000 ₽',
        subtitle: 'Complete visual packaging for businesses & creators',
        features: [
          'Brand identity (5–7 branded assets)',
          'Social media kit (VK / Telegram)',
          'Mini brand guideline & presentation',
          'Up to 3 free revision rounds',
          'All source files: Figma, AI, SVG, PNG',
          '50% deposit · Timeline: 7–10 days',
        ],
        popular: true,
      },
      {
        name: 'ZELVO PRO',
        price: 'from 15 000 ₽',
        subtitle: 'Full-scale branding or digital product UI/UX design',
        features: [
          'Complete identity or website / app UI/UX design',
          'Component UI Kit & responsive layouts',
          'Comprehensive brand usage guideline',
          'Up to 5 revision rounds & priority support',
          'Full source archive & rights transfer',
          'Milestone payment (40/30/30%) · From 10 days',
        ],
        popular: false,
      },
    ],
    terms: [
      {
        title: 'Transparent Payment',
        desc: 'Work starts after brief approval and a 50% deposit. Balance is due upon final layout approval.',
      },
      {
        title: 'Included Revisions',
        desc: 'Every package includes 2 to 5 revision rounds. Extra iterations are discussed separately.',
      },
      {
        title: 'Clean Source Files',
        desc: 'You receive structured Figma / AI files, vector logos (SVG, PDF), and ready-to-use exports.',
      },
    ],
    singleServices: [
      {
        name: 'Social Media Kit',
        price: 'from 2 500 ₽',
        desc: 'Cover, avatar, post & story templates for Telegram or VK. 2 revision rounds + Figma sources.',
        time: '2–3 days',
      },
      {
        name: 'Ad Banners',
        price: 'from 1 500 ₽',
        desc: 'Creatives for targeted ads, stories, and websites (up to 3 resizes). 2 revision rounds + PNG/Figma.',
        time: '1–2 days',
      },
      {
        name: 'Marketplace Cards',
        price: 'from 1 200 ₽',
        desc: 'Product infographics & slides for Wildberries and Ozon highlighting key benefits. 2 revision rounds.',
        time: '1–3 days',
      },
      {
        name: 'Print & Packaging',
        price: 'from 1 800 ₽',
        desc: 'Business cards, flyers, certificates, and posters prepared for print (CMYK, PDF/X, bleeds).',
        time: '2–4 days',
      },
    ],
    brief: {
      badge: 'Quick Start',
      titleStart: 'PROJECT',
      titleAccent: 'MINI-BRIEF',
      subtitle: 'Select your task parameters — I will generate a ready-to-send message for Telegram.',
      q1: '1. What do you need?',
      q2: '2. What do you already have?',
      q3: '3. Desired timeline',
      q4: '4. Short project note or preferences (optional)',
      placeholder: 'E.g., need a channel cover and 3 post templates...',
      sendBtn: 'Send brief via',
      directLabel: 'Or reach out directly:',
      tasks: [
        'Brand Identity / Logo',
        'Social Media Kit (VK / TG)',
        'Advertising Banners',
        'Marketplace Product Cards (WB / Ozon)',
        'Print Design / Business Cards / Posters',
        'UI/UX Interface Design',
      ],
      assets: [
        'Only an idea, starting from scratch',
        'Copy and visual references ready',
        'Have a logo, need branded assets',
        'Need a redesign of existing visuals',
      ],
      deadlines: ['Urgent (1–2 days)', 'Within a week', '1–2 weeks, no rush', 'Just exploring rates'],
    },
    estimate: {
      title: 'Need a custom scope? Get an estimate in 15 minutes',
      desc: 'Send a brief description or a reference you like — I will estimate the scope, exact cost, and timeline with zero unnecessary calls.',
      btn: 'Request Estimate',
      pkgName: 'Custom 15-Minute Estimate',
      pkgPrice: 'Based on brief',
    },
  },
};
const serviceIcons = [Layers, ImageIcon, ShoppingBag, FileText];

export const Pricing = () => {
  const { lang } = useLanguage();
  const c = pricingContent[lang];

  const [selectedPackage, setSelectedPackage] = useState<{ name: string; price: string } | null>(null);
  const [briefTask, setBriefTask] = useState(c.brief.tasks[0]);
  const [briefAssets, setBriefAssets] = useState(c.brief.assets[0]);
  const [briefDeadline, setBriefDeadline] = useState(c.brief.deadlines[1]);
  const [briefNote, setBriefNote] = useState('');

  useEffect(() => {
    setBriefTask(c.brief.tasks[0]);
    setBriefAssets(c.brief.assets[0]);
    setBriefDeadline(c.brief.deadlines[1]);
  }, [lang, c.brief.tasks, c.brief.assets, c.brief.deadlines]);

  const buildBriefText = () =>
    [
      lang === 'en'
        ? 'Hi Dmitry! I would like to discuss a design project:'
        : 'Привет, Дмитрий! Хочу обсудить задачу по дизайну:',
      `• ${c.brief.q1.replace(/^\d+\.\s*/, '')} ${briefTask}`,
      `• ${c.brief.q2.replace(/^\d+\.\s*/, '')} ${briefAssets}`,
      `• ${c.brief.q3.replace(/^\d+\.\s*/, '')} ${briefDeadline}`,
      briefNote.trim() ? `• ${briefNote.trim()}` : '',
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
        {c.titleStart} <span className="text-zelvo-green">{c.titleAccent}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center text-gray-400 max-w-2xl mx-auto mb-16 text-lg"
      >
        {c.subtitle}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {c.packages.map((pkg, i) => (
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
                {c.popularBadge}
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
              {c.chooseBtn} <ArrowRight size={18} />
            </button>
          </motion.div>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10 mb-24">
        {c.terms.map((term) => (
          <div key={term.title} className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-zelvo-green shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white mb-1">{term.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{term.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="text-zelvo-green w-5 h-5" />
          <h2 className="text-2xl md:text-4xl font-black tracking-tight">
            {c.singleStart} <span className="text-zelvo-green">{c.singleAccent}</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.singleServices.map((service, idx) => {
            const Icon = serviceIcons[idx] || Layers;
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
                  <span className="text-xs text-gray-500">
                    {c.timePrefix} {service.time}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage({ name: service.name, price: service.price })}
                    className="text-sm font-bold text-zelvo-green hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {c.orderBtn} <ArrowRight size={15} />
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
            {c.brief.badge}
          </span>
          <h2 className="text-2xl md:text-4xl font-black mb-3">
            {c.brief.titleStart} <span className="text-zelvo-green">{c.brief.titleAccent}</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base">{c.brief.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              {c.brief.q1}
            </label>
            <select
              value={briefTask}
              onChange={(e) => setBriefTask(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {c.brief.tasks.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              {c.brief.q2}
            </label>
            <select
              value={briefAssets}
              onChange={(e) => setBriefAssets(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {c.brief.assets.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              {c.brief.q3}
            </label>
            <select
              value={briefDeadline}
              onChange={(e) => setBriefDeadline(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm focus:outline-none focus:border-zelvo-green"
            >
              {c.brief.deadlines.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
            {c.brief.q4}
          </label>
          <input
            type="text"
            value={briefNote}
            onChange={(e) => setBriefNote(e.target.value)}
            placeholder={c.brief.placeholder}
            className="w-full px-4 py-3.5 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-zelvo-green"
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={handleSendBrief}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zelvo-green text-zelvo-dark font-bold inline-flex items-center justify-center gap-2.5 hover:shadow-[0_0_30px_rgba(57,255,139,0.4)] transition-all cursor-pointer"
          >
            {c.brief.sendBtn} {contacts.telegram.label} <Send size={18} />
          </button>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span>{c.brief.directLabel}</span>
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
              href={`${contacts.email.url}?subject=${encodeURIComponent(briefTask)}&body=${encodeURIComponent(buildBriefText())}`}
              className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:border-zelvo-green/50 inline-flex items-center gap-1.5 transition-colors"
            >
              <Mail size={14} className="text-zelvo-green" />
              {contacts.email.handle}
            </a>
          </div>
        </div>
      </div>

      {/* Индивидуальный расчёт за 15 минут (№21) */}
      <div className="mt-10 p-6 md:p-8 rounded-3xl bg-zelvo-green/[0.06] border border-zelvo-green/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-zelvo-green/15 text-zelvo-green flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-black text-white mb-1">{c.estimate.title}</h3>
            <p className="text-sm text-gray-300 max-w-2xl">{c.estimate.desc}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setSelectedPackage({ name: c.estimate.pkgName, price: c.estimate.pkgPrice })
          }
          className="w-full md:w-auto shrink-0 px-7 py-4 rounded-xl bg-zelvo-green text-zelvo-dark font-bold text-sm inline-flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(57,255,139,0.4)] transition-all cursor-pointer"
        >
          {c.estimate.btn} <ArrowRight size={17} />
        </button>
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
