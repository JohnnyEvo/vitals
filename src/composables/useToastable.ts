import { useTimeoutFn } from '@vueuse/core'
import { ref } from 'vue'

const TOAST_DURATION = 5000

type ToastType = 'info' | 'success' | 'warning' | 'error'

export type Toast = {
  id: number
  message: string
  type: ToastType
}

const toasts = ref<Toast[]>([])
let nextId = 0

export const useToastable = () => {
  const show = (message: string, type: ToastType = 'info') => {
    const id = nextId++
    const toast: Toast = { id, message, type }

    toasts.value.push(toast)

    useTimeoutFn(() => {
      remove(id)
    }, TOAST_DURATION)
  }

  const remove = (id: number) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  const reset = () => {
    toasts.value = []
    nextId = 0
  }

  return { show, remove, toasts, reset }
}
