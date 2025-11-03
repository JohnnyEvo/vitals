import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

export const useStorageStore = defineStore('storage', () => {
  const data = useLocalStorage<Record<string, any>>('vitals-data', {})

  const setData = (key: string, value: any) => {
    data.value[key] = value
  }

  const getData = (key: string) => {
    return data.value[key]
  }

  return { setData, getData }
})
