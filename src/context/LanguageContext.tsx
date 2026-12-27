import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Lang = 'ru' | 'en';

const translations = {
  ru: {
    nav: {
      home: 'Главная',
      about: 'О себе',
      works: 'Работы',
      pricing: 'Прайс',
      contact: 'Контакты',
      status: 'Открыт к заказам',
    },
    home: {
      badge: 'Independent Design Practice',
      titleStart: 'Дизайн, который помогает брендам',
      titleAccent: 'выделяться.',
      subtitle: 'Создаю визуальные решения для бизнеса, брендов и цифровых продуктов.',
      authorTitle: 'Дмитрий — основатель ZELVO™',
      authorBio:
        'Графический и UI/UX-дизайнер с профильной академической базой. Проектирую айдентику, дизайн-системы и цифровые интерфейсы с опорой на модульные сетки, типографику и задачи бизнеса.',
      authorNote:
        'Работаю в текстовом формате по электронной почте и в Telegram — фиксируем ТЗ, этапы и правки письменно без потери деталей.',
      ctaWorks: 'Смотреть работы',
      ctaPricing: 'Услуги и прайс',
      selectedLabel: 'Selected Works',
      selectedTitle: 'Избранные',
      selectedAccent: 'проекты',
      allCases: 'Все кейсы',
    },
    process: {
      label: 'Workflow',
      titleStart: 'Этапы',
      titleAccent: 'работы',
      cta: 'Пакеты и заполнить бриф',
      steps: [
        {
          num: '01',
          title: 'Бриф и задача',
          desc: 'Фиксируем цели, аудиторию, референсы, объём носителей и точные сроки в Telegram или по почте.',
          note: 'Предоплата 50% после ТЗ',
        },
        {
          num: '02',
          title: 'Концепты',
          desc: 'Прорабатываю визуальную идею, сетку, типографику и показываю 1–2 продуманных направления.',
          note: 'Презентация на макетах',
        },
        {
          num: '03',
          title: 'Правки и полировка',
          desc: 'Дорабатываем выбранный вариант по вашим комментариям в рамках заложенных итераций.',
          note: 'До 2–5 кругов правок',
        },
        {
          num: '04',
          title: 'Финал и исходники',
          desc: 'После финальной оплаты передаю структурированные файлы в Figma / AI, вектор и экспорты.',
          note: 'SVG, PDF, PNG + Figma',
        },
      ],
    },
    reviews: {
      label: 'Feedback & Reviews',
      titleStart: 'Отзывы и',
      titleAccent: 'оценки',
      channelCta: 'Процесс работы в',
      inviteBadge: 'Открыт к новым проектам',
      inviteTitle: 'Здесь может быть отзыв о вашем проекте',
      inviteDesc:
        'Работаю на результат и репутацию: погружаюсь в задачу, соблюдаю дедлайны и остаюсь на связи на каждом этапе.',
      inviteBtn: 'Обсудить задачу в Telegram',
    },
    about: {
      title: 'О СЕБЕ',
      badge: 'Основатель ZELVO™',
      headline: 'Дмитрий · Графический и UI/UX-дизайнер',
      location:
        'Москва · Работаю удалённо по всему миру. Проектирую айдентику, интерфейсы и графику, где каждый элемент работает на смысл.',
      bio: 'Привет! Я Дмитрий, графический и UI/UX-дизайнер с профильной академической базой. Я слабослышащий, поэтому визуальный язык для меня — основной способ общения и передачи смыслов. Это помогает создавать чистый дизайн, который считывается с первого взгляда.',
      focusTitle: 'Фокус: Айдентика и UI/UX',
      focusDesc:
        'Развиваю собственную дизайн-практику под брендом ZELVO. Создаю логотипы, фирменные стили, постеры и современные интерфейсы, уделяя особое внимание типографике, сетке и логике взаимодействия.',
      eduTitle: 'Образование',
      eduSub: 'Графический дизайн',
      eduDesc: 'Композиция, типографика, брендинг и цифровое проектирование.',
      workTitle: 'Формат работы',
      workDesc:
        'Слабослышащий. Предпочитаю текстовую коммуникацию (Telegram, WhatsApp, Email). Всегда на связи, внимательно фиксирую ТЗ и этапность правок.',
      skillsTitle: 'Инструменты и направления',
      linksTitle: 'Канал и быстрая связь',
    },
    works: {
      titleStart: 'ИЗБРАННЫЕ',
      titleAccent: 'РАБОТЫ',
      all: 'Все работы',
      branding: 'Брендинг',
      uiux: 'UI/UX Дизайн',
      infographic: 'Инфографика',
      openPage: 'Открыть страницу кейса ↗',
      role: 'Роль в проекте',
      duration: 'Срок реализации',
      tools: 'Инструменты',
      task: '01. Задача',
      process: '02. Процесс',
      solution: '03. Решение',
      result: '04. Итог',
      similarTitle: 'Понравился этот кейс?',
      similarSub: 'Обсудим похожий формат под задачи вашего проекта',
      similarBtn: 'Хочу похожий проект',
      backToWorks: 'Назад ко всем работам',
      shareLink: 'Поделиться ссылкой на кейс',
      linkCopied: 'Ссылка скопирована!',
    },
    contact: {
      titleStart: 'ДАВАЙТЕ',
      titleAccent: 'ОБСУДИМ',
      subtitle:
        'Предпочитаю текстовое общение — это помогает точно зафиксировать все детали задачи. Напишите мне в Telegram, WhatsApp или на почту — отвечу в течение 24 часов.',
      copiedPhone: 'Номер скопирован в буфер!',
      copiedEmail: 'Адрес скопирован в буфер!',
    },
    footer: {
      tagline: 'Графический и UI/UX-дизайн: айдентика, дизайн-системы, интерфейсы и инфографика.',
      sections: 'Разделы сайта',
      direct: 'Связаться напрямую',
      rights: 'Все права защищены.',
      privacy: 'Политика конфиденциальности',
      commNote: 'Текстовое общение: Telegram / Email',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      works: 'Works',
      pricing: 'Pricing',
      contact: 'Contact',
      status: 'Available for work',
    },
    home: {
      badge: 'Independent Design Practice',
      titleStart: 'Design that helps brands',
      titleAccent: 'stand out.',
      subtitle: 'Creating visual identities, interfaces, and digital graphics for businesses and products.',
      authorTitle: 'Dmitry — Founder of ZELVO™',
      authorBio:
        'Graphic & UI/UX designer with an academic design background. I craft brand identities, design systems, and digital interfaces built on modular grids, typography, and business goals.',
      authorNote:
        'I prefer written communication via Email and Telegram — keeping briefs, milestones, and revisions clear and documented.',
      ctaWorks: 'View Works',
      ctaPricing: 'Services & Pricing',
      selectedLabel: 'Selected Works',
      selectedTitle: 'Featured',
      selectedAccent: 'Projects',
      allCases: 'All cases',
    },
    process: {
      label: 'Workflow',
      titleStart: 'Work',
      titleAccent: 'Process',
      cta: 'Packages & Project Brief',
      steps: [
        {
          num: '01',
          title: 'Brief & Scope',
          desc: 'We align on goals, audience, references, deliverables, and deadlines via Telegram or Email.',
          note: '50% deposit after brief approval',
        },
        {
          num: '02',
          title: 'Concepts',
          desc: 'I develop the visual direction, grid, and typography, presenting 1–2 well-crafted concepts.',
          note: 'Presented on real mockups',
        },
        {
          num: '03',
          title: 'Revisions & Polish',
          desc: 'We refine the chosen direction based on your consolidated feedback within included rounds.',
          note: 'Up to 2–5 revision rounds',
        },
        {
          num: '04',
          title: 'Final & Source Files',
          desc: 'After final payment, I deliver organized Figma / AI source files, vectors, and exports.',
          note: 'SVG, PDF, PNG + Figma',
        },
      ],
    },
    reviews: {
      label: 'Feedback & Reviews',
      titleStart: 'Reviews &',
      titleAccent: 'Feedback',
      channelCta: 'Work process on',
      inviteBadge: 'Open for new projects',
      inviteTitle: 'Your project review could be featured here',
      inviteDesc:
        'Focused on results and reputation: deep dive into your task, clear deadlines, and consistent communication.',
      inviteBtn: 'Discuss a project on Telegram',
    },
    about: {
      title: 'ABOUT ME',
      badge: 'Founder of ZELVO™',
      headline: 'Dmitry · Graphic & UI/UX Designer',
      location:
        'Moscow · Working remotely worldwide. Designing brand identities, interfaces, and graphics where every element serves meaning.',
      bio: 'Hi! I am Dmitry, a graphic and UI/UX designer with an academic design background. Being hard of hearing, visual language is my primary way of communicating ideas — helping me create clean, intuitive design that reads at a glance.',
      focusTitle: 'Focus: Brand Identity & UI/UX',
      focusDesc:
        'Developing my independent design practice under ZELVO. Crafting logos, visual systems, posters, and modern interfaces with strong attention to typography, grids, and usability.',
      eduTitle: 'Education',
      eduSub: 'Graphic Design',
      eduDesc: 'Composition, typography, branding, and digital product design.',
      workTitle: 'Communication',
      workDesc:
        'Hard of hearing. I prefer written communication (Telegram, WhatsApp, Email) — always responsive, documenting briefs and revision milestones clearly.',
      skillsTitle: 'Tools & Expertise',
      linksTitle: 'Channel & Direct Contact',
    },
    works: {
      titleStart: 'SELECTED',
      titleAccent: 'WORKS',
      all: 'All Works',
      branding: 'Branding',
      uiux: 'UI/UX Design',
      infographic: 'Infographics',
      openPage: 'Open case page ↗',
      role: 'Role',
      duration: 'Timeline',
      tools: 'Tools',
      task: '01. Challenge',
      process: '02. Process',
      solution: '03. Solution',
      result: '04. Outcome',
      similarTitle: 'Like this case study?',
      similarSub: 'Let us discuss a similar solution tailored to your project',
      similarBtn: 'Request similar project',
      backToWorks: 'Back to all works',
      shareLink: 'Copy case link',
      linkCopied: 'Link copied!',
    },
    contact: {
      titleStart: "LET'S",
      titleAccent: 'TALK',
      subtitle:
        'I prefer written communication so every project detail stays clear and documented. Reach out via Telegram, WhatsApp, or Email — I reply within 24 hours.',
      copiedPhone: 'Phone number copied!',
      copiedEmail: 'Email address copied!',
    },
    footer: {
      tagline: 'Graphic & UI/UX design: brand identity, design systems, interfaces, and infographics.',
      sections: 'Navigation',
      direct: 'Direct Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      commNote: 'Text-first communication: Telegram / Email',
    },
  },
};

type Translations = typeof translations.ru;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('zelvo-lang');
    return saved === 'en' ? 'en' : 'ru';
  });

  useEffect(() => {
    localStorage.setItem('zelvo-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'ru' ? 'en' : 'ru'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
