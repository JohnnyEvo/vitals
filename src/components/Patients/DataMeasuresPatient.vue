<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const { patientId } = defineProps<{
  patientId: number
}>()
</script>

<template>
  <div>
    <h2>{{ t('patients.show.tabs.measures') }}</h2>
  </div>
</template>
