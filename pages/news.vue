<script setup lang="ts">
const store = useCatalogStore()
const query = ref('')

const posts = computed(() => {
  const value = query.value.toLowerCase()
  return store.news.filter((post) => [post.title, post.category, post.excerpt].join(' ').toLowerCase().includes(value))
})

onMounted(() => {
  store.bootFromStorage()
  store.loadRemoteData()
})
</script>

<template>
  <main class="shell">
    <section class="page-hero">
      <span class="eyebrow"><i class="pi pi-bolt" />новостная лента</span>
      <h1 class="page-title">Nexus Wire</h1>
      <p class="lead">Новости, патчи, аналитика и заметки индустрии в одном потоке.</p>
    </section>

    <div class="filters">
      <InputText v-model="query" placeholder="Найти новость" />
      <button class="neon-btn" @click="store.loadRemoteData"><i class="pi pi-refresh" />Синхронизация</button>
    </div>

    <div v-if="store.loading" class="grid">
      <Skeleton v-for="item in 6" :key="item" height="300px" border-radius="8px" />
    </div>
    <div v-else-if="!posts.length" class="empty-state">
      <h3>Лента пуста</h3>
      <p>Нет материалов под этот запрос.</p>
    </div>
    <div v-else class="grid">
      <article v-for="post in posts" :key="post.id" class="news-card">
        <img :src="post.image" :alt="post.title">
        <div class="card-body">
          <span class="tag">{{ post.category }}</span>
          <h3>{{ post.title }}</h3>
          <p class="muted">{{ post.author }} / {{ post.date }}</p>
          <p>{{ post.excerpt }}</p>
        </div>
      </article>
    </div>
  </main>
</template>
