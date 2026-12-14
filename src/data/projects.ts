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
    title: 'Velto Messenger UI',
    category: 'uiux',
    image: `${basePath}projects/velto-cover.png`,
    description: 'Концепция мессенджера нового поколения. Айдентика, UI-кит и презентация продукта.',
  },
  {
    id: 2,
    title: 'Velto Mobile Interface',
    category: 'uiux',
    image: `${basePath}projects/velto-mockup.png`,
    description: 'Дизайн основного экрана чата. Темная тема, неоновые акценты, фокус на приватности.',
  },
  {
    id: 3,
    title: 'User Research: Messenger Needs',
    category: 'research',
    image: `${basePath}projects/velto-research.png`,
    description: 'Анализ потребностей аудитории (N=100). Выявлены ключевые приоритеты: чаты (90%) и безопасность (82%).',
  },
  {
    id: 4,
    title: 'Research Insights & Data',
    category: 'research',
    image: `${basePath}projects/velto-results.png`,
    description: 'Визуализация данных опроса. Инфографика для презентации продукта стейкхолдерам.',
  },
  {
    id: 5,
    title: 'Velto Data Table',
    category: 'research',
    image: `${basePath}projects/velto-data.png`,
    description: 'Исходные данные опроса. Таблица результатов для прозрачности исследования.',
  },
];
