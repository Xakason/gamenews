<script setup lang="ts">
import { useToast } from 'primevue/usetoast'

const toast = useToast()
const form = reactive({ name: '', email: '', message: '' })

const send = () => {
  toast.add({ severity: 'success', summary: 'Заявка отправлена', detail: 'Редакция Nexus свяжется с вами.', life: 3000 })
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<template>
  <main class="shell">
    <section class="page-hero">
      <span class="eyebrow"><i class="pi pi-send" />обратная связь</span>
      <h1 class="page-title">Подключиться к Nexus</h1>
      <p class="lead">Оставьте запрос на партнерство, рекламу, обзор игры или доступ к редакционной панели.</p>
    </section>
    <form class="glass-card form-panel" @submit.prevent="send">
      <InputText v-model="form.name" required placeholder="Ваше имя" />
      <InputText v-model="form.email" required type="email" placeholder="Email" />
      <Textarea v-model="form.message" required class="full" rows="6" placeholder="Сообщение" />
      <button class="neon-btn" type="submit"><i class="pi pi-check" />Отправить</button>
    </form>
  </main>
</template>
