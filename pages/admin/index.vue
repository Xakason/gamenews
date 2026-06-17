<script setup lang="ts">
definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const { $legacyStore } = useNuxtApp()

onMounted(() => store.bootFromStorage())

const chartData = computed(() => ({
  labels: store.categories.map((item) => item.name),
  datasets: [{
    label: 'Контент',
    data: store.categories.map((item) => item.items),
    backgroundColor: store.categories.map((item) => item.color)
  }]
}))

const chartOptions = {
  plugins: { legend: { labels: { color: '#eef7ff' } } },
  scales: {
    x: { ticks: { color: '#98a9c7' }, grid: { color: 'rgba(120,238,255,.12)' } },
    y: { ticks: { color: '#98a9c7' }, grid: { color: 'rgba(120,238,255,.12)' } }
  }
}
</script>

<template>
  <section>
    <div class="admin-grid">
      <article class="admin-card"><span class="muted">Игры</span><h2>{{ store.metrics.games }}</h2></article>
      <article class="admin-card"><span class="muted">Новости</span><h2>{{ store.metrics.news }}</h2></article>
      <article class="admin-card"><span class="muted">Категории</span><h2>{{ store.metrics.categories }}</h2></article>
      <article class="admin-card"><span class="muted">Активные</span><h2>{{ store.metrics.users }}</h2></article>
    </div>
    <div class="grid" style="margin-top: 18px;">
      <article class="admin-card" style="grid-column: span 2;">
        <h3>Контент по категориям</h3>
        <Chart type="bar" :data="chartData" :options="chartOptions" style="height: 320px;" />
      </article>
      <article class="admin-card">
        <h3>Vuex уведомления</h3>
        <p v-for="note in $legacyStore.state.notifications" :key="note" class="muted">{{ note }}</p>
      </article>
    </div>
  </section>
</template>
