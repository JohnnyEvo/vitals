import { useStorageStore } from '../../src/stores/storageStore'
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

describe('StorageStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should set data', () => {
    const store = useStorageStore()
    store.setData('test', 'test')
    expect(store.getData('test')).toBe('test')
  })

  it('should get data', () => {
    const store = useStorageStore()
    store.setData('test', 'test')
    expect(store.getData('test')).toBe('test')
  })

  it('should return undefined for non-existent data', () => {
    const store = useStorageStore()
    expect(store.getData('nonexistent')).toBeUndefined()
  })

  it('should clear specific data', () => {
    const store = useStorageStore()
    store.setData('key1', 'value1')
    store.setData('key2', 'value2')

    store.clearData('key1')

    expect(store.getData('key1')).toBeUndefined()
    expect(store.getData('key2')).toBe('value2')
  })

  it('should clear all data', () => {
    const store = useStorageStore()
    store.setData('key1', 'value1')
    store.setData('key2', 'value2')
    store.setData('key3', 'value3')

    store.clearAllData()

    expect(store.getData('key1')).toBeUndefined()
    expect(store.getData('key2')).toBeUndefined()
    expect(store.getData('key3')).toBeUndefined()
  })

  it('should handle typed data correctly', () => {
    const store = useStorageStore()

    interface TestData {
      name: string
      age: number
    }

    const testData: TestData = { name: 'John', age: 30 }
    store.setData<TestData>('user', testData)

    const retrieved = store.getData<TestData>('user')
    expect(retrieved).toEqual(testData)
  })
})
