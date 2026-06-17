import { createStore } from 'vuex'

export default defineNuxtPlugin((nuxtApp) => {
  const legacyStore = createStore({
    state: () => ({
      theme: 'dark',
      notifications: [
        'NeoPulse индекс обновлен',
        'Новая подборка RPG добавлена в эфир'
      ]
    }),
    mutations: {
      toggleTheme(state) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark'
      },
      pushNotification(state, message: string) {
        state.notifications.unshift(message)
      }
    }
  })

  nuxtApp.vueApp.use(legacyStore)
  return {
    provide: {
      legacyStore
    }
  }
})
