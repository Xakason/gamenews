<template>
  <div>
    <div class="scanline" />
    <header class="nav">
      <div class="shell nav-inner">
        <NuxtLink class="brand" to="/">
          <span class="brand-mark"><i class="pi pi-bolt" /></span>
          <span>GameNews Nexus</span>
        </NuxtLink>
        <nav class="nav-links">
          <NuxtLink class="nav-link" to="/">Главная</NuxtLink>
          <NuxtLink class="nav-link" to="/catalog">Каталог</NuxtLink>
          <NuxtLink class="nav-link" to="/news">Новости</NuxtLink>
          <NuxtLink class="nav-link" to="/about">Сервис</NuxtLink>
          <NuxtLink class="nav-link" to="/contact">Контакты</NuxtLink>
          <NuxtLink class="neon-btn" to="/admin"><i class="pi pi-lock" />Админка</NuxtLink>
        </nav>
      </div>
    </header>
    <slot />
    <footer class="footer">
      <div class="shell">
        GameNews Nexus / киберпанк-каталог игр и игровых новостей. NuxtJS, Pinia, Vuex, PrimeVue.
      </div>
    </footer>
  </div>
</template>
