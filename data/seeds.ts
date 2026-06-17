export const seedGames = [
  {
    id: 1,
    title: 'Cyber Rift 2099',
    genre: 'Action RPG',
    platform: 'PC, PS5',
    rating: 4.8,
    status: 'Featured',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    description: 'Неоновая RPG о хакерах, корпорациях и гонках по виртуальному городу.'
  },
  {
    id: 2,
    title: 'Neon Drift Arena',
    genre: 'Racing',
    platform: 'PC, Xbox',
    rating: 4.6,
    status: 'Trending',
    cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    description: 'Аркадные заезды с синтвейв-трассами, рейтингом пилотов и ночными турнирами.'
  },
  {
    id: 3,
    title: 'Pulse Protocol',
    genre: 'Strategy',
    platform: 'PC',
    rating: 4.4,
    status: 'New',
    cover: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80',
    description: 'Тактическая стратегия про управление подпольной сетью игровых клубов будущего.'
  },
  {
    id: 4,
    title: 'Ghostware Tactics',
    genre: 'Tactical',
    platform: 'Switch, PC',
    rating: 4.7,
    status: 'Featured',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    description: 'Пошаговые операции в цифровом городе, где каждый ход меняет карту угроз.'
  }
]

export const seedNews = [
  {
    id: 101,
    title: 'Летний фестиваль демоверсий стартовал с рекордным числом инди-игр',
    category: 'Индустрия',
    author: 'Nexus Desk',
    date: '2026-06-15',
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Разработчики показывают ранние билды, а игроки голосуют за самые заметные проекты сезона.'
  },
  {
    id: 102,
    title: 'Киберпанк-шутер получил крупное обновление баланса',
    category: 'Патчи',
    author: 'Mira Byte',
    date: '2026-06-12',
    status: 'Draft',
    image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Команда пересобрала систему оружия, добавила режим наблюдателя и новые визуальные эффекты.'
  },
  {
    id: 103,
    title: 'Аналитики назвали самые ожидаемые RPG второго полугодия',
    category: 'Аналитика',
    author: 'Alex Neon',
    date: '2026-06-09',
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'В подборку вошли проекты с открытым миром, глубокими диалогами и экспериментальной боевой системой.'
  }
]

export const seedCategories = [
  { id: 1, name: 'Action', color: '#00f5ff', items: 34 },
  { id: 2, name: 'RPG', color: '#ff2bd6', items: 27 },
  { id: 3, name: 'Strategy', color: '#b6ff3b', items: 18 },
  { id: 4, name: 'Indie', color: '#ffb000', items: 42 }
]

export const seedUsers = [
  { id: 1, name: 'Bobur Admin', role: 'Editor', email: 'admin@nexus.local', active: true },
  { id: 2, name: 'Mira Byte', role: 'Author', email: 'mira@nexus.local', active: true },
  { id: 3, name: 'Alex Neon', role: 'Analyst', email: 'alex@nexus.local', active: false }
]
