<script setup lang="ts">
const store = useCatalogStore()

onMounted(() => {
  store.bootFromStorage()
  store.loadRemoteData()
})
</script>

<template>
  <main class="shell">
    <section class="page-hero">
      <span class="eyebrow"><i class="pi pi-desktop" />каталог игр</span>
      <h1 class="page-title">Игры в неоновом индексе</h1>
      <p class="lead">Realtime-поиск, жанровые фильтры и карточки с рейтингом для быстрого выбора проекта.</p>
      <p v-if="store.error" class="muted">{{ store.error }}</p>
    </section>

    <div class="filters">
      <InputText v-model="store.search" placeholder="Поиск по названию, жанру или платформе" />
      <Select v-model="store.genre" :options="store.genres" placeholder="Жанр" />
      <button class="neon-btn" @click="store.loadRemoteData"><i class="pi pi-refresh" />Обновить API</button>
    </div>

    <div v-if="store.loading" class="grid">
      <Skeleton v-for="item in 6" :key="item" height="340px" border-radius="8px" />
    </div>
    <div v-else-if="!store.filteredGames.length" class="empty-state">
      <i class="pi pi-search" />
      <h3>Ничего не найдено</h3>
      <p>Попробуйте изменить запрос или жанровый фильтр.</p>
    </div>
    <div v-else class="grid">
      <article v-for="game in store.filteredGames" :key="game.id" class="content-card">
        <img :src="game.cover" :alt="game.title">
        <div class="card-body">
          <span class="tag">{{ game.status }}</span>
          <h3>{{ game.title }}</h3>
          <p class="muted">{{ game.genre }} / {{ game.platform }}</p>
          <p>{{ game.description }}</p>
          <Badge :value="game.rating" severity="info" />
        </div>
      </article>
    </div>
  </main>
</template>
