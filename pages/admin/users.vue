<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { UserItem } from '~/stores/catalog'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const toast = useToast()
const dialog = ref(false)
const editing = reactive<UserItem>({ id: 0, name: '', role: 'Author', email: '', active: true })

onMounted(() => store.bootFromStorage())

const openNew = () => {
  Object.assign(editing, { id: 0, name: '', role: 'Author', email: '', active: true })
  dialog.value = true
}
const openEdit = (row: UserItem) => {
  Object.assign(editing, row)
  dialog.value = true
}
const save = () => {
  store.upsertUser({ ...editing })
  toast.add({ severity: 'success', summary: 'Пользователь сохранен', life: 2200 })
  dialog.value = false
}
const remove = (id: number) => {
  store.removeUser(id)
  toast.add({ severity: 'warn', summary: 'Пользователь удален', life: 2200 })
}
</script>

<template>
  <section class="admin-card">
    <div class="section-head">
      <h2>Пользователи</h2>
      <button class="neon-btn" @click="openNew"><i class="pi pi-user-plus" />Добавить</button>
    </div>
    <DataTable :value="store.users" responsive-layout="scroll">
      <Column field="name" header="Имя" sortable />
      <Column field="role" header="Роль" sortable />
      <Column field="email" header="Email" />
      <Column header="Статус">
        <template #body="{ data }">
          <Badge :value="data.active ? 'active' : 'paused'" :severity="data.active ? 'success' : 'warn'" />
        </template>
      </Column>
      <Column header="Действия">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text rounded @click="openEdit(data)" />
          <Button icon="pi pi-trash" text rounded severity="danger" @click="remove(data.id)" />
        </template>
      </Column>
    </DataTable>
    <Dialog v-model:visible="dialog" modal header="Пользователь" :style="{ width: 'min(520px, 95vw)' }">
      <form class="form-panel" @submit.prevent="save">
        <InputText v-model="editing.name" required placeholder="Имя" />
        <InputText v-model="editing.role" required placeholder="Роль" />
        <InputText v-model="editing.email" required type="email" placeholder="Email" />
        <label style="display: flex; align-items: center; gap: 10px;">
          <Checkbox v-model="editing.active" binary />
          Активен
        </label>
        <button class="neon-btn" type="submit">Сохранить</button>
      </form>
    </Dialog>
  </section>
</template>
