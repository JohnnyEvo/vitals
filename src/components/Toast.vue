<script setup lang="ts">
import { computed } from 'vue'
import { useToastable, type Toast } from '../composables/useToastable'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const { toasts, show, remove } = useToastable()

const getAlertClass = (type: Toast['type']) => {
  return {
    'alert-info': type === 'info',
    'alert-success': type === 'success',
    'alert-warning': type === 'warning',
    'alert-error': type === 'error',
  }
}

const getAriaLive = (type: Toast['type']) => {
  return type === 'error' ? 'assertive' : 'polite'
}
</script>

<template>
  <div class="toast toast-top toast-center" :aria-label="t('notifications.title')">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      role="alert"
      :aria-live="getAriaLive(toast.type)"
      aria-atomic="true"
      class="alert"
      :class="getAlertClass(toast.type)"
      :data-testid="`toast-${toast.type}`"
    >
      <span>{{ toast.message }}</span>
      <button
        type="button"
        class="btn btn-sm btn-circle btn-ghost"
        :aria-label="t('notifications.close')"
        @click="remove(toast.id)"
      >
        ✕
      </button>
    </div>
  </div>
</template>
