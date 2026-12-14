ts
export interface Project {
  id: number;
  title: string;
  category: 'uiux' | 'branding' | 'research';
  image: string;
  description: string;
}

const basePath = import.meta.env.BASE_URL;

export const projects: Project[] = [
  {
    id: 1,
    title: 'ZELVO Brand Identity',
    category: 'branding',
    image: `${basePath}projects/zelvo-identity.png`,
    description: 'Разработка визуальной системы персонального бренда: геометрический знак, модульная сетка, неоновая палитра и носители.',
  },
  {
    id: 2,
    title: 'KINETIC Streetwear & Posters',
    category: 'branding',
    image: `${basePath}projects/kinetic-posters.png`,
    description: 'Серия типографических постеров и фирменный стиль для локального бренда уличной одежды. Работа с акцидентными шрифтами.',
  },
  {
    id: 3,
    title: 'NOVA FinTech App',
    category: 'uiux',
    image: `${basePath}projects/nova-fintech.png`,
    description: 'Концепт мобильного приложения для учета личных финансов и аналитики расходов. Темная тема, стеклянные карточки и UI-кит.',
  },
  {
    id: 4,
    title: 'CYBERDECK Game HUD & UI',
    category: 'uiux',
    image: `${basePath}projects/cyberdeck-hud.png`,
    description: 'Проектирование игрового интерфейса, инвентаря и системы уведомлений для ролевого симулятора. Адаптация под разные экраны.',
  },
  {
    id: 5,
    title: 'UX-аудит мобильных интерфейсов',
    category: 'research',
    image: `${basePath}projects/ux-audit.png`,
    description: 'Сравнительный анализ навигации и сценариев онбординга в 12 современных приложениях. Выявление паттернов снижения когнитивной нагрузки.',
  },
  {
    id: 6,
    title: 'Визуализация данных и инфографика',
    category: 'research',
    image: `${basePath}projects/data-infographics.png`,
    description: 'Исследование восприятия сложных таблиц и графиков. Серия слайдов и дашбордов с акцентом на читаемость и иерархию.',
  },
];
Используйте код с осторожностью.
