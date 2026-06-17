<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { GameItem } from '~/stores/catalog'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const toast = useToast()
const dialog = ref(false)
const editing = reactive<GameItem>({ id: 0, title: '', genre: '', platform: '', rating: 4, status: 'New', cover: '', description: '' })

onMounted(() => store.bootFromStorage())

const openNew = () => {
  Object.assign(editing, { id: 0, title: '', genre: '', platform: '', rating: 4, status: 'New', cover: '', description: '' })
  dialog.value = true
}
const openEdit = (row: GameItem) => {
  Object.assign(editing, row)
  dialog.value = true
}
const save = () => {
  store.upsertGame({ ...editing })
  toast.add({ severity: 'success', summary: 'Игра сохранена', life: 2200 })
  dialog.value = false
}
const remove = (id: number) => {
  store.removeGame(id)
  toast.add({ severity: 'warn', summary: 'Игра удалена', life: 2200 })
}
</script>

<template>
  <section class="admin-card">
    <div class="section-head">
      <h2>Игры</h2>
      <button class="neon-btn" @click="openNew"><i class="pi pi-plus" />Добавить</button>
    </div>
    <DataTable :value="store.games" paginator :rows="6" responsive-layout="scroll">
      <Column field="title" header="Название" sortable />
      <Column field="genre" header="Жанр" sortable />
      <Column field="platform" header="Платформа" />
      <Column field="rating" header="Рейтинг" sortable />
      <Column header="Действия">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text rounded @click="openEdit(data)" />
          <Button icon="pi pi-trash" text rounded severity="danger" @click="remove(data.id)" />
        </template>
      </Column>
    </DataTable>
    <Dialog v-model:visible="dialog" modal header="Карточка игры" :style="{ width: 'min(620px, 95vw)' }">
      <form class="form-panel" @submit.prevent="save">
        <InputText v-model="editing.title" required placeholder="Название" />
        <InputText v-model="editing.genre" required placeholder="Жанр" />
        <InputText v-model="editing.platform" required placeholder="Платформа" />
        <InputNumber v-model="editing.rating" :min="1" :max="5" :step="0.1" placeholder="Рейтинг" />
        <InputText v-model="editing.status" placeholder="Статус" />
        <InputText v-model="editing.cover" placeholder="URL обложки" />
        <Textarea v-model="editing.description" class="full" rows="4" placeholder="Описание" />
        <button class="neon-btn" type="submit">Сохранить</button>
      </form>
    </Dialog>
  </section>
</template>
