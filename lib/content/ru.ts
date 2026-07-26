export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
};

export type Experience = {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
  stack: string[];
};

export type Education = {
  school: string;
  location?: string;
  program: string;
  period: string;
};

export const content = {
  site: {
    name: "Адис Ходжаяров",
    title: "Frontend / Fullstack Engineer",
    location: "Москва",
    bio: "Фронтенд/фуллстек-разработчик (React/TypeScript/Node) с опытом создания специфичных интерфейсов и внутренних инструментов в Яндексе: от frontend-архитектуры и backend-сервисов до Canvas и real-time систем.",
    hobbies:
      "Генеративная графика, interactive art, real-time системы — и лепка 3D-моделек в Blockbench.",
    links: {
      email: "feyyuss@gmail.com",
      github: "https://github.com/KhoDis",
      telegram: "https://t.me/feyyus",
    },
  },

  skills: {
    Frontend: [
      "React",
      "TypeScript",
      "Next.js",
      "Redux Toolkit",
      "TailwindCSS",
      "TanStack Query",
      "FSD (Feature-Sliced Design)",
    ],
    "Canvas / Графика": ["Konva.js", "Pixi.js", "React Flow"],
    Backend: ["Node.js", "NestJS", "Express", "WebSocket", "PostgreSQL", "Prisma"],
    Testing: ["Jest", "Vitest", "E2E", "Visual Regression Testing", "Storybook"],
    DevOps: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "CI/CD"],
    Инструменты: ["Vite", "Webpack", "Figma", "REST API", "GraphQL"],
  } as Record<string, string[]>,

  experience: [
    {
      role: "Fullstack Developer (Middle)",
      company: "Яндекс Недвижимость",
      period: "Февраль 2026 – Май 2026",
      bullets: [
        "Сократил время генерации SEO-ссылок с 16 часов до 20 минут, переписав пайплайн на batch processing в YQL.",
        "Переработал архитектуру маркетинговых квизов: унифицировал хуки, сократил дублирование и упростил добавление новых типов вопросов.",
        "Разработал backend для SEO-блока с межсервисной авторизацией и динамическими i18n-текстами.",
        "Интегрировал TVM-авторизацию и Geobase в сервисную инфраструктуру.",
      ],
      stack: ["TypeScript", "React", "Express", "GraphQL Federation", "YQL (YT)", "Docker"],
    },
    {
      role: "Frontend Developer",
      company: "Яндекс Директ",
      period: "Сентябрь 2025 – Декабрь 2025",
      bullets: [
        "Внедрил новый тип рекламной кампании под feature flag в production.",
        "Разработал и внедрил кастомное ESLint-правило через AST, предотвращающее некорректный условный рендеринг числовых значений (десятки случаев на реальном коде).",
        "Участвовал в разборе критического продакшен-инцидента и выкатил fix.",
      ],
      stack: [
        "TypeScript",
        "React",
        "Redux Toolkit",
        "GraphQL",
        "FSD (Feature-Sliced Design)",
        "E2E",
        "Storybook",
        "Arcadia",
      ],
    },
    {
      role: "Fullstack Developer (коммерческий проект)",
      company: "Purple Music (SaaS)",
      period: "Август 2024 – Май 2025",
      bullets: [
        "Разработал SaaS-платформу для бронирования студий с нуля: frontend, backend и deployment-инфраструктуру.",
        "Настроил CI/CD с Docker Compose и GitHub Actions, сократив время деплоя с ~1 часа до минут.",
      ],
      stack: ["TS", "Next.js", "NestJS", "Prisma (Postgres)", "Figma", "Swagger", "OpenAPI", "Docker", "JWT"],
    },
    {
      role: "Frontend Developer (коммерческий проект)",
      company: "ООО «Судо»",
      location: "Санкт-Петербург",
      period: "Сентябрь 2023 – Июль 2024",
      bullets: [
        "Спроектировал undo/redo-архитектуру для Canvas-редактора: сложность сократил с O(n) до O(1).",
      ],
      stack: ["Konva.js", "React", "TS", "Redux Toolkit", "TailwindCSS", "MUI"],
    },
  ] satisfies Experience[],

  education: [
    {
      school: "ИТМО",
      location: "Санкт-Петербург",
      program: "Бакалавр, «Прикладная математика и информатика» (ПМИ), ФИТиП",
      period: "2020 – 2024",
    },
    {
      school: "Яндекс, Школа Разработки Интерфейсов (ШРИ)",
      location: "Москва",
      program: "Учебная программа",
      period: "Июнь 2025 – Август 2025",
    },
  ] satisfies Education[],

  projects: [
    {
      slug: "generative-pixel-art",
      title: "Generative Pixel Art",
      summary: "Генеративный Canvas-редактор для pixel-art с node-based workflow.",
      description:
        "Разработал генеративный Canvas-редактор для pixel-art с node-based workflow. Реализовал node-based rendering pipeline с синхронизацией состояния между графическими нодами.",
      stack: ["React", "Canvas API", "React Flow", "Vitest", "Konva.js"],
    },
  ] satisfies Project[],
};
