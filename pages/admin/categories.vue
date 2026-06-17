<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { CategoryItem } from '~/stores/catalog'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const toast = useToast()
const dialog = ref(false)
const editing = reactive<CategoryItem>({ id: 0, name: '', color: '#00f5ff', items: 0 })

onMounted(() => store.bootFromStorage())

const openNew = () => {
  Object.assign(editing, { id: 0, name: '', color: '#00f5ff', items: 0 })
  dialog.value = true
}
const openEdit = (row: CategoryItem) => {
  Object.assign(editing, row)
  dialog.value = true
}
const save = () => {
  store.upsertCategory({ ...editing })
  toast.add({ severity: 'success', summary: 'Категория сохранена', life: 2200 })
  dialog.value = false
}
const remove = (id: number) => {
  store.removeCategory(id)
  toast.add({ severity: 'warn', summary: 'Категория удалена', life: 2200 })
}
</script>

<template>
  <section class="admin-card">
    <div class="section-head">
      <h2>Категории</h2>
      <button class="neon-btn" @click="openNew"><i class="pi pi-plus" />Добавить</button>
    </div>
    <DataTable :value="store.categories" responsive-layout="scroll">
      <Column field="name" header="Название" sortable />
      <Column field="items" header="Материалов" sortable />
      <Column header="Цвет">
        <template #body="{ data }">
          <span :style="{ background: data.color, display: 'inline-block', width: '44px', height: '18px', borderRadius: '8px' }" />
        </template>
      </Column>
      <Column header="Действия">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text rounded @click="openEdit(data)" />
          <Button icon="pi pi-trash" text rounded severity="danger" @click="remove(data.id)" />
        </template>
      </Column>
    </DataTable>
    <Dialog v-model:visible="dialog" modal header="Категория" :style="{ width: 'min(520px, 95vw)' }">
      <form class="form-panel" @submit.prevent="save">
        <InputText v-model="editing.name" required placeholder="Название" />
        <InputNumber v-model="editing.items" :min="0" placeholder="Количество" />
        <InputText v-model="editing.color" class="full" placeholder="#00f5ff" />
        <button class="neon-btn" type="submit">Сохранить</button>
      </form>
    </Dialog>
  </section>
</template>
