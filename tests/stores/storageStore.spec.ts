import { useStorageStore } from '../../src/stores/storageStore'
import { describe, it, expect } from 'vitest'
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
})
