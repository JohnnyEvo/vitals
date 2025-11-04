<script setup lang="ts" generic="T = string">
import { watch } from 'vue'
import { useTabs, type Tab } from '../composables/useTabs'

export type { Tab }

const props = defineProps<{
  tabs: Tab<T>[]
  modelValue?: T
}>()

const emit = defineEmits<{
  'update:modelValue': [value: T]
}>()

const { activeValue, selectTab, isActive } = useTabs<T>(props.tabs, props.modelValue)

watch(activeValue, value => {
  emit('update:modelValue', value)
})

watch(
  () => props.modelValue,
  value => {
    if (value !== undefined) {
      selectTab(value)
    }
  }
)
</script>

<template>
  <div role="tablist" class="tabs tabs-box my-4">
    <button
      v-for="(tab, key) in tabs"
      :key="key"
      role="tab"
      type="button"
      class="tab"
      :class="{ 'tab-active': isActive(tab.value) }"
      :disabled="tab.disabled"
      @click="selectTab(tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
