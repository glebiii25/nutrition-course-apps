export interface Lesson {
  id: string
  title: string
  videoUrl: string
  materialsUrl?: string
}

export interface Block {
  id: string
  emoji: string
  title: string
  lessons: Lesson[]
}

export const courseData: Block[] = [
  {
    id: "block-1",
    emoji: "🥗",
    title: "Введение в правильное питание",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Что такое здоровое питание",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-1-2",
        title: "Почему питание важно для здоровья",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-1-3",
        title: "Основные принципы питания",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    ],
  },
  {
    id: "block-2",
    emoji: "🍎",
    title: "Основы нутрициологии",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Что такое нутрициология",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-2-2",
        title: "Витамины и минералы",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-2-3",
        title: "Роль воды в организме",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    ],
  },
  {
    id: "block-3",
    emoji: "🥩",
    title: "Белки, жиры и углеводы",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Белки: источники и функции",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-3-2",
        title: "Жиры: польза и вред",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-3-3",
        title: "Углеводы: простые и сложные",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-3-4",
        title: "Баланс БЖУ",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
    ],
  },
  {
    id: "block-4",
    emoji: "🍽️",
    title: "Режим питания и порции",
    lessons: [
      {
        id: "lesson-4-1",
        title: "Сколько раз в день нужно есть",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-4-2",
        title: "Как определить размер порции",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-4-3",
        title: "Интервальное голодание",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
    ],
  },
  {
    id: "block-5",
    emoji: "🧠",
    title: "Питание и энергия тела",
    lessons: [
      {
        id: "lesson-5-1",
        title: "Как еда влияет на энергию",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-5-2",
        title: "Питание для мозга",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-5-3",
        title: "Продукты для бодрости",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
    ],
  },
  {
    id: "block-6",
    emoji: "🛒",
    title: "Продукты и чтение составов",
    lessons: [
      {
        id: "lesson-6-1",
        title: "Как читать состав продуктов",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-6-2",
        title: "Мифы о правильном питании",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-6-3",
        title: "Частые ошибки в питании",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        materialsUrl: "#",
      },
      {
        id: "lesson-6-4",
        title: "Как составить список покупок",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    ],
  },
]
