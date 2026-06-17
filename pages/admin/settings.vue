<script setup lang="ts">
import { useToast } from 'primevue/usetoast'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const { $legacyStore } = useNuxtApp()
const toast = useToast()
const apiMode = ref('RAWG + GNews')
const modes = ['RAWG + GNews', 'Локальные данные', 'Редакционный режим']

onMounted(() => store.bootFromStorage())

const sync = async () => {
  await store.loadRemoteData()
  $legacyStore.commit('pushNotification', 'Ручная синхронизация выполнена')
  toast.add({ severity: 'info', summary: 'Синхронизация завершена', detail: apiMode.value, life: 2400 })
}
</script>

<template>
  <section class="grid">
    <article class="admin-card">
      <h2>Настройки API</h2>
      <p class="muted">Ключи уже подключены через runtime config. Их можно заменить в .env.</p>
      <Select v-model="apiMode" :options="modes" style="width: 100%; margin: 12px 0;" />
      <button class="neon-btn" @click="sync"><i class="pi pi-cloud-download" />Синхронизировать</button>
    </article>
    <article class="admin-card">
      <h2>Тема и UI</h2>
      <p class="muted">Vuex хранит служебные UI-события и переключатель темы для демонстрации второго state manager.</p>
      <button class="neon-btn ghost-btn" @click="$legacyStore.commit('toggleTheme')">
        <i class="pi pi-moon" />Тема: {{ $legacyStore.state.theme }}
      </button>
    </article>
    <article class="admin-card">
      <h2>Состояние</h2>
      <p class="muted">Изменения CRUD сохраняются в localStorage. Это удобно для демонстрации без backend.</p>
      <button class="neon-btn ghost-btn" @click="store.persist"><i class="pi pi-save" />Сохранить снимок</button>
    </article>
  </section>
</template>
