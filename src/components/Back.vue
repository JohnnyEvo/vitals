<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>

<template>
  <button @click="goBack" class="btn btn-ghost btn-square" :title="t('back')">
    <svg
      class="h-6 w-6 fill-current md:h-8 md:w-8 rtl:rotate-180"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
    >
      <path d="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"></path>
    </svg>
  </button>
</template>
