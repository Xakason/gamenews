import type { Store } from 'vuex'

declare module '#app' {
  interface NuxtApp {
    $legacyStore: Store<{
      theme: string
      notifications: string[]
    }>
  }
}

export {}
