import { defineStore } from 'pinia'
import { seedCategories, seedGames, seedNews, seedUsers } from '~/data/seeds'

export type GameItem = typeof seedGames[number]
export type NewsItem = typeof seedNews[number]
export type CategoryItem = typeof seedCategories[number]
export type UserItem = typeof seedUsers[number]

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    games: clone(seedGames) as GameItem[],
    news: clone(seedNews) as NewsItem[],
    categories: clone(seedCategories) as CategoryItem[],
    users: clone(seedUsers) as UserItem[],
    loading: false,
    error: '',
    search: '',
    genre: 'All',
    adminAuthed: false
  }),
  getters: {
    featuredGames: (state) => state.games.slice(0, 3),
    latestNews: (state) => state.news.slice(0, 3),
    filteredGames: (state) => {
      const query = state.search.toLowerCase()
      return state.games.filter((game) => {
        const matchesQuery = [game.title, game.genre, game.platform].join(' ').toLowerCase().includes(query)
        const matchesGenre = state.genre === 'All' || game.genre === state.genre
        return matchesQuery && matchesGenre
      })
    },
    genres: (state) => ['All', ...Array.from(new Set(state.games.map((game) => game.genre)))],
    metrics: (state) => ({
      games: state.games.length,
      news: state.news.length,
      categories: state.categories.length,
      users: state.users.filter((user) => user.active).length
    })
  },
  actions: {
    bootFromStorage() {
      if (!import.meta.client) return
      const saved = localStorage.getItem('nexus-admin-data')
      const authed = localStorage.getItem('nexus-admin-authed')
      if (saved) {
        const parsed = JSON.parse(saved)
        this.games = parsed.games || this.games
        this.news = parsed.news || this.news
        this.categories = parsed.categories || this.categories
        this.users = parsed.users || this.users
      }
      this.adminAuthed = authed === 'true'
    },
    persist() {
      if (!import.meta.client) return
      localStorage.setItem('nexus-admin-data', JSON.stringify({
        games: this.games,
        news: this.news,
        categories: this.categories,
        users: this.users
      }))
      localStorage.setItem('nexus-admin-authed', String(this.adminAuthed))
    },
    async loadRemoteData() {
      this.loading = true
      this.error = ''
      const config = useRuntimeConfig()
      try {
        const [gamesResponse, newsResponse] = await Promise.allSettled([
          $fetch<any>('https://api.rawg.io/api/games', {
            query: {
              key: config.public.rawgApiKey,
              page_size: 6,
              ordering: '-rating'
            }
          }),
          $fetch<any>('https://gnews.io/api/v4/search', {
            query: {
              token: config.public.newsApiKey,
              q: 'gaming OR games OR esports',
              lang: 'en',
              max: 6
            }
          })
        ])

        if (gamesResponse.status === 'fulfilled' && Array.isArray(gamesResponse.value.results)) {
          this.games = gamesResponse.value.results.slice(0, 6).map((item: any, index: number) => ({
            id: item.id || Date.now() + index,
            title: item.name || 'Unknown Game',
            genre: item.genres?.[0]?.name || 'Adventure',
            platform: item.platforms?.slice(0, 2).map((row: any) => row.platform.name).join(', ') || 'PC',
            rating: item.rating || 4.2,
            status: index < 2 ? 'Featured' : 'Trending',
            cover: item.background_image || seedGames[index % seedGames.length].cover,
            description: `Рейтинг ${item.rating || 4.2}. Метакритик ${item.metacritic || 'N/A'}. Игра из живого RAWG-каталога.`
          }))
        }

        if (newsResponse.status === 'fulfilled' && Array.isArray(newsResponse.value.articles)) {
          this.news = newsResponse.value.articles.slice(0, 6).map((item: any, index: number) => ({
            id: Date.now() + index,
            title: item.title,
            category: 'Gaming',
            author: item.source?.name || 'GNews',
            date: item.publishedAt?.slice(0, 10) || new Date().toISOString().slice(0, 10),
            status: 'Published',
            image: item.image || seedNews[index % seedNews.length].image,
            excerpt: item.description || item.content || 'Свежая игровая новость из внешнего API.'
          }))
        }

        this.persist()
      } catch (error) {
        this.error = 'Не удалось загрузить внешние API. Показаны локальные данные.'
      } finally {
        this.loading = false
      }
    },
    login(email: string, password: string) {
      this.adminAuthed = email.length > 3 && password.length >= 4
      this.persist()
      return this.adminAuthed
    },
    logout() {
      this.adminAuthed = false
      this.persist()
    },
    upsertGame(payload: GameItem) {
      const index = this.games.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.games[index] = payload
      else this.games.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeGame(id: number) {
      this.games = this.games.filter((item) => item.id !== id)
      this.persist()
    },
    upsertNews(payload: NewsItem) {
      const index = this.news.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.news[index] = payload
      else this.news.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeNews(id: number) {
      this.news = this.news.filter((item) => item.id !== id)
      this.persist()
    },
    upsertCategory(payload: CategoryItem) {
      const index = this.categories.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.categories[index] = payload
      else this.categories.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeCategory(id: number) {
      this.categories = this.categories.filter((item) => item.id !== id)
      this.persist()
    },
    upsertUser(payload: UserItem) {
      const index = this.users.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.users[index] = payload
      else this.users.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeUser(id: number) {
      this.users = this.users.filter((item) => item.id !== id)
      this.persist()
    }
  }
})
