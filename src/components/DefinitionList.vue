<script setup lang="ts">
import { useI18n } from 'vue-i18n'

export type DataItem = {
  label: string
  value: string
}

const { t } = useI18n()

const { data } = defineProps<{
  data: DataItem[]
}>()
</script>

<template>
  <dl v-if="data.length > 0" class="list bg-base-100 rounded-box shadow-md">
    <div class="list-row" v-for="(item, key) in data" :key="key">
      <div class="flex flex-col-reverse">
        <dt class="text-xs uppercase font-semibold opacity-60">{{ item.label }}</dt>
        <dd class="text-lg">{{ item.value || t('errors.noData') }}</dd>
      </div>
    </div>
  </dl>
  <p v-else role="status">
    {{ t('errors.noData') }}
  </p>
</template>
