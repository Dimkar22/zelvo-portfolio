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
    footer: {
      tagline: 'Graphic & UI/UX design: brand identity, design systems, interfaces, and infographics.',
      sections: 'Navigation',
      direct: 'Direct Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      commNote: 'Text-first communication: Telegram / Email',
    },
  },
} as const;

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
