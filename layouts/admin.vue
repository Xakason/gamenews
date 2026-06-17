<script setup lang="ts">
const store = useCatalogStore()
const router = useRouter()

onMounted(() => {
  store.bootFromStorage()
  if (!store.adminAuthed) router.push('/admin/login')
})

const logout = () => {
  store.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <NuxtLink class="brand" to="/">
        <span class="brand-mark"><i class="pi pi-sliders-h" /></span>
        <span>Nexus Admin</span>
      </NuxtLink>
      <nav class="admin-nav">
        <NuxtLink to="/admin"><i class="pi pi-chart-line" />Панель</NuxtLink>
        <NuxtLink to="/admin/games"><i class="pi pi-desktop" />Игры</NuxtLink>
        <NuxtLink to="/admin/news"><i class="pi pi-megaphone" />Новости</NuxtLink>
        <NuxtLink to="/admin/categories"><i class="pi pi-tags" />Категории</NuxtLink>
        <NuxtLink to="/admin/users"><i class="pi pi-users" />Пользователи</NuxtLink>
        <NuxtLink to="/admin/settings"><i class="pi pi-cog" />Настройки</NuxtLink>
      </nav>
    </aside>
    <main class="admin-main">
      <div class="admin-top">
        <div>
          <span class="eyebrow"><i class="pi pi-shield" />SPA control room</span>
          <h1 class="page-title">Командный центр</h1>
        </div>
        <button class="neon-btn ghost-btn" @click="logout"><i class="pi pi-sign-out" />Выйти</button>
      </div>
      <slot />
    </main>
  </div>
</template>
