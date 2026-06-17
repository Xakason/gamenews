<script setup lang="ts">
const store = useCatalogStore()

onMounted(async () => {
  store.bootFromStorage()
  if (!store.games.length || store.games.length === 4) await store.loadRemoteData()
})
</script>

<template>
  <main>
    <section class="shell hero">
      <div>
        <span class="eyebrow"><i class="pi pi-sparkles" />live gaming intelligence</span>
        <h1 class="title">GameNews <span class="gradient-text">Nexus</span></h1>
        <p class="lead">
          Киберпанк-каталог игр и новостей: рейтинги, подборки, свежие игровые события и редакционная админ-панель в одном цифровом продукте.
        </p>
        <div class="hero-actions">
          <NuxtLink class="neon-btn" to="/catalog"><i class="pi pi-search" />Открыть каталог</NuxtLink>
          <NuxtLink class="neon-btn ghost-btn" to="/news"><i class="pi pi-bolt" />Читать новости</NuxtLink>
        </div>
        <div class="stats">
          <div class="stat"><strong>{{ store.metrics.games }}</strong><span>игр</span></div>
          <div class="stat"><strong>{{ store.metrics.news }}</strong><span>новостей</span></div>
          <div class="stat"><strong>{{ store.metrics.categories }}</strong><span>жанра</span></div>
          <div class="stat"><strong>24/7</strong><span>обновления</span></div>
        </div>
      </div>
      <article class="hero-card">
        <img :src="store.featuredGames[0]?.cover" alt="Featured cyberpunk game">
        <div class="hero-card-info">
          <span class="tag">NeoPulse Pick</span>
          <h3>{{ store.featuredGames[0]?.title }}</h3>
          <p class="muted">{{ store.featuredGames[0]?.description }}</p>
        </div>
      </article>
    </section>

    <section class="section">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="eyebrow"><i class="pi pi-star" />подборка</span>
            <h2>Горячие игры</h2>
          </div>
          <NuxtLink class="neon-btn ghost-btn" to="/catalog">Все игры</NuxtLink>
        </div>
        <div v-if="store.loading" class="grid">
          <Skeleton v-for="item in 3" :key="item" height="340px" border-radius="8px" />
        </div>
        <div v-else class="grid">
          <article v-for="game in store.featuredGames" :key="game.id" class="content-card">
            <img :src="game.cover" :alt="game.title">
            <div class="card-body">
              <span class="tag">{{ game.genre }}</span>
              <h3>{{ game.title }}</h3>
              <p class="muted">{{ game.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="eyebrow"><i class="pi pi-megaphone" />nexus wire</span>
            <h2>Свежие новости</h2>
          </div>
          <NuxtLink class="neon-btn ghost-btn" to="/news">Все новости</NuxtLink>
        </div>
        <div class="grid">
          <article v-for="post in store.latestNews" :key="post.id" class="news-card">
            <img :src="post.image" :alt="post.title">
            <div class="card-body">
              <span class="tag">{{ post.category }}</span>
              <h3>{{ post.title }}</h3>
              <p class="muted">{{ post.excerpt }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
