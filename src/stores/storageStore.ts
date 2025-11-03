import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

export interface StorageData {
  patients?: unknown
  [key: string]: unknown
}

export const useStorageStore = defineStore('storage', () => {
  const data = useLocalStorage<StorageData>('vitals-data', {})

  const setData = <T>(key: string, value: T): void => {
    data.value[key] = value
  }

  const getData = <T>(key: string): T | undefined => {
    return data.value[key] as T | undefined
  }

  const clearData = (key: string): void => {
    delete data.value[key]
  }

  const clearAllData = (): void => {
    data.value = {}
  }

  return { setData, getData, clearData, clearAllData }
})
