<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const { id, title } = defineProps<{
  id: string
  title: string
}>()

// eslint-disable-next-line no-undef
const dialogRef = useTemplateRef<HTMLDialogElement>('dialogRef')

defineExpose({
  showModal: () => dialogRef.value?.showModal(),
  close: () => dialogRef.value?.close(),
})
</script>

<template>
  <dialog :id="id" ref="dialogRef" class="modal">
    <div class="modal-box">
      <form method="dialog">
        <button
          class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          :aria-label="t('dialog.close')"
        >
          ✕
        </button>
      </form>
      <h3 class="text-lg font-bold mb-4">{{ title }}</h3>
      <slot />
    </div>
  </dialog>
</template>
