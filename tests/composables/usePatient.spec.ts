import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { setActivePinia, createPinia } from 'pinia'
import usePatient from '../../src/composables/usePatient'
import type { Patient } from '../../src/procedures/Patients/patients'

vi.mock('../../src/procedures/Patients/patients', () => ({
  getPatient: vi.fn(),
}))

vi.mock('../../src/composables/useToastable', () => ({
  useToastable: vi.fn(() => ({
    show: vi.fn(),
  })),
}))

vi.mock('vue-i18n', () => ({
  useI18n: vi.fn(() => ({
    t: vi.fn((key: string) => key),
  })),
}))

import { getPatient } from '../../src/procedures/Patients/patients'
import { useToastable } from '../../src/composables/useToastable'
import { useI18n } from 'vue-i18n'

describe('usePatient', () => {
  const mockPatient: Patient = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '1990-01-01',
    gender: 'M',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    address: '123 Main St',
    bloodType: 'O+',
    allergies: ['peanuts'],
    medicalHistory: 'None',
    doctor: 'Dr. Smith',
    lastVisit: '2024-01-01',
    createdAt: '2023-01-01',
  }

  let mockShowToast: ReturnType<typeof vi.fn>
  let mockT: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    localStorage.clear()

    setActivePinia(createPinia())

    vi.clearAllMocks()

    mockShowToast = vi.fn()
    mockT = vi.fn((key: string) => key)
    ;(useToastable as any).mockReturnValue({
      show: mockShowToast,
    })
    ;(useI18n as any).mockReturnValue({
      t: mockT,
    })
    ;(getPatient as any).mockResolvedValue(mockPatient)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('get', () => {
    it('should return patient from cache if available', async () => {
      const { get } = usePatient()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      storageStore.setData('patient', mockPatient)

      const patient = await get({ patientId: 1 })

      expect(patient).toEqual(mockPatient)
      expect(getPatient).not.toHaveBeenCalled()
    })

    it('should load patient if not in cache', async () => {
      const { get, loading } = usePatient()

      expect(loading.value).toBe(false)

      const patient = await get({ patientId: 1 })

      expect(patient).toEqual(mockPatient)
      expect(getPatient).toHaveBeenCalledTimes(1)
      expect(getPatient).toHaveBeenCalledWith(1)
      expect(loading.value).toBe(false)
    })

    it('should update storage store after loading', async () => {
      const { get } = usePatient()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await get({ patientId: 1 })

      expect(storageStore.getData('patient')).toEqual(mockPatient)
    })

    it('should call load with correct patientId', async () => {
      const { get } = usePatient()

      await get({ patientId: 42 })

      expect(getPatient).toHaveBeenCalledWith(42)
    })
  })

  describe('load', () => {
    it('should load patient successfully', async () => {
      const { load, loading } = usePatient()

      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })

      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
      expect(getPatient).toHaveBeenCalledTimes(1)
      expect(getPatient).toHaveBeenCalledWith(1)
    })

    it('should update storage store after loading', async () => {
      const { load } = usePatient()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      await load({ patientId: 1 })

      expect(storageStore.getData('patient')).toEqual(mockPatient)
    })

    it('should handle loading errors and show toast', async () => {
      const { load, loading } = usePatient()
      const errorMessage = 'Network error'

      ;(getPatient as any).mockRejectedValueOnce(new Error(errorMessage))

      await load({ patientId: 1 })
      await nextTick()

      expect(loading.value).toBe(false)
      expect(mockShowToast).toHaveBeenCalledWith('errors.loadingPatient', 'error')
      expect(mockT).toHaveBeenCalledWith('errors.loadingPatient')
    })

    it('should set loading to false even if an error occurs', async () => {
      const { load, loading } = usePatient()

      ;(getPatient as any).mockRejectedValueOnce(new Error('Error'))

      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })
      expect(loading.value).toBe(true)

      await loadPromise
      await nextTick()

      expect(loading.value).toBe(false)
    })

    it('should load patient with different patientId', async () => {
      const anotherMockPatient: Patient = {
        ...mockPatient,
        id: 99,
        firstName: 'Jane',
        lastName: 'Smith',
      }

      ;(getPatient as any).mockResolvedValueOnce(anotherMockPatient)

      const { load } = usePatient()
      await load({ patientId: 99 })

      expect(getPatient).toHaveBeenCalledWith(99)
    })
  })

  describe('loading state', () => {
    it('should maintain loading state correctly during multiple operations', async () => {
      const { load, loading } = usePatient()

      expect(loading.value).toBe(false)

      await load({ patientId: 1 })
      expect(loading.value).toBe(false)

      const loadPromise = load({ patientId: 1 })
      expect(loading.value).toBe(true)
      await loadPromise
      expect(loading.value).toBe(false)
    })
  })

  describe('integration', () => {
    it('should work correctly with storageStore, procedure, and toastable', async () => {
      const { get, load } = usePatient()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const firstResult = await get({ patientId: 1 })
      expect(firstResult).toEqual(mockPatient)
      expect(getPatient).toHaveBeenCalledTimes(1)

      const secondResult = await get({ patientId: 1 })
      expect(secondResult).toEqual(mockPatient)
      expect(getPatient).toHaveBeenCalledTimes(1)

      await load({ patientId: 1 })
      expect(getPatient).toHaveBeenCalledTimes(2)
      expect(storageStore.getData('patient')).toEqual(mockPatient)
    })

    it('should handle different patient IDs correctly', async () => {
      const patient1: Patient = { ...mockPatient, id: 1, firstName: 'John' }
      const patient2: Patient = { ...mockPatient, id: 2, firstName: 'Jane' }

      ;(getPatient as any).mockResolvedValueOnce(patient1)

      const { load } = usePatient()
      await load({ patientId: 1 })

      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()
      expect(storageStore.getData('patient')).toEqual(patient1)
      ;(getPatient as any).mockResolvedValueOnce(patient2)
      await load({ patientId: 2 })
      expect(storageStore.getData('patient')).toEqual(patient2)
    })

    it('should prioritize cached data over new load', async () => {
      const { get } = usePatient()
      const { useStorageStore } = await import('../../src/stores/storageStore')
      const storageStore = useStorageStore()

      const cachedPatient: Patient = { ...mockPatient, firstName: 'Cached' }
      storageStore.setData('patient', cachedPatient)

      const result = await get({ patientId: 1 })

      expect(result).toEqual(cachedPatient)
      expect(getPatient).not.toHaveBeenCalled()
    })
  })
})
