<script setup lang="ts">
import { useToast } from 'primevue/usetoast'

definePageMeta({ layout: false })

const store = useCatalogStore()
const router = useRouter()
const toast = useToast()
const email = ref('admin@nexus.local')
const password = ref('1234')

const login = () => {
  if (store.login(email.value, password.value)) {
    toast.add({ severity: 'success', summary: 'Доступ открыт', detail: 'Добро пожаловать в Nexus Admin.', life: 2500 })
    router.push('/admin')
  } else {
    toast.add({ severity: 'error', summary: 'Ошибка входа', detail: 'Введите email и пароль от 4 символов.', life: 3000 })
  }
}
</script>

<template>
  <main class="login-screen">
    <form class="glass-card login-card" @submit.prevent="login">
      <span class="eyebrow"><i class="pi pi-lock" />secure gateway</span>
      <h1 class="page-title">Nexus Admin</h1>
      <p class="muted">Имитация авторизации для демонстрации SPA-панели.</p>
      <div class="form-panel" style="padding: 0; grid-template-columns: 1fr;">
        <InputText v-model="email" type="email" placeholder="Email" />
        <InputText v-model="password" type="password" placeholder="Пароль" />
        <button class="neon-btn" type="submit"><i class="pi pi-sign-in" />Войти</button>
      </div>
    </form>
    <Toast />
  </main>
</template>
