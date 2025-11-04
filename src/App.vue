<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'
import Navigation from './components/Navigation.vue'
import Toast from './components/Toast.vue'

const { t } = useI18n()
</script>

<template>
  <main>
    <Navigation />
    <section class="p-6">
      <RouterView />
    </section>
    <Toast />
  </main>
  <footer class="p-4 text-center text-gray-500">© 2025 {{ t('app.title') }}</footer>
</template>
