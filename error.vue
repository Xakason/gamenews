<script setup lang="ts">
defineProps<{ error: { statusCode?: number, message?: string } }>()
</script>

<template>
  <main class="error-page">
    <div class="glass-card login-card">
      <span class="eyebrow"><i class="pi pi-exclamation-triangle" />Ошибка {{ error.statusCode || 500 }}</span>
      <h1 class="title gradient-text">Signal Lost</h1>
      <p class="lead">Маршрут потерялся в неоновом шуме. Вернитесь на главную или в админ-панель.</p>
      <div class="hero-actions">
        <NuxtLink class="neon-btn" to="/"><i class="pi pi-home" />На главную</NuxtLink>
        <NuxtLink class="neon-btn ghost-btn" to="/admin"><i class="pi pi-lock" />В админку</NuxtLink>
      </div>
    </div>
  </main>
</template>
