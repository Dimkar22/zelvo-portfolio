export interface ProjectLocale {
  title: string;
  tag?: string;
  role: string;
  duration: string;
  description: string;
  task: string;
  process: string;
  solution: string;
  result: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: 'ui/ux' | 'branding' | 'infographic';
  tag?: string;
  role: string;
  duration: string;
  tools: string[];
  image: string;
  gallery?: string[];
  description: string;
  task: string;
  process: string;
  solution: string;
  result: string;
  en: ProjectLocale;
}

const basePath = import.meta.env.BASE_URL;

export const projects: Project[] = [
  {
    id: 1,
    slug: 'zelvo-identity',
    title: 'ZELVO Brand Identity',
    category: 'branding',
    role: 'Арт-дирекшн, айдентика, дизайн-система',
    duration: '10 дней',
    tools: ['Figma', 'Adobe Illustrator'],
    image: `${basePath}zelvo-identity.jpg`,
    gallery: [
      `${basePath}zelvo-identity.jpg`,
      // `${basePath}zelvo-grid.jpg`,
      // `${basePath}zelvo-mockups.jpg`,
    ],
    description: 'Визуальная система персональной дизайн-практики: знак, сетка, палитра и цифровые носители.',
    task: 'Создать запоминающийся визуальный образ независимого дизайнера, который выделяется в цифровой среде и легко масштабируется от фавикона до презентаций.',
    process: 'Проанализировал визуальные коды современных дизайн-студий, собрал мудборд на основе технологичного минимализма и построил геометрическую сетку знака Z.',
    solution: 'Выбрал контрастную связку глубокого темного фона и неонового зеленого акцента (#39FF8B) в сочетании с гротескной типографикой.',
    result: 'Сформирована целостная айдентика, на базе которой спроектирован и запущен сайт-портфолио с единой системой компонентов.',
    en: {
      title: 'ZELVO Brand Identity',
      role: 'Art Direction, Brand Identity, Design System',
      duration: '10 days',
      description: 'Visual identity system for an independent design practice: monogram, grid, palette, and digital assets.',
      task: 'Create a memorable visual image for an independent designer that stands out digitally and scales cleanly from favicons to presentations.',
      process: 'Analyzed visual codes of modern design studios, built a tech-minimalist moodboard, and constructed a geometric grid for the Z monogram.',
      solution: 'Paired a deep dark background with a high-contrast neon green accent (#39FF8B) and clean grotesque typography.',
      result: 'Delivered a cohesive brand identity powering a component-driven portfolio website.',
    },
  },

  {
    id: 2,
    slug: 'kinetic-streetwear',
    title: 'KINETIC Streetwear',
    category: 'branding',
    tag: 'Концепт',
    role: 'Графический дизайн, типографика, вёрстка',
    duration: '5 дней',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    image: `${basePath}kinetic-posters.jpg`,
    gallery: [
      `${basePath}kinetic-posters.jpg`,
      // `${basePath}kinetic-grid.jpg`,
      // `${basePath}kinetic-stories.jpg`,
    ],
    description: 'Серия типографических постеров и айдентика для локального дропа уличной одежды.',
    task: 'Разработать серию промо-постеров и базовый стиль для запуска капсульной коллекции в социальных сетях и печатном формате.',
    process: 'Изучил уличную графику и брутализм, протестировал 8 вариантов модульных сеток и комбинаций акцидентных заголовков с техническими метаданными.',
    solution: 'Сделал ставку на крупную диагональную типографику, высокую контрастность и систему штампов-маркеров для каждого айтема коллекции.',
    result: 'Подготовлен набор из 4 адаптированных форматов для сторис, постов и афиш формата А3, готовых к печати.',
    en: {
      title: 'KINETIC Streetwear',
      tag: 'Concept',
      role: 'Graphic Design, Typography, Print Layout',
      duration: '5 days',
      description: 'Typographic poster series and visual identity for a local streetwear capsule drop.',
      task: 'Develop promotional posters and a core visual style for launching a capsule collection across social media and print.',
      process: 'Explored street graphics and brutalism, testing 8 modular grid systems combining display headlines with technical metadata.',
      solution: 'Focused on bold diagonal typography, stark contrast, and a stamp-marker system for each garment item.',
      result: 'Prepared 4 print-ready and digital formats adapted for stories, social feeds, and A3 posters.',
    },
  },
  {
    id: 3,
    slug: 'nova-fintech',
    title: 'NOVA FinTech App',
    category: 'ui/ux',
    tag: 'Концепт',
    role: 'UX-проектирование, UI-дизайн, UI Kit',
    duration: '7 дней',
    tools: ['Figma'],
    image: `${basePath}nova-fintech.jpg`,
    gallery: [
      `${basePath}nova-fintech.jpg`,
      // `${basePath}nova-screens.jpg`,
      // `${basePath}nova-uikit.jpg`,
    ],
    description: 'Концепт мобильного приложения для учета личных финансов и контроля подписок.',
    task: 'Спроектировать понятный интерфейс финансового трекера без перегруженных банковских таблиц, чтобы пользователь видел остаток бюджета за 3 секунды.',
    process: 'Спроектировал пользовательский путь от добавления траты до ежемесячной аналитики, собрал вайрфреймы ключевых экранов в Figma.',
    solution: 'Разделил экран на крупные карточки с цветовым кодированием категорий, добавил быструю кнопку внесения расхода в одно касание.',
    result: 'Собран интерактивный UI-кит из 25+ компонентов (кнопки, графики, карточки, нижняя навигация) в темной теме.',
    en: {
      title: 'NOVA FinTech App',
      tag: 'Concept',
      role: 'UX Architecture, UI Design, UI Kit',
      duration: '7 days',
      description: 'Mobile app concept for personal expense tracking and subscription management.',
      task: 'Design an intuitive finance tracker free of cluttered banking tables so users can check their remaining budget in 3 seconds.',
      process: 'Mapped the user flow from quick expense entry to monthly analytics and built key wireframes in Figma.',
      solution: 'Structured screens with color-coded category cards and a one-tap quick-add expense action.',
      result: 'Built an interactive dark-mode UI Kit of 25+ components including buttons, charts, cards, and bottom navigation.',
    },
  },

  {
    id: 4,
    slug: 'ozon-infographic',
    title: 'OZON — интернет-магазин и цифровые услуги',
    category: 'infographic',
    tag: 'Учебный концепт',
    role: 'Информационный дизайн, инфографика',
    duration: '4 дня',
    tools: ['Adobe Illustrator', 'Figma'],
    image: `${basePath}ozon-infographic.jpg`,
    gallery: [
      `${basePath}ozon-infographic.jpg`,
      // `${basePath}ozon-details.jpg`,
    ],
    description: 'Учебный концепт: образовательная инфографика о работе маркетплейса, этапах оформления заказа и правилах цифровой безопасности.',
    task: 'Наглядно и доступно объяснить новым пользователям принцип работы онлайн-маркетплейса, пошаговый алгоритм покупки и базовые правила защиты данных.',
    process: 'Структурировал текстовый материал на 4 смысловых блока, выделил ключевые действия и подобрал визуальные метафоры для каждого шага.',
    solution: 'Построил композицию по модульной сетке 2×2 с крупной центральной иллюстрацией в фирменной сине-малиновой палитре Ozon и контрастными плашками с иконками.',
    result: 'Готовый вертикальный информационный плакат с высокой читаемостью и чёткой визуальной иерархией для публикации в сети и печати.',
    en: {
      title: 'OZON — E-Commerce & Digital Services',
      tag: 'Academic Concept',
      role: 'Information Design, Infographics',
      duration: '4 days',
      description: 'Academic concept: educational infographic explaining marketplace workflows, ordering steps, and digital safety rules.',
      task: 'Clearly explain how an online marketplace works, the step-by-step purchase flow, and basic data protection guidelines for new users.',
      process: 'Structured the copy into 4 logical blocks, highlighted key user actions, and crafted custom visual metaphors for each step.',
      solution: 'Built a 2×2 modular layout anchored by a central illustration in Ozon’s signature blue-magenta palette with high-contrast icon badges.',
      result: 'Delivered a vertical poster with clear visual hierarchy optimized for both digital publishing and print.',
    },
  },
];

